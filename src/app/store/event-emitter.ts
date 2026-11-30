type Listener<T> = (payload: T) => void;

export type Emitter<Events extends Record<string, unknown>> = {
  on: <K extends keyof Events>(event: K, listener: Listener<Events[K]>) => () => void;
  off: <K extends keyof Events>(event: K, listener: Listener<Events[K]>) => void;
  emit: <K extends keyof Events>(event: K, payload: Events[K]) => void;
};

export function createEventEmitter<Events extends Record<string, unknown>>(): Emitter<Events> {
  const listeners: { [K in keyof Events]?: Set<Listener<Events[K]>> } = {};

  const off = <K extends keyof Events>(event: K, listener: Listener<Events[K]>): void => {
    listeners[event]?.delete(listener);
  };

  const on = <K extends keyof Events>(event: K, listener: Listener<Events[K]>): (() => void) => {
    if (!listeners[event]) {
      listeners[event] = new Set();
    }
    listeners[event].add(listener);

    return () => off(event, listener);
  };

  const emit = <K extends keyof Events>(event: K, payload: Events[K]): void => {
    listeners[event]?.forEach((listener) => listener(payload));
  };

  return { on, off, emit };
}
