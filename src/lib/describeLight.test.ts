import { describe, expect, it } from 'vitest';
import { hr } from '../i18n/hr';
import { parseLightCharacter } from './lightChar';
import { describeLight } from './describeLight';

const d = (s: string) => describeLight('hr', parseLightCharacter(s), hr.chart.lamp);

describe('describeLight in Croatian', () => {
  it('reads a lighthouse with height and range', () => {
    expect(d('B Bl(3) 15s 45m 20M')).toBe(
      'bijelo, bljeskovi u skupini od 3, period 15 sekundi, visina 45 metara, domet 20 nautičkih milja',
    );
  });

  it('uses Croatian plural forms', () => {
    expect(d('C Bl 3s 7m 3M')).toBe(
      'crveno, bljeskovi, period 3 sekunde, visina 7 metara, domet 3 nautičke milje',
    );
    expect(d('B Bl(2) 10s 21m 10M')).toContain('visina 21 metar');
  });

  it('reads the south cardinal, the sectored light and the wreck mark', () => {
    expect(d('B K Bl(6)+D Bl 15s')).toBe(
      'bijelo, kratki (brzi) bljeskovi u skupini od 6, pa dugi bljesak, period 15 sekundi',
    );
    expect(d('BC Bl 4s 18m 8/5M')).toBe(
      'bijelo i crveno po sektorima, bljeskovi, period 4 sekunde, visina 18 metara, domet 8 nautičkih milja bijelo i 5 nautičkih milja crveno',
    );
    expect(d('Pm Bl Ž/P 3s')).toBe('žuto / plavo naizmjence, bljeskovi, period 3 sekunde');
    expect(d('Pm B C 6s')).toBe('bijelo / crveno naizmjence, period 6 sekundi');
    expect(d('B Mo(K) 8s')).toBe('bijelo, Morseovo slovo K, period 8 sekundi');
    expect(d('C')).toBe('crveno, stalno svjetlo');
  });
});
