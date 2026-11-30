import { useSyncExternalStore } from 'react';
import { TOPICS, type TopicId } from '../routes';

/**
 * "Mark as learned" per topic, kept only in the visitor's browser.
 * A tiny external store so the nav, the page and the home progress bar
 * stay in sync. The server snapshot is empty, so hydration matches the
 * prerendered markup and the stored state appears right after.
 */
export const PROGRESS_KEY = 'skipper-learned';

export function parseLearned(raw: string | null): TopicId[] {
  if (!raw) return [];
  try {
    const value: unknown = JSON.parse(raw);
    if (!Array.isArray(value)) return [];
    return TOPICS.filter((t) => value.includes(t));
  } catch {
    return [];
  }
}

const EMPTY: readonly TopicId[] = [];
let current: readonly TopicId[] | null = null;
const listeners = new Set<() => void>();

function read(): readonly TopicId[] {
  if (current) return current;
  try {
    current = parseLearned(window.localStorage.getItem(PROGRESS_KEY));
  } catch {
    current = EMPTY;
  }
  return current;
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key !== PROGRESS_KEY) return;
    current = parseLearned(e.newValue);
    listener();
  };
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', onStorage);
  };
}

export function setLearned(topic: TopicId, learned: boolean): void {
  const next = new Set(read());
  if (learned) next.add(topic);
  else next.delete(topic);
  current = TOPICS.filter((t) => next.has(t));
  try {
    window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(current));
  } catch {
    // Blocked storage: progress lasts until the tab closes.
  }
  listeners.forEach((l) => l());
}

export const useLearned = (): readonly TopicId[] => useSyncExternalStore(subscribe, read, () => EMPTY);
