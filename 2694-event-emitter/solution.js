// map event -> ordered Set of callbacks. emit calls each in subscribe order
class EventEmitter {
  constructor() {
    this.events = new Map();
  }
  /**
   * @param {string} eventName
   * @param {Function} callback
   * @return {Object}
   */
  subscribe(eventName, callback) {
    if (!this.events.has(eventName)) this.events.set(eventName, new Set());
    const set = this.events.get(eventName);
    set.add(callback);
    return {
      unsubscribe: () => {
        set.delete(callback);
        return undefined;
      },
    };
  }
  /**
   * @param {string} eventName
   * @param {Array} args
   * @return {Array}
   */
  emit(eventName, args = []) {
    const set = this.events.get(eventName);
    if (!set) return [];
    return [...set].map((cb) => cb(...args));
  }
}
