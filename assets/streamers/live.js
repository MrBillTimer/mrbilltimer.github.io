// Each badge follows only the VK Live channel linked in its own card.
(() => {
  const streams = [];
  for (const card of document.querySelectorAll('#streamers .creator-card')) {
    const link = card.querySelector('a[data-vk-live]');
    const badge = card.querySelector('.on-air');
    if (!link || !badge || link.origin !== 'https://live.vkvideo.ru') continue;
    const channel = link.pathname.match(/^\/([a-z0-9._-]+)\/?$/i)?.[1];
    if (channel) streams.push({ channel, badge });
  }
  async function check(stream) {
    if (stream.loading) return;
    stream.loading = true;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 9000);
    try {
      const url = 'https://api.live.vkvideo.ru/v1/blog/' + stream.channel + '/public_video_stream';
      const result = await fetch(url, {
        credentials: 'omit', cache: 'no-store', referrerPolicy: 'no-referrer', signal: controller.signal
      });
      const data = result.ok ? await result.json() : null;
      stream.badge.hidden = !(data?.isOnline === true && data.isPublic === true &&
        data.isEnded !== true && data.isHidden !== true && data.hasAccess !== false);
    } catch {
      stream.badge.hidden = true;
    } finally {
      clearTimeout(timeout);
      stream.loading = false;
    }
  }
  function refresh() {
    if (!document.hidden) streams.forEach(check);
  }
  if (!streams.length) return;
  refresh();
  setInterval(refresh, 30000);
  document.addEventListener('visibilitychange', refresh);
})();
