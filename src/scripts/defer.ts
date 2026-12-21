// Optional effects and ambient media must not compete with the first render.
export function afterFirstPaint(work: () => void) {
  const schedule = () => {
    if ('requestIdleCallback' in window) window.requestIdleCallback(work, {timeout:1500});
    else setTimeout(work, 100);
  };
  if (document.readyState === 'complete') schedule();
  else window.addEventListener('load', schedule, {once:true});
}
