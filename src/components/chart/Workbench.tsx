import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
  type ReactNode,
} from 'react';
import {
  CHARTS,
  CHART_IDS,
  RHYTHM_EXAMPLES,
  chartFile,
  type ChartId,
  type ChartLight,
} from '../../data/charts';
import { useLang, useMessages } from '../../i18n/context';
import { fmt } from '../../i18n/format';
import { courseAndDistance, latLonToPx, pxToLatLon, type LatLon } from '../../lib/chartGeo';
import { formatCoordinate, formatDegMin } from '../../lib/chartFormat';
import { describeLight } from '../../lib/describeLight';
import { formatLight } from '../../lib/formatLight';
import { parseLightCharacter } from '../../lib/lightChar';
import { norm360, variationForYear } from '../../lib/nav';
import { formatNumber, pluralForm } from '../../lib/numberFormat';
import { formatDuration } from '../../lib/speedCalc';
import { useCurrentYear } from '../../lib/year';
import { shuffle } from '../../lib/quiz';
import {
  angleDiff,
  chartToCompass,
  courseAnswerOk,
  crossBearings,
  deadReckoning,
  inFrame,
  parseNum,
  randomChartPoint,
} from '../../lib/workbench';
import { Rich } from '../layout/Rich';
import { objectName } from './LightCharacters';

/**
 * The chart workbench (prototype #wb, lines 945 to 970 and 1676 to 1810):
 * the generated practice charts with pan and zoom, five tools and six kinds
 * of self checked tasks. Prerendered as a plain chart image with a note,
 * the tools appear after mount. Pointer, wheel and pinch on the chart,
 * keyboard on the focused viewer (arrows, + and −, Enter at the crosshair).
 */

type Mode = 'pos' | 'course' | 'plot' | 'brg' | 'dr';
type TaskType = 'read' | 'plot' | 'course' | 'light' | 'variation' | 'compass';
interface Pt {
  x: number;
  y: number;
}
type Mark =
  | { t: 'pt'; x: number; y: number; label?: string; blue?: boolean }
  | { t: 'ln'; a: Pt; b: Pt; blue?: boolean; dash?: boolean };
type Task =
  | { type: 'read'; truth: LatLon }
  | { type: 'plot'; target: LatLon }
  | { type: 'course'; a: ChartLight; b: ChartLight }
  | { type: 'light'; light: ChartLight; options: string[] }
  | { type: 'variation' }
  | { type: 'compass'; pk: number; deviation: number };

const MODES: Mode[] = ['pos', 'course', 'plot', 'brg', 'dr'];
const TASKS: TaskType[] = ['read', 'plot', 'course', 'light', 'variation', 'compass'];
const MAX_SCALE = 3.5;
const PINK = '#C2185B';
const BLUE = '#1E5BB8';

