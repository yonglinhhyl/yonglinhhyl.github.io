(() => {
  const masthead = () => document.querySelector('.masthead');
  const jump = (hash, smooth) => {
    if (!hash) return;
    let target;
    try { target = document.getElementById(decodeURIComponent(hash.slice(1))); } catch { return; }
    if (!target) return;
    const height = masthead()?.getBoundingClientRect().height || 0;
    const top = window.scrollY + target.getBoundingClientRect().top - height - 20;
    window.scrollTo({ top: Math.max(0, top), behavior: smooth && !matchMedia('(prefers-reduced-motion: reduce)').matches ? 'smooth' : 'instant' });
  };
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href]');
    if (!link || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const url = new URL(link.href, location.href);
    if (url.origin !== location.origin || url.pathname !== location.pathname || !['#about', '#research', '#teaching'].includes(url.hash)) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    history.pushState(null, '', url.hash);
    jump(url.hash, true);
  }, true);
  window.addEventListener('load', () => requestAnimationFrame(() => requestAnimationFrame(() => jump(location.hash, false))));
  window.addEventListener('popstate', () => jump(location.hash, false));
})();