// Helper utility functions
export function classNames(...classes) {
  return classes.filter(Boolean).join(' ');
}

export function generateId() {
  return Math.random().toString(36).substr(2, 9);
}
