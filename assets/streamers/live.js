// Home and gallery use the same public status checks. Never infer "live" from iframe load.
(() => {
  'use strict';
  const actions = 'https://api.github.com/repos/MrBillTimer/mrbilltimer.github.io/actions/';
  const card = document.getElementById('billLive');
  // The home player needs a fresh result. Limit fallback to one scheduled check.
  const maxAge = (card ? 5 : 12) * 60_000;
  const cacheKey = 'bill-vk-status-v1';
  const channels = ['mrbill', 'den_kam'];
  const recent = time => Number.isFinite(time) && time <= Date.now() + 30_000 && Date.now() - time < maxAge;

  async function json(url) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 4500);
    try {
      const response = await fetch(url, {
        credentials: 'omit', cache: 'no-store', referrerPolicy: 'no-referrer', signal: controller.signal
      });
      if (!response.ok) throw Error('HTTP ' + response.status);
      return await response.json();
    } finally {
      clearTimeout(timeout);
    }
  }

  async function fromVK(channel) {
    const info = await json('https://api.live.vkvideo.ru/v1/blog/' + channel + '/public_video_stream');
    if (info === null || info.isEnded === true || info.isOnline === false || info.isPublic === false ||
        info.isHidden === true || info.hasAccess === false) return { live: false };
    if (info.isOnline === true) return info.isPublic === true ? { live: true, info } : { live: false };
    throw Error('Unknown VK status');
  }

  // Read only the public check results. No credentials, video URLs or titles in the backup.
  let saved = null, inFlight = null, retryAt = 0;
  if (!card) {
    try { saved = JSON.parse(sessionStorage.getItem(cacheKey)); } catch {}
  }
  async function readChecks() {
    const result = await json(actions + 'workflows/vk-live.yml/runs?branch=main&status=success&per_page=1');
    const run = result?.workflow_runs?.[0];
    if (!Number.isSafeInteger(run?.id) || run.path !== '.github/workflows/vk-live.yml' ||
        run.head_branch !== 'main' || run.status !== 'completed' || run.conclusion !== 'success' ||
        !recent(Date.parse(run.updated_at))) return;
    if (saved?.id === run.id && recent(saved.time)) return;
    const jobs = await json(actions + 'runs/' + run.id + '/jobs');
    const job = jobs.jobs.find(item => item.run_id === run.id &&
      item.name === 'Public stream availability' && item.conclusion === 'success');
    const time = Date.parse(job?.started_at);
    if (!recent(time) || !Array.isArray(job?.steps) || (recent(saved?.time) && time < saved.time)) return;
    const next = { id: run.id, time };
    for (const channel of channels) {
      const passed = state => job.steps.some(s => s.name === channel + ' ' + state && s.conclusion === 'success');
      const live = passed('live');
      if (live !== passed('offline')) next[channel] = live;
    }
    saved = next;
    try { sessionStorage.setItem(cacheKey, JSON.stringify(next)); } catch {}
  }

  async function backup(channel) {
    if (!channels.includes(channel)) return null;
    // Both gallery cards share the same requests. Respect the anonymous GitHub quota.
    if (!inFlight && Date.now() >= retryAt && !(recent(saved?.time) && Date.now() - saved.time < 285_000)) {
      retryAt = Date.now() + 150_000;
      inFlight = readChecks().catch(() => {}).finally(() => { inFlight = null; });
    }
    await inFlight;
    return recent(saved?.time) && typeof saved[channel] === 'boolean'
      ? { live: saved[channel], time: saved.time } : null;
  }

  function watch(channel, render) {
    const key = cacheKey + ':' + channel;
    let pending = false, previous = null, lastDirect = 0;
    // Keep only the public decision, never the stream title or preview URL.
    try {
      const last = JSON.parse(sessionStorage.getItem(key));
      if (recent(last?.time) && typeof last.live === 'boolean') {
        previous = { live: last.live, time: last.time, direct: true };
        lastDirect = last.time;
      }
    } catch {}
    async function refresh() {
      if (pending || document.hidden) return;
      pending = true;
      try {
        try {
          const status = await fromVK(channel);
          lastDirect = Date.now();
          previous = { ...status, time: lastDirect, direct: true };
          try { sessionStorage.setItem(key, JSON.stringify({ live: status.live, time: lastDirect })); } catch {}
        } catch {
          const other = await backup(channel);
          // A cached result must never undo a newer offline/private response.
          if (card) {
            // A previous direct positive is not evidence that the broadcast is still on.
            previous = other && other.time > lastDirect ? other : null;
          } else if (other && other.time > lastDirect && (!previous || other.time > previous.time)) previous = other;
        }
        if (previous && (!recent(previous.time) ||
            (previous.direct && previous.live && Date.now() - previous.time >= 90_000))) {
          previous = null;
        }
        render(previous);
      } finally {
        pending = false;
      }
    }
    refresh();
    setInterval(refresh, 30_000);
    document.addEventListener('visibilitychange', refresh);
    window.addEventListener('online', refresh);
  }

  for (const card of document.querySelectorAll('#streamers .creator-card')) {
    const link = card.querySelector('a[data-vk-live]');
    const badge = card.querySelector('.on-air');
    if (!link || !badge || link.origin !== 'https://live.vkvideo.ru') continue;
    const channel = link.pathname.match(/^\/([a-z0-9._-]+)\/?$/i)?.[1];
    if (channel) watch(channel, status => { badge.hidden = !status?.live; });
  }

  if (!card) return;
  const hero = document.getElementById('billhero');
  const frame = document.getElementById('billLiveFrame');
  const preview = document.getElementById('billLivePreview');
  const image = document.getElementById('billLiveImage');
  const title = document.getElementById('billLiveTitle');

  function cover() {
    image.hidden = true;
    preview.setAttribute('data-cover', '');
  }
  image.addEventListener('load', () => {
    if (!image.hasAttribute('src') || !image.naturalWidth) return;
    image.hidden = false;
    preview.removeAttribute('data-cover');
  });
  image.addEventListener('error', cover);
  preview.addEventListener('click', () => {
    if (card.hidden || !frame.hidden) return;
    preview.hidden = true;
    frame.hidden = false;
    frame.src = 'https://live.vkvideo.ru/app/embed/mrbill?autoplay=true';
  });

  let expiry;
  function hidePlayer() {
    clearTimeout(expiry);
    card.hidden = true;
    hero.classList.remove('has-live');
    frame.removeAttribute('src');
    frame.hidden = true;
    preview.hidden = false;
    cover();
    image.removeAttribute('src');
    title.hidden = true;
    title.textContent = title.title = '';
  }
  window.addEventListener('offline', hidePlayer);
  window.addEventListener('pagehide', hidePlayer);

  watch('mrbill', status => {
    if (status?.live !== true || !recent(status.time) || window.navigator?.onLine === false) {
      hidePlayer();
      return;
    }
    // Stop playback even if polling pauses while the tab is in the background.
    clearTimeout(expiry);
    expiry = setTimeout(hidePlayer, status.time + (status.direct ? 60_000 : maxAge) - Date.now());
    card.hidden = false;
    hero.classList.add('has-live');
    const info = status.info;
    const name = typeof info?.title === 'string' ? info.title.trim() : '';
    title.hidden = !name;
    title.textContent = title.title = name;
    if (!frame.hidden) return;
    let src = '';
    if (typeof info?.previewUrl === 'string') {
      try {
        const url = new URL(info.previewUrl);
        if (url.origin === 'https://images.live.vkvideo.ru' && !url.username && !url.password) src = url.href;
      } catch {}
    }
    if (!src || image.getAttribute('src') !== src) {
      cover();
      if (src) image.src = src;
      else image.removeAttribute('src');
    }
  });
})();
