const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
export function path(relative = '') {
  return base + relative.replace(/^\/+/, '');
}
