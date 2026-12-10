export class EventBus {
  #listeners = new Map();
  on(event, fn) {
    const set = this.#listeners.get(event) ?? new Set();
    set.add(fn);
    this.#listeners.set(event, set);
    return () => set.delete(fn);
  }
  emit(event, data) {
    for (const fn of this.#listeners.get(event) ?? [])
      try {
        fn(data);
      } catch (e) {
        console.error(e);
      }
  }
}
export class AppStore {
  #state;
  constructor(state, bus) {
    this.#state = structuredClone(state);
    this.bus = bus;
  }
  get state() {
    return structuredClone(this.#state);
  }
  replace(state, event = 'DATA_IMPORTED') {
    this.#state = structuredClone(state);
    this.bus.emit(event, this.state);
  }
}