export function Workbench() {
  const lang = useLang();
  const messages = useMessages();
  const cm = messages.chart;
  const navMsgs = messages.navigation.calculator;
  const w = cm.workbench;
  const year = useCurrentYear();
  const [enhanced, setEnhanced] = useState(false);
  useEffect(() => setEnhanced(true), []);

  const [chartId, setChartId] = useState<ChartId>('chart1');
  const c = CHARTS[chartId];
  const [mode, setMode] = useState<Mode>('pos');
  const [marks, setMarks] = useState<Mark[]>([]);
  const [sel, setSel] = useState<Pt[]>([]);
  const [message, setMessage] = useState<string>(w.pos.prompt);
  const [task, setTask] = useState<Task | null>(null);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);
  const [inputs, setInputs] = useState<Record<string, string>>({
    dev: '0',
    speed: '6',
    drK: '090',
    drS: '6',
    drT: '30',
  });
  const [compassBearings, setCompassBearings] = useState(false);
  const [full, setFull] = useState(false);
  const [live, setLive] = useState(true);
  const [readout, setReadout] = useState<string | null>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [view, setView] = useState({ s: 0.5, tx: 0, ty: 0 });
  const viewRef = useRef(view);
  viewRef.current = view;
  const viewport = useRef<HTMLDivElement>(null);

  const variationMin = variationForYear(c.variation, year);
  const pos = useCallback(
    (p: LatLon) => fmt(cm.latLon, { lat: formatCoordinate(lang, p.lat), lon: formatCoordinate(lang, p.lon) }),
    [cm.latLon, lang],
  );
  const deg3 = (d: number) => `${String(Math.round(norm360(d)) % 360).padStart(3, '0')}°`;
  const num = (v: number, k = 2) => formatNumber(lang, v, k);
  const set = (k: string, v: string) => setInputs((x) => ({ ...x, [k]: v }));

  // ---- view: fit, zoom, pan
  const fitScale = () => {
    const el = viewport.current;
    return el ? Math.min(el.clientWidth / c.width, el.clientHeight / c.height) : 0.5;
  };
  const fit = useCallback(() => {
    const el = viewport.current;
    if (!el) return;
    const s = Math.min(el.clientWidth / c.width, el.clientHeight / c.height);
    setView({ s, tx: (el.clientWidth - c.width * s) / 2, ty: (el.clientHeight - c.height * s) / 2 });
  }, [c.width, c.height]);
  const zoomAt = (f: number, sx: number, sy: number) => {
    const v = viewRef.current;
    const ns = Math.min(Math.max(v.s * f, fitScale() * 0.6), MAX_SCALE);
    const k = ns / v.s;
    setView({ s: ns, tx: sx - (sx - v.tx) * k, ty: sy - (sy - v.ty) * k });
  };
  const centerOn = (p: Pt, s?: number) => {
    const el = viewport.current;
    if (!el) return;
    const ns = s ?? Math.max(viewRef.current.s, 0.6);
    setView({ s: ns, tx: el.clientWidth / 2 - p.x * ns, ty: el.clientHeight / 2 - p.y * ns });
  };
  const toChart = (sx: number, sy: number): Pt => {
    const v = viewRef.current;
    return { x: (sx - v.tx) / v.s, y: (sy - v.ty) / v.s };
  };

  useEffect(() => {
    if (!enhanced) return;
    const el = viewport.current;
    if (!el) return;
    const wheel = (e: WheelEvent) => {
      e.preventDefault();
      const r = el.getBoundingClientRect();
      zoomAt(e.deltaY < 0 ? 1.15 : 1 / 1.15, e.clientX - r.left, e.clientY - r.top);
    };
    el.addEventListener('wheel', wheel, { passive: false });
    return () => el.removeEventListener('wheel', wheel);
  });

  useEffect(() => {
    if (status === 'ready') fit();
  }, [status, full, fit]);

  useEffect(() => {
    if (!full) return;
    const onKey = (e: globalThis.KeyboardEvent) => e.key === 'Escape' && setFull(false);
    document.addEventListener('keydown', onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = overflow;
    };
  }, [full]);

  // ---- pointer: drag, pinch, click
  const ptrs = useRef(new Map<number, Pt>());
  const drag = useRef<{ x: number; y: number; tx: number; ty: number; moved: number } | null>(null);
  const pinch = useRef<{ d: number; s: number } | null>(null);
  const lastMoved = useRef(0);

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('[data-zoom]')) return;
    lastMoved.current = 0;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    ptrs.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const v = viewRef.current;
    if (ptrs.current.size === 1) drag.current = { x: e.clientX, y: e.clientY, tx: v.tx, ty: v.ty, moved: 0 };
    if (ptrs.current.size === 2) {
      const [a, b] = [...ptrs.current.values()] as [Pt, Pt];
      pinch.current = { d: Math.hypot(a.x - b.x, a.y - b.y), s: v.s };
      drag.current = null;
    }
  };
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    if (ptrs.current.has(e.pointerId)) ptrs.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pinch.current && ptrs.current.size === 2) {
      const [a, b] = [...ptrs.current.values()] as [Pt, Pt];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      zoomAt(
        (pinch.current.s * d) / pinch.current.d / viewRef.current.s,
        (a.x + b.x) / 2 - r.left,
        (a.y + b.y) / 2 - r.top,
      );
      return;
    }
    const dr = drag.current;
    if (dr) {
      const dx = e.clientX - dr.x;
      const dy = e.clientY - dr.y;
      dr.moved = Math.max(dr.moved, Math.hypot(dx, dy));
      if (dr.moved > 4) setView((v) => ({ ...v, tx: dr.tx + dx, ty: dr.ty + dy }));
    }
    if (live && !task && e.pointerType === 'mouse') {
      const p = toChart(e.clientX - r.left, e.clientY - r.top);
      setReadout(inFrame(c, p) ? pos(pxToLatLon(c, p.x, p.y)) : null);
    }
  };
  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    lastMoved.current = drag.current ? drag.current.moved : pinch.current ? 99 : lastMoved.current;
    ptrs.current.delete(e.pointerId);
    if (ptrs.current.size < 2) pinch.current = null;
    if (ptrs.current.size === 0) drag.current = null;
  };
  const onViewerClick = (e: MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('[data-zoom]') || lastMoved.current > 4) return;
    const r = e.currentTarget.getBoundingClientRect();
    const p = toChart(e.clientX - r.left, e.clientY - r.top);
    if (p.x >= 0 && p.y >= 0 && p.x <= c.width && p.y <= c.height) onChartClick(p);
  };
  const onViewerKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const el = viewport.current;
    if (!el || e.target !== el) return;
    const step = 60;
    const keys: Record<string, () => void> = {
      ArrowLeft: () => setView((v) => ({ ...v, tx: v.tx + step })),
      ArrowRight: () => setView((v) => ({ ...v, tx: v.tx - step })),
      ArrowUp: () => setView((v) => ({ ...v, ty: v.ty + step })),
      ArrowDown: () => setView((v) => ({ ...v, ty: v.ty - step })),
      '+': () => zoomAt(1.4, el.clientWidth / 2, el.clientHeight / 2),
      '=': () => zoomAt(1.4, el.clientWidth / 2, el.clientHeight / 2),
      '-': () => zoomAt(1 / 1.4, el.clientWidth / 2, el.clientHeight / 2),
      '0': fit,
      Enter: () => onChartClick(toChart(el.clientWidth / 2, el.clientHeight / 2)),
      ' ': () => onChartClick(toChart(el.clientWidth / 2, el.clientHeight / 2)),
    };
    const k = keys[e.key];
    if (k) {
      e.preventDefault();
      k();
    }
  };

  // ---- tools
  const reset = (m: Mode) => {
    setMarks([]);
    setSel([]);
    setMessage(
      {
        pos: w.pos.prompt,
        course: w.course.promptA,
        plot: w.plot.prompt,
        brg: w.brg.prompt,
        dr: w.dr.prompt,
      }[m],
    );
  };
  const chooseMode = (m: Mode) => {
    setMode(m);
    setTask(null);
    setFeedback(null);
    reset(m);
  };
  const chooseChart = (id: ChartId) => {
    if (id === chartId) return;
    setChartId(id);
    setStatus('loading');
    setTask(null);
    setFeedback(null);
    reset(mode);
  };

  const onChartClick = (p: Pt) => {
    if (task) {
      if (task.type === 'plot') checkPlot(p, task.target);
      return;
    }
    const ll = pxToLatLon(c, p.x, p.y);
    if (mode === 'pos') {
      setMarks([{ t: 'pt', ...p }]);
      setMessage(fmt(w.pos.result, { pos: pos(ll) }));
    }
    if (mode === 'course') {
      const next = sel.length >= 2 ? [p] : [...sel, p];
      setSel(next);
      const ms: Mark[] = next.map((q, i) => ({ t: 'pt', ...q, label: i === 0 ? 'A' : 'B' }));
      if (next.length === 2) ms.push({ t: 'ln', a: next[0] as Pt, b: next[1] as Pt });
      setMarks(ms);
      setMessage(next.length === 1 ? w.course.promptB : '');
    }
    if (mode === 'brg') {
      const next = sel.length >= 2 ? [p] : [...sel, p];
      setSel(next);
      setMarks(next.map((q, i) => ({ t: 'pt', ...q, label: String(i + 1), blue: true })));
      setMessage(next.length === 1 ? w.brg.second : w.brg.ready);
    }
    if (mode === 'dr') {
      setSel([p]);
      setMarks([{ t: 'pt', ...p, label: w.marks.start }]);
      setMessage(fmt(w.dr.start, { pos: pos(ll) }));
    }
  };

  const courseResult = (): string[] | null => {
    if (mode !== 'course' || sel.length < 2 || task) return null;
    const a = pxToLatLon(c, (sel[0] as Pt).x, (sel[0] as Pt).y);
    const b = pxToLatLon(c, (sel[1] as Pt).x, (sel[1] as Pt).y);
    const r = courseAndDistance(a, b);
    const dev = parseNum(inputs.dev ?? '') || 0;
    const speed = parseNum(inputs.speed ?? '') || 0;
    // Whole degrees from the rose first, as on paper, so the sum adds up on screen.
    const pk = Math.round(r.course);
    const { mk } = chartToCompass(pk, variationMin / 60, 0);
    const kk = norm360(Math.round(mk) - dev);
    const lines = [
      fmt(w.course.result, {
        pk: deg3(pk),
        distance: num(r.distance),
        metres: Math.round(r.distance * 1852),
      }),
      fmt(w.course.resultCompass, {
        pk: deg3(pk),
        variation: formatDegMin(variationMin),
        mk: deg3(mk),
        deviation: num(dev, 1),
        kk: deg3(kk),
      }),
    ];
    if (speed > 0)
      lines.push(
        fmt(w.course.resultTime, {
          speed: num(speed, 1),
          duration: formatDuration(lang, navMsgs, (r.distance / speed) * 60),
        }),
      );
    lines.push(fmt(w.course.endpoints, { a: pos(a), b: pos(b) }));
    return lines;
  };

  const plotIt = () => {
    const lat = parseNum(inputs.latD ?? '') * 60 + parseNum(inputs.latM ?? '');
    const lon = parseNum(inputs.lonD ?? '') * 60 + parseNum(inputs.lonM ?? '');
    if (Number.isNaN(lat) || Number.isNaN(lon)) return setMessage(w.plot.missing);
    const p = latLonToPx(c, { lat, lon });
    if (!inFrame(c, p)) return setMessage(w.plot.outside);
    setMarks([{ t: 'pt', ...p, label: 'P' }]);
    centerOn(p, Math.max(viewRef.current.s, 0.7));
    setMessage(fmt(w.plot.result, { pos: pos({ lat, lon }) }));
  };

  const bearingsFix = () => {
    if (sel.length < 2) return setMessage(w.brg.needObjects);
    let b1 = parseNum(inputs.b1 ?? '');
    let b2 = parseNum(inputs.b2 ?? '');
    if (Number.isNaN(b1) || Number.isNaN(b2)) return setMessage(w.brg.needBearings);
    let note = '';
    if (compassBearings) {
      const add = (parseNum(inputs.bDev ?? '') || 0) + variationMin / 60;
      b1 += add;
      b2 += add;
      note = `${fmt(w.brg.trueBearings, { b1: deg3(b1), b2: deg3(b2) })} `;
    }
    const [s1, s2] = sel as [Pt, Pt];
    const o1 = pxToLatLon(c, s1.x, s1.y);
    const o2 = pxToLatLon(c, s2.x, s2.y);
    const r = crossBearings(o1, o2, b1, b2);
    if (!r.ok) return setMessage(r.reason === 'parallel' ? w.brg.parallel : w.brg.behind);
    const fix = latLonToPx(c, r.position);
    const beyond = (o: Pt) => ({ x: o.x + (fix.x - o.x) * 1.3, y: o.y + (fix.y - o.y) * 1.3 });
    setMarks([
      { t: 'ln', a: s1, b: beyond(s1), blue: true },
      { t: 'ln', a: s2, b: beyond(s2), blue: true },
      { t: 'pt', ...s1, label: '1', blue: true },
      { t: 'pt', ...s2, label: '2', blue: true },
      { t: 'pt', ...fix, label: w.marks.position },
    ]);
    setMessage(
      note + fmt(w.brg.result, { pos: pos(r.position), d1: num(r.distance1), d2: num(r.distance2) }),
    );
  };

  const deadReckon = () => {
    if (!sel.length) return setMessage(w.dr.needStart);
    const k = parseNum(inputs.drK ?? '');
    const s = parseNum(inputs.drS ?? '');
    const t = parseNum(inputs.drT ?? '');
    if ([k, s, t].some(Number.isNaN)) return setMessage(w.dr.needValues);
    const start = sel[0] as Pt;
    const r = deadReckoning(pxToLatLon(c, start.x, start.y), k, s, t);
    const end = latLonToPx(c, r.position);
    setMarks([
      { t: 'ln', a: start, b: end, dash: true },
      { t: 'pt', ...start, label: w.marks.start },
      { t: 'pt', ...end, label: w.marks.dr },
    ]);
    setMessage(fmt(w.dr.result, { distance: num(r.distance), pos: pos(r.position) }));
  };

  // ---- tasks
  const allCharacters = useMemo(
    () => [
      ...new Set([
        ...CHART_IDS.flatMap((id) => CHARTS[id].lights.map((l) => l.character)),
        ...RHYTHM_EXAMPLES.map((r) => r.character),
      ]),
    ],
    [],
  );
  const pick = <T,>(a: readonly T[]): T => a[Math.floor(Math.random() * a.length)] as T;

  const newTask = (type: TaskType) => {
    setMode('pos');
    setSel([]);
    setFeedback(null);
    setReadout(null);
    setInputs((x) => ({ ...x, t1: '', t2: '', t3: '', t4: '' }));
    if (type === 'read') {
      const p = randomChartPoint(c);
      const truth = pxToLatLon(c, p.x, p.y);
      setInputs((x) => ({
        ...x,
        t1: String(Math.floor(truth.lat / 60)),
        t3: String(Math.floor(truth.lon / 60)),
      }));
      setMarks([{ t: 'pt', ...p, label: '?' }]);
      centerOn(p, Math.max(viewRef.current.s, 0.6));
      setTask({ type, truth });
    }
    if (type === 'plot') {
      const q = randomChartPoint(c);
      const p = pxToLatLon(c, q.x, q.y);
      const target = { lat: Math.round(p.lat * 10) / 10, lon: Math.round(p.lon * 10) / 10 };
      setMarks([]);
      fit();
      setTask({ type, target });
    }
    if (type === 'course') {
      const [a, b] = shuffle(c.lights).slice(0, 2) as [ChartLight, ChartLight];
      setMarks([
        { t: 'pt', x: a.x, y: a.y, label: 'A' },
        { t: 'pt', x: b.x, y: b.y, label: 'B' },
      ]);
      fit();
      setTask({ type, a, b });
    }
    if (type === 'light') {
      const light = pick(c.lights);
      const options = shuffle([
        light.character,
        ...shuffle(allCharacters.filter((x) => x !== light.character)).slice(0, 3),
      ]);
      setMarks([{ t: 'pt', x: light.x, y: light.y, label: '?' }]);
      centerOn(light, 0.9);
      setTask({ type, light, options });
    }
    if (type === 'variation') {
      setMarks([]);
      setTask({ type });
    }
    if (type === 'compass') {
      setMarks([]);
      setTask({ type, pk: Math.floor(Math.random() * 360), deviation: Math.floor(Math.random() * 7) - 3 });
    }
  };
  const endTask = () => {
    setTask(null);
    setFeedback(null);
    reset(mode);
  };

  const checkPlot = (p: Pt, target: LatLon) => {
    const g = pxToLatLon(c, p.x, p.y);
    const e = courseAndDistance(g, target).distance;
    const tp = latLonToPx(c, target);
    setMarks([
      { t: 'pt', ...p, label: w.marks.you, blue: true },
      { t: 'pt', ...tp, label: w.marks.exact },
    ]);
    setFeedback({
      ok: e <= c.tolerance,
      text: fmt(w.tasks.plot.result, {
        distance: num(e),
        metres: Math.round(e * 1852),
        tol: num(c.tolerance),
      }),
    });
  };

  const check = () => {
    if (!task) return;
    const v = (k: string) => parseNum(inputs[k] ?? '');
    if (task.type === 'read') {
      const lat = v('t1') * 60 + v('t2');
      const lon = v('t3') * 60 + v('t4');
      const e1 = Math.abs(lat - task.truth.lat);
      const e2 = Math.abs(lon - task.truth.lon);
      setFeedback({
        ok: e1 <= c.tolerance && e2 <= c.tolerance,
        text: fmt(w.tasks.read.result, {
          pos: pos(task.truth),
          e1: Number.isNaN(e1) ? '?' : num(e1),
          e2: Number.isNaN(e2) ? '?' : num(e2),
          tol: num(c.tolerance),
        }),
      });
    }
    if (task.type === 'course') {
      const truth = courseAndDistance(pxToLatLon(c, task.a.x, task.a.y), pxToLatLon(c, task.b.x, task.b.y));
      const answer = { course: v('t1'), distance: v('t2') };
      setMarks((ms) => [...ms.filter((m) => m.t === 'pt'), { t: 'ln', a: task.a, b: task.b }]);
      setFeedback({
        ok: courseAnswerOk(answer, truth),
        text: fmt(w.tasks.course.result, {
          pk: deg3(truth.course),
          distance: num(truth.distance),
          error: Number.isNaN(answer.course) ? '?' : Math.round(angleDiff(answer.course, truth.course)),
        }),
      });
    }
    if (task.type === 'variation') {
      const g = v('t1') * 60 + (v('t2') || 0);
      setFeedback({ ok: Math.abs(g - variationMin) <= 2, text: variationExplanation() });
    }
    if (task.type === 'compass') {
      const { mk, kk } = chartToCompass(task.pk, variationMin / 60, task.deviation);
      setFeedback({
        ok: angleDiff(v('t1'), kk) <= 1,
        text: fmt(w.tasks.compass.result, {
          pk: deg3(task.pk),
          variation: formatDegMin(variationMin),
          mk: `${num(mk, 1)}°`,
          deviation: task.deviation,
          kk: deg3(kk),
        }),
      });
    }
  };

  const variationExplanation = () => {
    const years = year - c.variation.year;
    const total = years * c.variation.annualChangeMinutes;
    return fmt(w.tasks.variation.result, {
      now: year,
      year: c.variation.year,
      years,
      yearsWord: cm.variationKey.years[pluralForm(lang, years)],
      change: c.variation.annualChangeMinutes,
      total,
      base: formatDegMin(c.variation.minutes),
      totalDm: formatDegMin(total),
      variation: formatDegMin(variationMin),
    });
  };

  const lightName = (l: ChartLight) => objectName(cm, l);

  // ---- render
  const chartLabel = cm.charts[chartId].short;
  const src = chartFile(chartId, lang);
  if (!enhanced) {
    return (
      <section aria-labelledby="workbench-title" className="mt-16">
        <h2 id="workbench-title" className="text-3xl">
          {w.title}
        </h2>
        <p className="prose-body mt-4">{w.noScript}</p>
        <img
          src={src}
          alt={cm.charts[chartId].full}
          width={c.width}
          height={c.height}
          loading="lazy"
          decoding="async"
          className="mt-6 h-auto w-full border border-ink"
        />
      </section>
    );
  }

  const courseLines = courseResult();
  const field = (
    k: string,
    label: string,
    extra: { placeholder?: string; inputMode?: 'decimal' | 'numeric' } = {},
  ) => (
    <label key={k} className="flex flex-col gap-1 text-sm">
      <span className="text-muted">{label}</span>
      <input
        className="field w-28"
        inputMode={extra.inputMode ?? 'decimal'}
        placeholder={extra.placeholder}
        value={inputs[k] ?? ''}
        onChange={(e) => set(k, e.target.value)}
      />
    </label>
  );
  const btn = (label: string, onClick: () => void, primary = false) => (
    <button
      type="button"
      onClick={onClick}
      className={primary ? 'btn-outline bg-ink text-ground' : 'btn-outline'}
    >
      {label}
    </button>
  );
  const pressed = (on: boolean) =>
    `-ml-px border border-ink px-3 py-2 text-sm first:ml-0 hover:bg-ink hover:text-ground ${on ? 'bg-ink text-ground' : ''}`;

  const tools: Record<Mode, ReactNode> = {
    pos: null,
    course: (
      <>
        {field('dev', w.course.deviation)}
        {field('speed', w.course.speed)}
        {btn(w.clear, () => reset('course'))}
      </>
    ),
    plot: (
      <>
        {field('latD', w.plot.latDeg, {
          placeholder: String(Math.floor(c.ys[0]![1] / 60)),
          inputMode: 'numeric',
        })}
        {field('latM', w.plot.latMin, { placeholder: '12,5' })}
        {field('lonD', w.plot.lonDeg, {
          placeholder: String(Math.floor(c.xs[0]![1] / 60)),
          inputMode: 'numeric',
        })}
        {field('lonM', w.plot.lonMin, { placeholder: '27,4' })}
        {btn(w.plot.go, plotIt, true)}
      </>
    ),
    brg: (
      <>
        {field('b1', w.brg.bearing1, { inputMode: 'numeric' })}
        {field('b2', w.brg.bearing2, { inputMode: 'numeric' })}
        {field('bDev', w.brg.deviation)}
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={compassBearings}
            onChange={(e) => setCompassBearings(e.target.checked)}
          />
          {w.brg.compass}
        </label>
        {btn(w.brg.go, bearingsFix, true)}
        {btn(w.clear, () => reset('brg'))}
      </>
    ),
    dr: (
      <>
        {field('drK', w.dr.course, { inputMode: 'numeric' })}
        {field('drS', w.dr.speed)}
        {field('drT', w.dr.time, { inputMode: 'numeric' })}
        {btn(w.dr.go, deadReckon, true)}
        {btn(w.clear, () => reset('dr'))}
      </>
    ),
  };

  const s = view.s;
  const taskBox = task && (
    <div className="mt-4 border-t border-rule-subtle pt-4">
      <p className="prose-body">
        <Rich text={taskPrompt()} />
      </p>
      <div className="mt-3 flex flex-wrap items-end gap-3">
        {task.type === 'read' && (
          <>
            {field('t1', w.tasks.read.latDeg, { inputMode: 'numeric' })}
            {field('t2', w.tasks.read.latMin)}
            {field('t3', w.tasks.read.lonDeg, { inputMode: 'numeric' })}
            {field('t4', w.tasks.read.lonMin)}
          </>
        )}
        {task.type === 'course' && (
          <>
            {field('t1', w.tasks.course.course, { inputMode: 'numeric' })}
            {field('t2', w.tasks.course.distance)}
          </>
        )}
        {task.type === 'variation' && (
          <>
            {field('t1', w.tasks.degrees, { inputMode: 'numeric' })}
            {field('t2', w.tasks.minutes, { inputMode: 'numeric' })}
          </>
        )}
        {task.type === 'compass' && field('t1', w.tasks.compass.answer, { inputMode: 'numeric' })}
        {task.type === 'light' && (
          <div className="grid w-full gap-2 sm:grid-cols-2">
            {task.options.map((o) => (
              <button
                key={o}
                type="button"
                disabled={feedback !== null}
                onClick={() => {
                  set('picked', o);
                  setFeedback({
                    ok: o === task.light.character,
                    text: fmt(w.tasks.light.result, {
                      name: lightName(task.light),
                      character: formatLight(lang, task.light.character),
                      meaning: describeLight(lang, parseLightCharacter(task.light.character), cm.lamp),
                    }),
                  });
                }}
                className={`border border-ink px-3 py-2 text-left font-grotesk ${
                  feedback && o === task.light.character
                    ? 'bg-ink text-ground'
                    : feedback && inputs.picked === o
                      ? 'line-through decoration-2'
                      : ''
                }`}
              >
                {formatLight(lang, o)}
              </button>
            ))}
          </div>
        )}
        {['read', 'course', 'variation', 'compass'].includes(task.type) && btn(w.tasks.check, check, true)}
        {btn(w.tasks.next, () => newTask(task.type))}
        {btn(w.tasks.end, endTask)}
      </div>
      {feedback && (
        <p className="mt-3" role="status">
          <strong>{feedback.ok ? w.tasks.correct : w.tasks.wrong}</strong> {feedback.text}
        </p>
      )}
    </div>
  );

  function taskPrompt(): string {
    if (!task) return '';
    switch (task.type) {
      case 'read':
        return fmt(w.tasks.read.prompt, { chart: chartLabel });
      case 'plot':
        return fmt(w.tasks.plot.prompt, { chart: chartLabel, pos: pos(task.target) });
      case 'course':
        return fmt(w.tasks.course.prompt, { a: lightName(task.a), b: lightName(task.b) });
      case 'light':
        return fmt(w.tasks.light.prompt, { name: lightName(task.light) });
      case 'variation':
        return fmt(w.tasks.variation.prompt, {
          chart: chartLabel,
          base: formatDegMin(c.variation.minutes),
          year: c.variation.year,
          change: c.variation.annualChangeMinutes,
          now: year,
        });
      case 'compass':
        return fmt(w.tasks.compass.prompt, {
          chart: chartLabel,
          pk: deg3(task.pk),
          now: year,
          variation: formatDegMin(variationMin),
          deviation: fmt(task.deviation >= 0 ? w.tasks.compass.east : w.tasks.compass.west, {
            n: Math.abs(task.deviation),
          }),
        });
    }
  }

  return (
    <section
      aria-labelledby="workbench-title"
      className={
        full
          ? 'fixed inset-0 z-[60] flex flex-col overflow-auto bg-ground p-4 text-ink lg:flex-row lg:gap-6'
          : 'mt-16'
      }
    >
      <div className={full ? 'flex min-h-0 flex-1 flex-col' : ''}>
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h2 id="workbench-title" className={full ? 'text-2xl' : 'text-3xl'}>
            {w.title}
          </h2>
          <button type="button" className="btn-outline" aria-pressed={full} onClick={() => setFull(!full)}>
            {full ? `✕ ${w.closeFullscreen}` : `⛶ ${w.fullscreen}`}
          </button>
        </div>
        {!full && (
          <>
            <p className="prose-body mt-4">{w.intro}</p>
            <p className="mt-2 text-sm text-muted">{w.keyboard}</p>
          </>
        )}
        <div className="mt-4 flex flex-wrap gap-6">
          <div role="group" aria-label={w.chooseChart} className="flex flex-wrap">
            {CHART_IDS.map((id) => (
              <button
                key={id}
                type="button"
                aria-pressed={id === chartId}
                onClick={() => chooseChart(id)}
                className={pressed(id === chartId)}
              >
                {cm.charts[id].short}
              </button>
            ))}
          </div>
          <div role="group" aria-label={w.chooseTool} className="flex flex-wrap">
            {MODES.map((m) => (
              <button
                key={m}
                type="button"
                aria-pressed={!task && m === mode}
                onClick={() => chooseMode(m)}
                className={pressed(!task && m === mode)}
              >
                {w.modes[m]}
              </button>
            ))}
          </div>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={live}
              onChange={(e) => {
                setLive(e.target.checked);
                setReadout(null);
              }}
            />
            {w.liveCursor}
          </label>
        </div>

        <div
          ref={viewport}
          tabIndex={0}
          role="application"
          aria-label={fmt(w.viewer, { chart: cm.charts[chartId].full })}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onPointerLeave={() => ptrs.current.size === 0 && setReadout(null)}
          onClick={onViewerClick}
          onKeyDown={onViewerKey}
          className={`workbench-viewer group relative mt-4 touch-none select-none overflow-hidden border border-ink bg-[#fbfbf7] ${full ? 'min-h-[50vh] flex-1' : 'h-[min(70vh,110vw)] max-h-[760px]'}`}
        >
          <div
            className="absolute left-0 top-0 origin-top-left"
            style={{
              width: c.width,
              height: c.height,
              transform: `translate(${view.tx}px, ${view.ty}px) scale(${s})`,
            }}
          >
            <img
              key={src}
              src={src}
              alt=""
              width={c.width}
              height={c.height}
              draggable={false}
              onLoad={() => setStatus('ready')}
              onError={() => setStatus('error')}
              className="block max-w-none"
            />
            <svg
              viewBox={`0 0 ${c.width} ${c.height}`}
              className="pointer-events-none absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              {marks.map((m, i) =>
                m.t === 'ln' ? (
                  <line
                    key={i}
                    x1={m.a.x}
                    y1={m.a.y}
                    x2={m.b.x}
                    y2={m.b.y}
                    stroke={m.blue ? BLUE : PINK}
                    strokeWidth={2.5}
                    strokeDasharray={m.dash ? '8 6' : undefined}
                    vectorEffect="non-scaling-stroke"
                  />
                ) : (
                  <g key={i}>
                    <circle
                      cx={m.x}
                      cy={m.y}
                      r={7 / s}
                      fill="none"
                      stroke={m.blue ? BLUE : PINK}
                      strokeWidth={3}
                      vectorEffect="non-scaling-stroke"
                    />
                    <circle cx={m.x} cy={m.y} r={2 / s} fill={m.blue ? BLUE : PINK} />
                    {m.label && (
                      <text
                        x={m.x + 11 / s}
                        y={m.y - 9 / s}
                        fontSize={16 / s}
                        fontWeight="700"
                        fill={m.blue ? BLUE : PINK}
                        stroke="#fff"
                        strokeWidth={3 / s}
                        paintOrder="stroke"
                        className="font-grotesk"
                      >
                        {m.label}
                      </text>
                    )}
                  </g>
                ),
              )}
            </svg>
          </div>
          {/* Crosshair for keyboard use: Enter places the point here. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 hidden h-8 w-8 -translate-x-1/2 -translate-y-1/2 group-focus-visible:block"
          >
            <div className="absolute left-1/2 top-0 h-full w-px bg-[#C2185B]" />
            <div className="absolute left-0 top-1/2 h-px w-full bg-[#C2185B]" />
          </div>
          {status !== 'ready' && (
            <p className="absolute inset-0 grid place-items-center text-[#24394a]">
              {status === 'error' ? w.loadError : w.loading}
            </p>
          )}
          {readout && !task && (
            <p className="label pointer-events-none absolute bottom-2 left-2 border border-[#24394a] bg-white px-2 py-1 text-[#24394a]">
              {readout}
            </p>
          )}
          <div data-zoom className="absolute right-2 top-2 flex flex-col">
            {[
              [
                '+',
                w.zoomIn,
                () =>
                  zoomAt(
                    1.4,
                    (viewport.current?.clientWidth ?? 0) / 2,
                    (viewport.current?.clientHeight ?? 0) / 2,
                  ),
              ],
              [
                '−',
                w.zoomOut,
                () =>
                  zoomAt(
                    1 / 1.4,
                    (viewport.current?.clientWidth ?? 0) / 2,
                    (viewport.current?.clientHeight ?? 0) / 2,
                  ),
              ],
              ['⤢', w.fit, fit],
            ].map(([sym, label, fn]) => (
              <button
                key={label as string}
                type="button"
                aria-label={label as string}
                onClick={fn as () => void}
                className="-mt-px h-10 w-10 border border-[#24394a] bg-white text-lg text-[#24394a] first:mt-0 hover:bg-[#24394a] hover:text-white"
              >
                {sym as string}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className={full ? 'mt-4 lg:mt-0 lg:w-[26rem] lg:shrink-0' : ''}>
        <p className="mt-4 text-sm">
          <Rich
            text={fmt(w.info, {
              full: cm.charts[chartId].full,
              base: formatDegMin(c.variation.minutes),
              year: c.variation.year,
              change: c.variation.annualChangeMinutes,
              now: year,
              variation: formatDegMin(variationMin),
            })}
          />
        </p>
        {!task && (
          <div className="mt-4">
            {tools[mode] && <div className="flex flex-wrap items-end gap-3">{tools[mode]}</div>}
            <div className="mt-3 space-y-1" aria-live="polite">
              {(courseLines ?? (message ? [message] : [])).map((l) => (
                <p key={l}>
                  <Rich text={l} />
                </p>
              ))}
            </div>
          </div>
        )}
        <div className="mt-8">
          <h3 className="text-2xl">{w.tasks.title}</h3>
          <div className="mt-3 flex flex-wrap">
            {TASKS.map((t) => (
              <button
                key={t}
                type="button"
                aria-pressed={task?.type === t}
                onClick={() => newTask(t)}
                className={pressed(task?.type === t)}
              >
                {w.tasks.types[t]}
              </button>
            ))}
          </div>
          {task ? taskBox : <p className="mt-3 text-sm text-muted">{w.tasks.intro}</p>}
        </div>
      </div>
    </section>
  );
}
