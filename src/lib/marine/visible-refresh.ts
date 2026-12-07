export function whileVisible(root: HTMLElement, interval: number, update: () => void) {
  let timer: ReturnType<typeof setInterval> | undefined;
  let nearby = false;

  function stop() {
    clearInterval(timer);
    timer = undefined;
  }

  function sync() {
    if (!nearby || document.hidden) {
      stop();
    } else if (timer === undefined) {
      update();
      timer = setInterval(update, interval);
    }
  }

  const observer = new IntersectionObserver(([entry]) => {
    nearby = entry.isIntersecting;
    sync();
  }, { rootMargin: '250px 0px' });
  observer.observe(root);
  document.addEventListener('visibilitychange', sync);
}
