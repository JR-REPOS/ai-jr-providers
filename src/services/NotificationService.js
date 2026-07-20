const listeners = new Set();

export const NotificationService = {
  subscribe(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  },
  notify(message, type = 'info') {
    const toast = { id: Date.now() + Math.random(), message, type };
    listeners.forEach((fn) => fn(toast));
    return toast;
  },
  success(message) {
    return this.notify(message, 'success');
  },
  error(message) {
    return this.notify(message, 'error');
  },
  info(message) {
    return this.notify(message, 'info');
  },
};
