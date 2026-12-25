'use strict';
/* TelePop Phase 1 frontend — Telegram Mini App.
   Design lock: design/index.html (dark navy + white light).
   No sample or fake data: every count, post and user comes from the API. */

const $ = (s, r) => (r || document).querySelector(s);
const app = $('#app');
const tg = (window.Telegram && window.Telegram.WebApp) ? window.Telegram.WebApp : null;

/* ---------- icons (single line family from the design, stroke 1.8) ---------- */
function ic(path, fill) {
  return '<svg viewBox="0 0 24 24" fill="' + (fill ? 'currentColor' : 'none') +
    '" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + path + '</svg>';
}
const I = {
  chev: ic('<path d="M15 5l-7 7 7 7"/>'),
  chevr: ic('<path d="M9 5l7 7-7 7"/>'),
  search: ic('<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>'),
  bookmark: ic('<path d="M6 3h12v18l-6-4.5L6 21z"/>'),
  dots: ic('<circle cx="12" cy="5" r="1" fill="currentColor"/><circle cx="12" cy="12" r="1" fill="currentColor"/><circle cx="12" cy="19" r="1" fill="currentColor"/>'),
  x: ic('<path d="M5 5l14 14M19 5L5 19"/>'),
  heart: ic('<path d="M12 20.5C6 16.5 3 13.3 3 9.6 3 6.8 5.2 4.8 7.8 4.8c1.7 0 3.3.9 4.2 2.3.9-1.4 2.5-2.3 4.2-2.3 2.6 0 4.8 2 4.8 4.8 0 3.7-3 6.9-9 10.9z"/>'),
  heartf: ic('<path d="M12 20.5C6 16.5 3 13.3 3 9.6 3 6.8 5.2 4.8 7.8 4.8c1.7 0 3.3.9 4.2 2.3.9-1.4 2.5-2.3 4.2-2.3 2.6 0 4.8 2 4.8 4.8 0 3.7-3 6.9-9 10.9z"/>', true),
  comment: ic('<path d="M21 12a8 8 0 0 1-8 8H4l-1 1V12a8 8 0 0 1 8-8h2a8 8 0 0 1 8 8z"/>'),
  repost: ic('<path d="M17 3l3 3-3 3"/><path d="M20 6H8a4 4 0 0 0-4 4v1"/><path d="M7 21l-3-3 3-3"/><path d="M4 18h12a4 4 0 0 0 4-4v-1"/>'),
  share: ic('<path d="M21 3L10 14"/><path d="M21 3l-7 18-4-7-7-4z"/>'),
  eye: ic('<path d="M2 12s3.5-6.5 10-6.5S22 12 22 12s-3.5 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),
  home: ic('<path d="M3 11l9-8 9 8"/><path d="M5 9.5V21h14V9.5"/>'),
  homef: ic('<path d="M12 3l9 8h-3v9a1 1 0 0 1-1 1h-4v-6h-2v6H7a1 1 0 0 1-1-1v-9H3z"/>', true),
  compass: ic('<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>'),
  shorts: ic('<rect x="6" y="3" width="12" height="18" rx="3.5"/><path d="M10.2 9.2l4.6 2.8-4.6 2.8z" fill="currentColor" stroke="none"/>'),
  shortsf: '<svg viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="telepop-shorts-grad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#29b6f6"/><stop offset=".55" stop-color="#7c4dff"/><stop offset="1" stop-color="#e040fb"/></linearGradient></defs><rect x="6" y="3" width="12" height="18" rx="3.5" fill="url(#telepop-shorts-grad)"/><path d="M10.2 9.2l4.6 2.8-4.6 2.8z" fill="#fff"/></svg>',
  bell: ic('<path d="M18 9a6 6 0 1 0-12 0c0 6-2 7-2 7h16s-2-1-2-7"/><path d="M10 20a2.2 2.2 0 0 0 4 0"/>'),
  send: ic('<path d="M21 3L10 14"/><path d="M21 3l-7 18-4-7-7-4z"/>'),
  plus: ic('<path d="M12 5v14M5 12h14"/>'),
  play: ic('<path d="M7 4.5v15l13-7.5z"/>', true),
  pause: ic('<path d="M7 4h3.5v16H7zM13.5 4H17v16h-3.5z"/>', true),
  vol: ic('<path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16 9a4 4 0 0 1 0 6"/>'),
  verified: '<svg viewBox="0 0 24 24" aria-label="Verified"><path fill="#2ea6ff" d="M12 1.7l2.5 2 3.2-.3 1 3 3 1.2-1.2 3 1.2 3-3 1.2-1 3-3.2-.3-2.5 2-2.5-2-3.2.3-1-3-3-1.2 1.2-3L2.3 7.6l3-1.2 1-3 3.2.3z"/><path fill="#fff" d="M10.8 15.6l-3-3 1.4-1.4 1.6 1.6 4-4 1.4 1.4z"/></svg>',
  image: ic('<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8.5" cy="10" r="1.6"/><path d="M21 16l-5-5-9 8"/>'),
  video: ic('<rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10.5l5-3v9l-5-3"/>'),
  settings: ic('<circle cx="12" cy="12" r="3.2"/><path d="M19 12a7 7 0 0 0-.1-1.2l2-1.6-2-3.4-2.4 1a7 7 0 0 0-2-1.2L14 3h-4l-.5 2.6a7 7 0 0 0-2 1.2l-2.4-1-2 3.4 2 1.6A7 7 0 0 0 5 12c0 .4 0 .8.1 1.2l-2 1.6 2 3.4 2.4-1a7 7 0 0 0 2 1.2L10 21h4l.5-2.6a7 7 0 0 0 2-1.2l2.4 1 2-3.4-2-1.6c.1-.4.1-.8.1-1.2z"/>'),
  moon: ic('<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/>'),
  shield: ic('<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>'),
  pin: ic('<path d="M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11z"/><circle cx="12" cy="10" r="2.6"/>'),
  globe: ic('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>'),
  block: ic('<circle cx="12" cy="12" r="9"/><path d="M5.5 5.5l13 13"/>'),
  info: ic('<circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><circle cx="12" cy="8" r="1" fill="currentColor"/>'),
  check: ic('<path d="M4 12.5l5 5L20 6.5"/>'),
  link: ic('<path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>'),
  trash: ic('<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6"/>'),
  flag: ic('<path d="M5 21V4"/><path d="M5 4h13l-2.5 4L18 12H5"/>'),
  pencil: ic('<path d="M16.5 4.5l3 3L8 19l-4 1 1-4z"/>'),
  camera: ic('<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>'),
  zap: ic('<path d="M13 2L4 14h6l-1 8 9-12h-6z"/>'),
  user: ic('<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 5-5.5 8-5.5s6.5 1.5 8 5.5"/>'),
  chart: ic('<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>')
};
function iconEl(name) {
  const s = document.createElement('span');
  s.style.display = 'contents';
  s.innerHTML = I[name] || '';
  return s;
}

/* ---------- DOM helpers (user text always via textContent — no XSS) ---------- */
function el(tag, cls, text) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text != null) n.textContent = text;
  return n;
}
function btn(cls, text, onClick, label) {
  const b = el('button', cls, text);
  b.type = 'button';
  if (label) b.setAttribute('aria-label', label);
  if (onClick) b.addEventListener('click', onClick);
  return b;
}
/* Post text: hashtags in blue, links only http/https. Everything else is a plain text node. */
function richText(text) {
  const frag = document.createDocumentFragment();
  const parts = String(text || '').split(/(https?:\/\/[^\s]+|#[\p{L}\p{N}_]+|@[\w.]+)/gu);
  parts.forEach(p => {
    if (!p) return;
    if (/^https?:\/\//.test(p)) {
      const a = el('a', null, p);
      a.href = p; a.target = '_blank'; a.rel = 'noopener noreferrer';
      a.addEventListener('click', e => {
        if (tg && tg.openLink) { e.preventDefault(); tg.openLink(p); }
      });
      frag.appendChild(a);
    } else if (p[0] === '#') {
      const s = el('span', 'tag', p);
      s.style.cursor = 'pointer';
      s.addEventListener('click', e => { e.stopPropagation(); go('#/explore?q=' + encodeURIComponent(p)); });
      frag.appendChild(s);
    } else if (p[0] === '@') {
      const s = el('span', 'tag', p);
      s.style.cursor = 'pointer';
      s.addEventListener('click', e => { e.stopPropagation(); go('#/user/' + encodeURIComponent(p.slice(1))); });
      frag.appendChild(s);
    } else frag.appendChild(document.createTextNode(p));
  });
  return frag;
}

/* ---------- config / prefs / state ---------- */
/* Dev overrides (?api= / localStorage) are honoured ONLY on localhost.
   On the real site an attacker's link could otherwise point the app at
   their server and harvest the victim's Telegram initData. */
const IS_LOCAL_DEV = ['localhost', '127.0.0.1'].includes(location.hostname);
function resolveApiBase() {
  if (IS_LOCAL_DEV) {
    const q = new URLSearchParams(location.search).get('api');
    if (q) { try { localStorage.setItem('telepop_api_base', q); } catch (e) {} return q.replace(/\/$/, ''); }
    let saved = '';
    try { saved = localStorage.getItem('telepop_api_base') || ''; } catch (e) {}
    if (saved) return saved.replace(/\/$/, '');
  }
  return (window.TELEPOP_API_BASE || '').replace(/\/$/, '');
}
const API_BASE = resolveApiBase();
function resolveInitData() {
  if (tg && tg.initData) return tg.initData;
  if (!IS_LOCAL_DEV) return '';
  try { return localStorage.getItem('telepop_init_data') || ''; } catch (e) { return ''; }
}
const prefs = (() => {
  let p = {};
  try { p = JSON.parse(localStorage.getItem('telepop_prefs') || '{}'); } catch (e) {}
  return Object.assign({ theme: '', notifications: true, reducedMotion: false, dataSaver: false }, p);
})();
function savePrefs() { try { localStorage.setItem('telepop_prefs', JSON.stringify(prefs)); } catch (e) {} }
function applyPrefs() {
  const light = prefs.theme ? prefs.theme === 'light' : (tg && tg.colorScheme === 'light');
  document.body.classList.toggle('light', !!light);
  document.body.classList.toggle('reduced-motion', !!prefs.reducedMotion);
  const meta = $('meta[name="theme-color"]');
  if (meta) meta.content = light ? '#ffffff' : '#101d29';
  if (tg && tg.setHeaderColor) { try { tg.setHeaderColor(light ? '#ffffff' : '#101d29'); } catch (e) {} }
  if (tg && tg.setBackgroundColor) { try { tg.setBackgroundColor(light ? '#ffffff' : '#101d29'); } catch (e) {} }
}
const state = {
  me: null, initData: '', route: '', navStack: [],
  feedTab: 'foryou', feedItems: [], feedCursor: null, feedDone: false,
  pops: [], stripShorts: [], itemCache: new Map(), viewed: new Set(),
  unreadNotifs: 0, pendingVideos: null, createMode: 'post',
  observers: []
};
function cacheItem(item) {
  if (!item || item.id == null) return;
  state.itemCache.set(String(item.id), item);
  try { sessionStorage.setItem('tp_item_' + item.id, JSON.stringify(item)); } catch (e) {}
}
function cachedItem(id) {
  if (state.itemCache.has(String(id))) return state.itemCache.get(String(id));
  try {
    const raw = sessionStorage.getItem('tp_item_' + id);
    if (raw) { const it = JSON.parse(raw); state.itemCache.set(String(id), it); return it; }
  } catch (e) {}
  return null;
}

/* ---------- format helpers ---------- */
function fmt(n) {
  n = Number(n) || 0;
  if (n < 1000) return String(n);
  if (n < 10000) return (n / 1000).toFixed(1).replace(/\.0$/, '') + 'K';
  if (n < 1000000) return Math.round(n / 1000) + 'K';
  if (n < 10000000) return (n / 1000000).toFixed(1).replace(/\.0$/, '') + 'M';
  return Math.round(n / 1000000) + 'M';
}
function timeAgo(ts) {
  const t = typeof ts === 'number' ? ts : Date.parse(ts || '');
  if (!t || isNaN(t)) return '';
  const s = Math.max(0, (Date.now() - t) / 1000);
  if (s < 60) return 'now';
  if (s < 3600) return Math.floor(s / 60) + 'm ago';
  if (s < 86400) return Math.floor(s / 3600) + 'h ago';
  if (s < 604800) return Math.floor(s / 86400) + 'd ago';
  return new Date(t).toLocaleDateString(undefined, { day: 'numeric', month: 'short' });
}
/* Only http/https or API-relative media URLs are allowed. javascript: and similar are blocked. */
function mediaUrl(u) {
  if (!u || typeof u !== 'string') return '';
  if (/^https?:\/\//i.test(u)) return u;
  if (/^blob:/i.test(u)) return u;
  if (u.startsWith('//')) return 'https:' + u;
  if (/^[a-z][a-z0-9+.-]*:/i.test(u)) return '';
  return API_BASE + (u.startsWith('/') ? u : '/' + u);
}
function haptic(kind) {
  try {
    if (!tg || !tg.HapticFeedback) return;
    if (kind === 'success' || kind === 'error' || kind === 'warning') tg.HapticFeedback.notificationOccurred(kind);
    else tg.HapticFeedback.impactOccurred(kind || 'light');
  } catch (e) {}
}
let toastTimer = null;
function toast(msg, isErr) {
  const t = $('#toast');
  t.textContent = msg;
  t.className = 'toast show' + (isErr ? ' err' : '');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { t.className = 'toast'; }, 3200);
}

/* ---------- API layer: {ok:true,data} / {ok:false,error:{code,message}} ---------- */
async function api(path, opts) {
  opts = opts || {};
  if (!navigator.onLine) throw new Error('You are offline. Check your connection and try again.');
  const headers = { 'X-Telegram-Init-Data': state.initData };
  let body;
  if (opts.form) body = opts.form;
  else if (opts.body !== undefined) { headers['Content-Type'] = 'application/json'; body = JSON.stringify(opts.body); }
  let res;
  try {
    res = await fetch(API_BASE + path, { method: opts.method || 'GET', headers, body });
  } catch (e) {
    throw new Error('Could not connect to the server. Please try again in a moment.');
  }
  let json = null;
  try { json = await res.json(); } catch (e) {}
  if (!json || json.ok !== true) {
    const m = json && json.error && json.error.message;
    const err = new Error(m || ('Request failed (' + res.status + '). Please try again.'));
    err.status = res.status;
    // initData expires after an hour and Telegram does not refresh it in
    // place: say so plainly instead of failing every tap with a toast.
    if (res.status === 401 && state.me) {
      showGate('Session expired',
        'Telegram sessions last one hour. Close TelePop and open it again from the bot to continue.',
        'Close TelePop', () => { if (tg && tg.close) tg.close(); else location.reload(); });
    }
    throw err;
  }
  return json.data;
}
function listOf(data, keys) {
  if (Array.isArray(data)) return data;
  if (!data) return [];
  for (const k of (keys || ['items'])) if (Array.isArray(data[k])) return data[k];
  return [];
}
/* Normalize user / item shapes in one place so every screen behaves the same. */
function normUser(u) {
  if (!u) return { id: '', username: '', telegramUsername: '', displayName: 'TelePop user', photoUrl: '', verified: false, isFollowing: false };
  const c = u.counts || {};
  return {
    id: u.id != null ? u.id : (u.userId != null ? u.userId : ''),
    username: u.username || '',
    telegramUsername: u.telegramUsername || u.telegram_username || '',
    displayName: u.displayName || u.name || u.username || 'TelePop user',
    photoUrl: u.photoUrl || u.avatarUrl || u.photo_url || '',
    bannerUrl: u.bannerUrl || u.banner_url || '',
    hasCustomPhoto: !!u.hasCustomPhoto,
    bio: u.bio || '',
    verified: !!u.verified,
    notifyBot: u.notifyBot == null ? true : !!u.notifyBot,
    isFollowing: !!(u.isFollowing || u.following),
    isBlocked: !!(u.isBlocked || u.blocked),
    counts: {
      followers: c.followers != null ? c.followers : (u.followersCount || 0),
      following: c.following != null ? c.following : (u.followingCount || 0),
      posts: c.posts != null ? c.posts : (u.postsCount || 0),
      likes: c.likes != null ? c.likes : (u.likesCount || 0)
    }
  };
}
function normItem(it) {
  if (!it) return null;
  const c = it.counts || {}, v = it.viewer || {};
  const out = {
    id: it.id,
    type: it.type === 'short' || it.type === 'video' ? 'short' : 'post',
    author: normUser(it.author || it.user),
    text: it.text || it.caption || '',
    mediaUrl: it.mediaUrl || it.media_url || '',
    posterUrl: it.posterUrl || it.poster_url || '',
    mediaType: it.mediaType || (it.type === 'short' ? 'video' : ''),
    durationSeconds: it.durationSeconds != null ? it.durationSeconds : (it.duration_seconds != null ? it.duration_seconds : null),
    width: it.width || null,
    height: it.height || null,
    createdAt: it.createdAt || it.created_at || '',
    editedAt: it.editedAt || it.edited_at || '',
    counts: {
      likes: c.likes || 0, comments: c.comments || 0, reposts: c.reposts || 0,
      saves: c.saves || 0, views: c.views || 0
    },
    viewer: { liked: !!v.liked, saved: !!v.saved, reposted: !!v.reposted }
  };
  cacheItem(out);
  return out;
}
const itemPath = item => '/api/' + (item.type === 'short' ? 'shorts' : 'posts') + '/' + encodeURIComponent(item.id);
const isMe = user => state.me && String(user && user.id) === String(state.me.id);

/* ---------- shared components ---------- */
function avatar(user, cls, size) {
  const wrap = el('span', 'avf ' + (cls || ''));
  if (size) { wrap.style.width = size + 'px'; wrap.style.height = size + 'px'; wrap.style.fontSize = Math.round(size * 0.42) + 'px'; }
  const url = mediaUrl(user && user.photoUrl);
  const initial = ((user && (user.displayName || user.username)) || '?').trim().charAt(0).toUpperCase() || '?';
  wrap.textContent = initial;
  if (url) {
    const img = el('img'); img.src = url; img.alt = ''; img.loading = 'lazy';
    img.addEventListener('error', () => img.remove());
    wrap.textContent = ''; wrap.appendChild(img);
  }
  return wrap;
}
function openImageViewer(url, label) {
  const resolved = mediaUrl(url);
  if (!resolved) return;
  const wrap = el('div', 'imgviewer');
  wrap.setAttribute('role', 'dialog');
  wrap.setAttribute('aria-label', label || 'Photo');
  const img = el('img'); img.src = resolved; img.alt = label || '';
  const close = btn('imgviewer-close', null, () => wrap.remove(), 'Close photo');
  close.appendChild(iconEl('x'));
  wrap.append(img, close);
  wrap.addEventListener('click', e => { if (e.target === wrap) wrap.remove(); });
  document.body.appendChild(wrap);
  haptic('light');
}
function nameWithBadge(user, cls) {
  const s = el('span', cls);
  s.style.display = 'inline-flex'; s.style.alignItems = 'center'; s.style.gap = '4px';
  s.appendChild(el('span', null, user.displayName || user.username || ''));
  if (user.verified) s.appendChild(iconEl('verified'));
  return s;
}
function formatDuration(seconds) {
  const total = Math.max(0, Math.round(Number(seconds) || 0));
  if (!total) return '';
  return Math.floor(total / 60) + ':' + String(total % 60).padStart(2, '0');
}
function appendVideoThumb(container, mediaUrlValue, posterUrlValue) {
  const url = mediaUrl(mediaUrlValue);
  const poster = mediaUrl(posterUrlValue);
  const addFallbackVideo = () => {
    if (!url || container.querySelector('video.short-thumb-video')) return;
    const v = document.createElement('video');
    v.className = 'short-thumb-video';
    v.src = url + (url.includes('#') ? '' : '#t=0.1');
    v.muted = true;
    v.playsInline = true;
    v.preload = prefs.dataSaver ? 'none' : 'metadata';
    v.tabIndex = -1;
    v.setAttribute('aria-hidden', 'true');
    v.setAttribute('webkit-playsinline', '');
    v.addEventListener('loadedmetadata', () => {
      // Some Android WebViews keep a black surface until an explicit seek,
      // even with a media fragment. A tiny seek forces the first frame.
      try {
        if (v.duration > 0.25 && v.currentTime < 0.05) v.currentTime = 0.1;
      } catch (e) {}
    });
    container.appendChild(v);
  };
  if (poster) {
    const img = el('img', 'short-thumb-img');
    img.src = poster;
    img.alt = '';
    img.loading = 'lazy';
    img.addEventListener('error', () => { img.remove(); addFallbackVideo(); });
    container.appendChild(img);
  } else {
    addFallbackVideo();
  }
}
function durationBadge(item) {
  const label = formatDuration(item && item.durationSeconds);
  return label ? el('span', 'duration-badge', label) : null;
}
function followButton(user, plus) {
  if (isMe(user)) return el('span');
  const b = btn('follow' + (user.isFollowing ? ' following' : ''),
    user.isFollowing ? 'Following' : (plus ? '+ Follow' : 'Follow'));
  b.addEventListener('click', async e => {
    e.stopPropagation();
    b.disabled = true;
    try {
      const d = await api('/api/users/' + encodeURIComponent(user.id) + '/follow', { method: 'POST', body: {} });
      user.isFollowing = d && typeof d.following === 'boolean' ? d.following : !user.isFollowing;
      if (d && typeof d.isFollowing === 'boolean') user.isFollowing = d.isFollowing;
      b.textContent = user.isFollowing ? 'Following' : (plus ? '+ Follow' : 'Follow');
      b.classList.toggle('following', user.isFollowing);
      haptic('light');
    } catch (err) { toast(err.message, true); }
    b.disabled = false;
  });
  return b;
}
/* Unblock with an English confirm; after() runs once the server agrees. */
function confirmUnblock(user, after) {
  confirmSheet('Unblock this user?', 'Their posts will become visible to you again.', 'Unblock', async () => {
    try {
      await api('/api/users/' + encodeURIComponent(user.id) + '/block', { method: 'DELETE' });
      user.isBlocked = false;
      toast('Unblocked');
      if (after) after();
    } catch (err) { toast(err.message, true); }
  });
}
function skeletonPosts(n) {
  const frag = document.createDocumentFragment();
  for (let i = 0; i < (n || 2); i++) {
    const sk = el('div', 'skel'); sk.setAttribute('aria-hidden', 'true');
    const row = el('div', 'srow');
    row.appendChild(el('div', 'shine sav'));
    const col = el('div'); col.style.flex = '1';
    const l1 = el('div', 'shine sline'); l1.style.width = '42%';
    const l2 = el('div', 'shine sline'); l2.style.width = '26%'; l2.style.marginBottom = '0';
    col.append(l1, l2); row.appendChild(col);
    const ph = el('div', 'shine sphoto');
    sk.append(row, ph); frag.appendChild(sk);
  }
  return frag;
}
function skeletonRows(n) {
  const frag = document.createDocumentFragment();
  for (let i = 0; i < (n || 5); i++) {
    const sk = el('div', 'skel skel-row'); sk.setAttribute('aria-hidden', 'true');
    const row = el('div', 'srow');
    row.appendChild(el('div', 'shine sav'));
    const col = el('div'); col.style.flex = '1';
    const l1 = el('div', 'shine sline'); l1.style.width = '46%';
    const l2 = el('div', 'shine sline'); l2.style.width = '30%'; l2.style.marginBottom = '0';
    col.append(l1, l2); row.appendChild(col);
    sk.appendChild(row); frag.appendChild(sk);
  }
  return frag;
}
function emptyState(icon, title, text, actionLabel, actionFn) {
  const box = el('div', 'empty');
  const eic = el('div', 'eic'); eic.appendChild(iconEl(icon));
  box.append(eic, el('h3', null, title), el('p', null, text));
  if (actionLabel) box.appendChild(btn('btn-grad', actionLabel, actionFn));
  return box;
}
function errorState(msg, retryFn) {
  const box = el('div', 'errbox');
  box.append(el('h3', null, 'Something went wrong'), el('p', null, msg || 'Please try again.'));
  if (retryFn) box.appendChild(btn('btn-grad', 'Retry', retryFn));
  return box;
}
function subHeader(title, backTo, rightBtn) {
  const hd = el('div', 'subhd');
  if (backTo !== null) {
    const b = btn('ic', null, () => back(backTo), 'Back');
    b.appendChild(iconEl('chev')); hd.appendChild(b);
  }
  hd.appendChild(el('h2', null, title));
  if (rightBtn) hd.appendChild(rightBtn);
  return hd;
}
/* Bottom sheet — menu / confirm / report all come from here. */
function openSheet(build) {
  closeSheet();
  const wrap = el('div', 'sheetwrap'); wrap.id = 'sheetwrap';
  const sheet = el('div', 'sheet'); sheet.setAttribute('role', 'dialog');
  sheet.appendChild(el('div', 'grab'));
  build(sheet);
  wrap.appendChild(sheet);
  wrap.addEventListener('click', e => { if (e.target === wrap) closeSheet(); });
  document.body.appendChild(wrap);
  return sheet;
}
function closeSheet() { const w = $('#sheetwrap'); if (w) w.remove(); }
function menuSheet(title, items) {
  openSheet(sheet => {
    if (title) sheet.appendChild(el('h3', null, title));
    items.forEach(it => {
      const b = btn('menuitem' + (it.danger ? ' danger' : ''), null, () => { closeSheet(); it.fn && it.fn(); });
      b.appendChild(iconEl(it.icon || 'info'));
      b.appendChild(el('span', null, it.label));
      sheet.appendChild(b);
    });
  });
}
function confirmSheet(title, text, okLabel, onOk, onCancel) {
  openSheet(sheet => {
    sheet.appendChild(el('h3', null, title));
    const p = el('p', null, text); p.style.color = 'var(--muted)'; p.style.lineHeight = '1.55'; p.style.fontSize = '15px';
    sheet.appendChild(p);
    const row = el('div', 'btnrow');
    row.appendChild(btn('btn-ghost', 'Cancel', () => { closeSheet(); if (onCancel) onCancel(); }));
    const ok = btn('btn-grad', okLabel, async () => { ok.disabled = true; await onOk(); closeSheet(); });
    row.appendChild(ok);
    sheet.appendChild(row);
  });
}
function reportSheet(targetType, targetId) {
  const reasons = ['Spam', 'Harassment or bullying', 'Hate speech', 'Violence', 'Sexual content', 'Misinformation', 'Other'];
  openSheet(sheet => {
    sheet.appendChild(el('h3', null, 'Report'));
    const p = el('p', null, 'Choose a reason. Your report goes to the team and the other user will not be told.');
    p.style.color = 'var(--muted)'; p.style.fontSize = '14px'; p.style.marginBottom = '8px';
    sheet.appendChild(p);
    reasons.forEach(r => {
      const b = btn('menuitem', null, async () => {
        closeSheet();
        try {
          await api('/api/reports', { method: 'POST', body: { targetType, targetId, reason: r } });
          toast('Report sent. Thank you.'); haptic('success');
        } catch (err) { toast(err.message, true); }
      });
      b.appendChild(iconEl('flag')); b.appendChild(el('span', null, r));
      sheet.appendChild(b);
    });
  });
}
async function shareItem(item) {
  const url = location.origin + location.pathname + '#/' + (item.type === 'short' ? 'short/' : 'post/') + item.id;
  const text = (item.text || 'Check this out on TelePop').slice(0, 140);
  haptic('light');
  if (tg && tg.openTelegramLink) {
    tg.openTelegramLink('https://t.me/share/url?url=' + encodeURIComponent(url) + '&text=' + encodeURIComponent(text));
    return;
  }
  if (navigator.share) {
    try { await navigator.share({ title: 'TelePop', text, url }); return; } catch (e) { if (e && e.name === 'AbortError') return; }
  }
  try { await navigator.clipboard.writeText(url); toast('Link copied'); }
  catch (e) { toast(url); }
}
/* Like / save / repost toggle — UI first, revert on failure. A second tap
   while the request is in flight is ignored, so counts cannot desync. */
const togglePending = new Set();
async function toggleAction(item, kind, ui) {
  const pendingKey = item.type + ':' + item.id + ':' + kind;
  if (togglePending.has(pendingKey)) return;
  togglePending.add(pendingKey);
  const key = kind === 'like' ? 'liked' : kind === 'save' ? 'saved' : 'reposted';
  const countKey = kind === 'like' ? 'likes' : kind === 'save' ? 'saves' : 'reposts';
  const before = item.viewer[key], beforeCount = item.counts[countKey];
  item.viewer[key] = !before;
  item.counts[countKey] = Math.max(0, beforeCount + (item.viewer[key] ? 1 : -1));
  ui && ui();
  try {
    const d = await api(itemPath(item) + '/' + kind, { method: 'POST', body: {} });
    if (d) {
      if (typeof d.active === 'boolean') item.viewer[key] = d.active;
      else if (typeof d[key] === 'boolean') item.viewer[key] = d[key];
      if (d.counts && typeof d.counts[countKey] === 'number') item.counts[countKey] = d.counts[countKey];
      else if (typeof d.count === 'number') item.counts[countKey] = d.count;
    }
    cacheItem(item);
    ui && ui();
  } catch (err) {
    item.viewer[key] = before; item.counts[countKey] = beforeCount;
    ui && ui();
    toast(err.message, true);
  } finally {
    togglePending.delete(pendingKey);
  }
}
function markViewed(item) {
  const k = item.type + ':' + item.id;
  if (state.viewed.has(k)) return;
  state.viewed.add(k);
  api(itemPath(item) + '/view', { method: 'POST', body: {} }).catch(() => {});
}
function editItemSheet(item, onEdited) {
  openSheet(sheet => {
    sheet.appendChild(el('h3', null, item.type === 'short' ? 'Edit caption' : 'Edit post'));
    const field = el('div', 'field');
    const ta = document.createElement('textarea');
    ta.rows = 4; ta.maxLength = 1000; ta.value = item.text || '';
    ta.placeholder = item.type === 'short' ? 'Add a caption…' : "What's popping?";
    ta.setAttribute('aria-label', item.type === 'short' ? 'Short caption' : 'Post text');
    const counter = el('div', 'hint edit-count', ta.value.length + ' / 1000');
    ta.addEventListener('input', () => {
      counter.textContent = ta.value.length + ' / 1000';
      save.disabled = ta.value.trim() === (item.text || '').trim();
    });
    field.append(ta, counter);
    sheet.appendChild(field);
    const row = el('div', 'btnrow');
    row.appendChild(btn('btn-ghost', 'Cancel', closeSheet));
    const save = btn('btn-grad', 'Save', async () => {
      save.disabled = true; save.textContent = 'Saving…';
      try {
        const body = item.type === 'short' ? { caption: ta.value.trim() } : { text: ta.value.trim() };
        const d = await api(itemPath(item), { method: 'PATCH', body });
        const fresh = normItem((d && (d.post || d.short || d.item)) || {});
        if (fresh) { item.text = fresh.text; item.editedAt = fresh.editedAt; }
        else { item.text = ta.value.trim(); item.editedAt = new Date().toISOString(); }
        cacheItem(item);
        closeSheet();
        toast(item.type === 'short' ? 'Caption updated' : 'Post updated');
        haptic('success');
        if (onEdited) onEdited(item);
      } catch (err) {
        toast(err.message, true); haptic('error');
        save.disabled = false; save.textContent = 'Save';
      }
    });
    save.disabled = true;
    row.appendChild(save);
    sheet.appendChild(row);
    setTimeout(() => ta.focus(), 80);
  });
}
function itemMenu(item, onDeleted, onEdited) {
  const items = [
    { icon: 'link', label: 'Copy link', fn: async () => {
        const url = location.origin + location.pathname + '#/' + (item.type === 'short' ? 'short/' : 'post/') + item.id;
        try { await navigator.clipboard.writeText(url); toast('Link copied'); } catch (e) { toast(url); }
      } },
    { icon: 'user', label: 'View profile', fn: () => go('#/user/' + encodeURIComponent(item.author.username || item.author.id)) }
  ];
  if (isMe(item.author)) {
    items.push({ icon: 'pencil', label: item.type === 'short' ? 'Edit caption' : 'Edit post',
      fn: () => editItemSheet(item, onEdited) });
    items.push({ icon: 'trash', label: item.type === 'short' ? 'Delete Short' : 'Delete post', danger: true, fn: () =>
      confirmSheet('Delete this?', 'This will be removed permanently. It cannot be undone.', 'Delete', async () => {
        try {
          await api(itemPath(item), { method: 'DELETE' });
          toast('Deleted'); haptic('success');
          onDeleted && onDeleted();
        } catch (err) { toast(err.message, true); }
      }) });
  } else {
    items.push({ icon: 'flag', label: 'Report', fn: () => reportSheet(item.type, item.id) });
    items.push({ icon: 'block', label: 'Block @' + (item.author.username || ''), danger: true, fn: () =>
      confirmSheet('Block this user?', 'Their posts will no longer be visible to you.', 'Block', async () => {
        try {
          await api('/api/users/' + encodeURIComponent(item.author.id) + '/block', { method: 'POST', body: {} });
          toast('Blocked'); onDeleted && onDeleted();
        } catch (err) { toast(err.message, true); }
      }) });
  }
  menuSheet(null, items);
}
/* Post card from the design. */
function postCard(item, opts) {
  opts = opts || {};
  const card = el('article', 'post');
  const head = el('div', 'phead');
  const avBtn = btn(null, null, () => go('#/user/' + encodeURIComponent(item.author.username || item.author.id)), 'Profile');
  avBtn.style.padding = '0';
  avBtn.appendChild(avatar(item.author, 'av', 41));
  const who = el('div', 'who');
  const un = el('div', 'un');
  un.appendChild(el('span', null, '@' + (item.author.username || item.author.displayName)));
  if (item.author.verified) un.appendChild(iconEl('verified'));
  un.style.cursor = 'pointer';
  un.addEventListener('click', () => go('#/user/' + encodeURIComponent(item.author.username || item.author.id)));
  const meta = el('div', 'meta', item.author.displayName + (item.createdAt ? ' · ' + timeAgo(item.createdAt) : '') + (item.editedAt ? ' · Edited' : ''));
  who.append(un, meta);
  head.append(avBtn, who);
  if (!isMe(item.author) && !opts.hideFollow) head.appendChild(followButton(item.author, true));
  const dots = btn('dots', null, () => itemMenu(item, opts.onDeleted || (() => card.remove()), () => {
    const fresh = postCard(item, opts);
    card.replaceWith(fresh);
    if (opts.onEdited) opts.onEdited(item);
  }), 'More options');
  dots.appendChild(iconEl('dots'));
  head.appendChild(dots);
  card.appendChild(head);

  if (item.text) {
    const p = el('p', 'ptext');
    p.appendChild(richText(item.text));
    if (!opts.detail) { p.style.cursor = 'pointer'; p.addEventListener('click', () => openItem(item)); }
    card.appendChild(p);
  }
  const mUrl = mediaUrl(item.mediaUrl);
  if (mUrl) {
    if (item.type === 'short') {
      const ph = btn('pphoto shortfeed', null, () => openItem(item), 'Open Short');
      const ratio = item.width && item.height
        ? Math.min(1.91, Math.max(0.4, item.width / item.height))
        : 9 / 16;
      ph.style.setProperty('--short-ar', String(ratio));
      appendVideoThumb(ph, item.mediaUrl, item.posterUrl);
      const play = el('span', 'short-play');
      play.appendChild(iconEl('play'));
      ph.appendChild(play);
      const badge = durationBadge(item);
      if (badge) ph.appendChild(badge);
      card.appendChild(ph);
    } else if (item.mediaType === 'video') {
      const ph = el('div', 'pphoto');
      const v = document.createElement('video');
      v.src = mUrl; v.controls = true; v.playsInline = true;
      v.preload = prefs.dataSaver ? 'none' : 'metadata';
      if (item.posterUrl) v.poster = mediaUrl(item.posterUrl);
      ph.appendChild(v);
      card.appendChild(ph);
    } else {
      const ph = el('div', 'pphoto');
      const img = el('img'); img.src = mUrl; img.alt = ''; img.loading = 'lazy';
      img.addEventListener('error', () => ph.remove());
      if (!opts.detail) img.addEventListener('click', () => openItem(item));
      ph.appendChild(img);
      card.appendChild(ph);
    }
  }

  const acts = el('div', 'pacts');
  const likeBtn = btn('act', null, () => {
    haptic('light');
    likeBtn.classList.remove('pop-anim'); void likeBtn.offsetWidth; likeBtn.classList.add('pop-anim');
    toggleAction(item, 'like', paint);
  }, 'Like');
  const cBtn = btn('act', null, () => opts.detail ? focusCommentBox() : openItem(item), 'Comments');
  const rBtn = btn('act', null, () => { haptic('light'); toggleAction(item, 'repost', paint); }, 'Repost');
  const sBtn = btn('act', null, () => shareItem(item), 'Share');
  const saveBtn = btn('act', null, async () => {
    haptic('light');
    await toggleAction(item, 'save', paint);
    if (!item.viewer.saved && opts.onUnsave) opts.onUnsave(item);
  }, 'Save');
  saveBtn.style.marginRight = '0';
  function paint() {
    likeBtn.className = 'act' + (item.viewer.liked ? ' liked' : '');
    likeBtn.innerHTML = '';
    const ho = el('span', 'heart-o'); ho.innerHTML = I.heart;
    const hf = el('span', 'heart-f'); hf.innerHTML = I.heartf;
    likeBtn.append(ho, hf, el('b', null, fmt(item.counts.likes)));
    cBtn.innerHTML = ''; cBtn.append(iconEl('comment'), el('b', null, fmt(item.counts.comments)));
    rBtn.className = 'act' + (item.viewer.reposted ? ' on' : '');
    rBtn.innerHTML = ''; rBtn.append(iconEl('repost'), el('b', null, fmt(item.counts.reposts)));
    sBtn.innerHTML = ''; sBtn.append(iconEl('share'), el('b', null, ' '));
    saveBtn.className = 'act' + (item.viewer.saved ? ' saved' : '');
    saveBtn.innerHTML = ''; saveBtn.append(iconEl('bookmark'), el('b', null, ' '));
  }
  paint();
  const views = el('span', 'views');
  views.append(iconEl('eye'), el('span', null, fmt(item.counts.views) + ' views'));
  acts.append(likeBtn, cBtn, rBtn, sBtn, saveBtn, views);
  card.appendChild(acts);

  if (!opts.detail && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => { if (en.isIntersecting) { markViewed(item); io.disconnect(); } });
    }, { threshold: 0.5 });
    io.observe(card);
    state.observers.push(io);
  }
  return card;
}
function openItem(item) {
  cacheItem(item);
  if (item.type === 'short') { state.pendingVideos = { items: [item], startId: item.id }; go('#/videos'); }
  else go('#/post/' + encodeURIComponent(item.id));
}
function focusCommentBox() { const t = $('#commentText'); if (t) t.focus(); }
/* Messaging lives in Telegram itself: open the person's Telegram chat.
   Only their real Telegram username is used — never the TelePop username,
   which can be different and could belong to someone else on Telegram. */
function openTelegramChat(telegramUsername) {
  const name = String(telegramUsername || '').trim().replace(/^@+/, '');
  if (!/^[A-Za-z0-9_]{5,32}$/.test(name)) return;
  const url = 'https://t.me/' + name;
  haptic('light');
  if (tg && tg.openTelegramLink) { tg.openTelegramLink(url); return; }
  window.open(url, '_blank', 'noopener,noreferrer');
}

/* ---------- bottom nav (Feed / Explore / Create / Shorts / Profile) ---------- */
function bottomNav(active) {
  const nav = el('nav', 'nav');
  const mk = (key, icon, label, hash, badge) => {
    const b = btn('nav-' + key + (active === key ? ' on' : ''), null, () => { haptic('light'); go(hash); }, label);
    if (key === 'profile' && state.me) b.appendChild(avatar(state.me, 'navav', 26));
    else if (key === 'shorts' && active === key) b.appendChild(iconEl('shortsf'));
    else b.appendChild(iconEl(active === key && icon === 'home' ? 'homef' : icon));
    b.appendChild(el('span', 'navlabel', label));
    if (badge > 0) b.appendChild(el('span', 'nbadge', badge > 99 ? '99+' : String(badge)));
    return b;
  };
  nav.appendChild(mk('feed', 'home', 'Feed', '#/feed'));
  nav.appendChild(mk('explore', 'compass', 'Explore', '#/explore'));
  const create = btn('create' + (active === 'create' ? ' on' : ''), null, () => { haptic('medium'); go('#/create'); }, 'Create');
  const cbtn = el('span', 'btn'); cbtn.appendChild(iconEl('plus'));
  create.append(cbtn, el('span', null, 'Create'));
  nav.appendChild(create);
  nav.appendChild(mk('shorts', 'shorts', 'Shorts', '#/videos'));
  nav.appendChild(mk('profile', 'user', 'Profile', '#/profile'));
  return nav;
}
function setScreen(node, activeNav) {
  state.observers.forEach(o => { try { o.disconnect(); } catch (e) {} });
  state.observers = [];
  app.innerHTML = '';
  app.appendChild(node);
  if (activeNav !== null) node.appendChild(bottomNav(activeNav || ''));
  window.scrollTo(0, 0);
}
function screenEl(id) { const s = el('section', 'screen on'); if (id) s.id = id; return s; }

/* ---------- Pops (stories) ---------- */
function normPop(p, fallbackAuthor) {
  const author = normUser(p.author || p.user || fallbackAuthor);
  return {
    id: p.id, author,
    mediaUrl: p.mediaUrl || p.media_url || '', mediaType: p.mediaType || '',
    caption: p.caption || '',
    createdAt: p.createdAt || '', viewed: !!(p.viewed || (p.viewer && p.viewer.viewed)),
    isMine: !!p.isMine || isMe(author)
  };
}
function addPop() { closePopViewer(); $('#popFile').click(); }
async function loadPops(row) {
  row.innerHTML = '';
  let mine = [], others = [], failed = false;
  try {
    const data = await api('/api/pops');
    const all = listOf(data).map(p => normPop(p));
    mine = all.filter(p => p.isMine);
    others = all.filter(p => !p.isMine)
      .sort((x, y) => (x.viewed === y.viewed ? 0 : x.viewed ? 1 : -1));
  } catch (err) { failed = true; }
  /* Viewer walks my Pops first, then everyone else in row order. */
  state.pops = mine.concat(others);
  /* My Pop: my photo, gradient ring when a Pop is live, + badge to add more. */
  const wrap = el('div', 'popwrap');
  const my = btn('pop mine', null,
    () => { if (mine.length) openPopViewer(0); else addPop(); },
    mine.length ? 'View your Pop' : 'Add your Pop');
  const ring = el('div', 'ring' + (mine.length ? '' : ' none'));
  ring.appendChild(avatar(state.me || {}, 'my', 52));
  my.append(ring, el('span', null, 'My Pop'));
  const badge = btn('popadd' + (mine.length ? '' : ' big'), null, addPop, 'Add a Pop');
  badge.appendChild(iconEl('plus'));
  wrap.append(my, badge);
  row.appendChild(wrap);
  others.forEach((pop, i) => {
    const b = btn('pop' + (pop.viewed ? ' viewed' : ''), null,
      () => openPopViewer(mine.length + i), 'View Pop');
    const r = el('div', 'ring');
    r.appendChild(avatar(pop.author, '', 52));
    b.append(r, el('span', null, '@' + (pop.author.username || pop.author.displayName)));
    row.appendChild(b);
  });
  if (failed) {
    const note = el('span', null, 'Pops could not load');
    note.style.color = 'var(--muted)'; note.style.fontSize = '13px'; note.style.alignSelf = 'center';
    row.appendChild(note);
  }
}
function openPopViewer(startIdx) {
  closePopViewer();
  let idx = startIdx, timer = null;
  const view = el('div', 'popview'); view.id = 'popview';
  const barWrap = el('div', 'pvbar'); const bar = el('i'); barWrap.appendChild(bar);
  const head = el('div', 'pvhead');
  const mediaBox = el('div', 'pvmedia');
  view.append(barWrap, head, mediaBox);
  document.body.appendChild(view);
  function show() {
    clearTimeout(timer);
    const pop = state.pops[idx];
    if (!pop) { closePopViewer(); return; }
    head.innerHTML = '';
    head.appendChild(avatar(pop.author, '', 38));
    const n = el('div', 'n', '@' + (pop.author.username || pop.author.displayName));
    if (pop.createdAt) n.appendChild(el('span', null, timeAgo(pop.createdAt)));
    head.appendChild(n);
    if (pop.isMine) {
      const add = btn(null, null, addPop, 'Add another Pop'); add.appendChild(iconEl('plus'));
      const del = btn(null, null, () => {
        clearTimeout(timer);
        confirmSheet('Delete this Pop?', 'This Pop will be removed permanently. It cannot be undone.', 'Delete', async () => {
          try {
            await api('/api/pops/' + encodeURIComponent(pop.id), { method: 'DELETE' });
            state.pops.splice(idx, 1);
            state.popsDirty = true;
            toast('Pop deleted'); haptic('success');
            if (!state.pops.length) closePopViewer(true);
            else { if (idx >= state.pops.length) idx = state.pops.length - 1; show(); }
          } catch (err) { toast(err.message, true); haptic('error'); show(); }
        }, () => show());
      }, 'Delete Pop');
      del.appendChild(iconEl('trash'));
      head.append(add, del);
    }
    const close = btn(null, null, () => closePopViewer(true), 'Close'); close.appendChild(iconEl('x'));
    head.appendChild(close);
    mediaBox.innerHTML = '';
    const url = mediaUrl(pop.mediaUrl);
    const isVideo = pop.mediaType === 'video' || /\.(mp4|mov|webm)(\?|$)/i.test(url);
    let dur = 5000;
    if (isVideo) {
      const v = document.createElement('video');
      v.src = url; v.autoplay = true; v.playsInline = true; v.muted = false;
      v.addEventListener('loadedmetadata', () => { dur = Math.min(30000, (v.duration || 5) * 1000); restartBar(dur); });
      v.addEventListener('ended', next);
      mediaBox.appendChild(v);
    } else {
      const img = el('img'); img.src = url; img.alt = '';
      mediaBox.appendChild(img);
      restartBar(dur);
    }
    if (pop.caption) mediaBox.appendChild(el('div', 'pvcaption', pop.caption));
    const prev = btn('pvnav prev', null, () => { if (idx > 0) { idx--; show(); } }, 'Previous Pop');
    const nxt = btn('pvnav next', null, next, 'Next Pop');
    mediaBox.append(prev, nxt);
    if (!pop.viewed) {
      pop.viewed = true;
      if (!pop.isMine) state.popsDirty = true;
      api('/api/pops/' + encodeURIComponent(pop.id) + '/view', { method: 'POST', body: {} }).catch(() => {});
    }
    timer = setTimeout(next, dur + 400);
  }
  function restartBar(dur) {
    bar.style.transition = 'none'; bar.style.width = '0';
    void bar.offsetWidth;
    bar.style.transition = 'width ' + dur + 'ms linear'; bar.style.width = '100%';
  }
  function next() { idx++; if (idx >= state.pops.length) closePopViewer(true); else show(); }
  view._cleanup = () => clearTimeout(timer);
  show();
}
function closePopViewer(refresh) {
  const v = $('#popview');
  if (v) { if (v._cleanup) v._cleanup(); v.remove(); }
  if (refresh && state.popsDirty) {
    state.popsDirty = false;
    if (state.route === 'feed') { const row = $('.poprow'); if (row) loadPops(row); }
    else if (state.route === 'profile' || state.route === 'user') route();
  }
}
async function uploadPop(file) {
  if (!file) return;
  if (file.size > 20 * 1024 * 1024) { toast('This Pop is over 20 MB. Choose a smaller file.', true); return; }
  const form = new FormData();
  form.append('media', file);
  toast('Uploading your Pop…');
  try {
    await api('/api/pops', { method: 'POST', form });
    toast('Pop posted'); haptic('success');
    if (state.route === 'feed') renderFeed();
    else if (state.route === 'profile' || state.route === 'user') route();
  } catch (err) { toast(err.message, true); haptic('error'); }
}

/* ---------- Feed ---------- */
function feedHeader() {
  const hd = el('header', 'hd');
  const logo = el('div', 'logo');
  const li = el('img'); li.src = 'logo.svg'; li.alt = 'TelePop';
  li.style.width = '100%'; li.style.height = '100%';
  logo.appendChild(li);
  const brand = el('div', 'brand');
  const nm = el('div', 'nm');
  const nmText = el('span');
  nmText.appendChild(document.createTextNode('Tele'));
  nmText.appendChild(el('span', 'pop', 'Pop'));
  nm.append(nmText, iconEl('verified'));
  brand.append(nm, el('div', 'sub', 'Telegram Social Feed'));
  const acts = el('div', 'acts');
  const search = btn(null, null, () => go('#/explore'), 'Search'); search.appendChild(iconEl('search'));
  const bell = btn(null, null, () => go('#/notifications'), 'Notifications'); bell.appendChild(iconEl('bell'));
  if (prefs.notifications && state.unreadNotifs > 0)
    bell.appendChild(el('span', 'nbadge', state.unreadNotifs > 99 ? '99+' : String(state.unreadNotifs)));
  const set = btn(null, null, () => go('#/settings'), 'Settings'); set.appendChild(iconEl('settings'));
  acts.append(search, bell, set);
  hd.append(logo, brand, acts);
  return hd;
}
async function renderFeed() {
  const scr = screenEl('home');
  scr.appendChild(feedHeader());
  const tabs = el('nav', 'tabs');
  [['foryou', 'For You'], ['following', 'Following'], ['trending', 'Trending'], ['videos', 'Videos']].forEach(([key, label]) => {
    const b = btn(state.feedTab === key ? 'on' : '', label, () => {
      if (key === 'videos') { state.pendingVideos = null; go('#/videos'); return; }
      state.feedTab = key; haptic('light'); renderFeed();
    });
    tabs.appendChild(b);
  });
  scr.appendChild(tabs);
  const popsSec = el('section', 'pops');
  popsSec.appendChild(el('h3', null, 'Pops'));
  const popRow = el('div', 'poprow');
  popsSec.appendChild(popRow);
  scr.appendChild(popsSec);
  const list = el('div'); list.id = 'feedList';
  list.appendChild(skeletonPosts(2));
  scr.appendChild(list);
  setScreen(scr, 'feed');
  loadPops(popRow);

  state.feedItems = []; state.feedCursor = null; state.feedDone = false;
  try {
    const data = await api('/api/feed?tab=' + state.feedTab + '&limit=20');
    if (state.route !== 'feed') return;
    state.feedItems = listOf(data).map(normItem).filter(Boolean);
    state.feedCursor = data && data.nextCursor ? data.nextCursor : null;
    state.feedDone = !state.feedCursor;
    paintFeed(list);
    if (state.feedTab === 'foryou') loadStrip(list);
  } catch (err) {
    if (state.route !== 'feed') return;
    list.innerHTML = '';
    list.appendChild(errorState(err.message, renderFeed));
  }
}
function paintFeed(list) {
  list.innerHTML = '';
  if (!state.feedItems.length) {
    const msgs = {
      foryou: ['Your feed is quiet', 'Nothing here yet — post the first Pop or follow people in Explore.'],
      following: ['No posts from people you follow', 'Posts from people you follow will show up here. Start in Explore.'],
      trending: ['Nothing trending yet', 'Trending posts will appear here as activity picks up.']
    };
    const m = msgs[state.feedTab] || msgs.foryou;
    list.appendChild(emptyState('compass', m[0], m[1], 'Find people to follow', () => go('#/explore')));
    return;
  }
  state.feedItems.forEach((item, i) => {
    list.appendChild(postCard(item, { onDeleted: () => {
      state.feedItems = state.feedItems.filter(x => x.id !== item.id);
      paintFeed(list);
    } }));
    if (i === 1 && state.stripShorts.length) list.appendChild(shortsStrip(state.stripShorts));
  });
  if (state.stripShorts.length && state.feedItems.length <= 2) list.appendChild(shortsStrip(state.stripShorts));
  if (!state.feedDone) {
    const more = btn('btn-ghost loadmore', 'Load more', async () => {
      more.disabled = true; more.textContent = 'Loading…';
      try {
        const data = await api('/api/feed?tab=' + state.feedTab + '&limit=20&cursor=' + encodeURIComponent(state.feedCursor));
        const items = listOf(data).map(normItem).filter(Boolean);
        state.feedItems = state.feedItems.concat(items);
        state.feedCursor = data && data.nextCursor ? data.nextCursor : null;
        state.feedDone = !state.feedCursor;
        paintFeed(list);
      } catch (err) { toast(err.message, true); more.disabled = false; more.textContent = 'Load more'; }
    });
    list.appendChild(more);
  }
}
async function loadStrip(list) {
  try {
    const data = await api('/api/feed?tab=videos&limit=10');
    state.stripShorts = listOf(data).map(normItem).filter(Boolean);
    if (state.route === 'feed' && state.stripShorts.length) paintFeed(list);
  } catch (e) { state.stripShorts = []; }
}
function shortsStrip(shorts) {
  const sec = el('section', 'strip');
  sec.appendChild(el('h3', null, 'Shorts for you'));
  const row = el('div', 'striprow');
  shorts.forEach(item => {
    const card = btn('scard', null, () => {
      state.pendingVideos = { items: shorts, startId: item.id };
      go('#/videos');
    }, 'Open Short');
    if (item.mediaUrl) {
      appendVideoThumb(card, item.mediaUrl, item.posterUrl);
    } else {
      const no = el('div', 'noimg'); no.appendChild(iconEl('video')); card.appendChild(no);
    }
    const vw = el('span', 'vw'); vw.append(iconEl('play'), el('span', null, fmt(item.counts.views)));
    card.appendChild(vw);
    const badge = durationBadge(item);
    if (badge) card.appendChild(badge);
    if (item.text) card.appendChild(el('span', 'cap', item.text.slice(0, 60)));
    row.appendChild(card);
  });
  sec.appendChild(row);
  return sec;
}

/* ---------- Videos / Shorts (full-screen vertical snap) ---------- */
async function renderVideos() {
  const scr = screenEl('videos');
  const top = el('div', 'vtop');
  const folBtn = btn('', 'Following', () => loadVideos('following'));
  const fyBtn = btn('on', 'For You', () => loadVideos('foryou'));
  const sp = el('span', 'sp');
  const search = btn('icbtn', null, () => go('#/explore'), 'Search'); search.appendChild(iconEl('search'));
  top.append(folBtn, fyBtn, sp, search);
  const feed = el('div', 'vfeed');
  feed.appendChild(el('div', 'spinner'));
  scr.append(top, feed);
  setScreen(scr, 'shorts');

  let cursor = null, loadingMore = false, mode = 'foryou';
  async function loadVideos(m) {
    mode = m;
    folBtn.className = m === 'following' ? 'on' : '';
    fyBtn.className = m === 'foryou' ? 'on' : '';
    feed.innerHTML = ''; feed.appendChild(el('div', 'spinner'));
    try {
      let items;
      if (m === 'foryou' && state.pendingVideos && state.pendingVideos.items.length) {
        items = state.pendingVideos.items;
        cursor = null;
      } else {
        const data = await api('/api/feed?tab=' + (m === 'following' ? 'following' : 'videos') + '&limit=10');
        items = listOf(data).map(normItem).filter(Boolean);
        if (m === 'following') items = items.filter(i => i.type === 'short');
        cursor = data && data.nextCursor ? data.nextCursor : null;
      }
      if (state.route !== 'videos') return;
      paintVideos(items);
    } catch (err) {
      if (state.route !== 'videos') return;
      feed.innerHTML = '';
      const box = errorState(err.message, () => loadVideos(m));
      box.style.paddingTop = '40dvh';
      feed.appendChild(box);
    }
  }
  function paintVideos(items) {
    feed.innerHTML = '';
    if (!items.length) {
      const box = emptyState('video', 'No Shorts yet',
        mode === 'following' ? 'Shorts from people you follow will show up here.' : 'Upload the first Short from Create.',
        'Upload a Short', () => { state.createMode = 'short'; go('#/create'); });
      box.style.paddingTop = '34dvh';
      feed.appendChild(box);
      return;
    }
    items.forEach(item => feed.appendChild(videoItem(item)));
    const startId = state.pendingVideos && state.pendingVideos.startId;
    state.pendingVideos = null;
    if (startId) {
      const target = feed.querySelector('[data-vid="' + CSS.escape(String(startId)) + '"]');
      if (target) target.scrollIntoView();
    }
    observeVideos(feed);
    feed.onscroll = async () => {
      if (!cursor || loadingMore) return;
      if (feed.scrollTop + feed.clientHeight * 2 < feed.scrollHeight) return;
      loadingMore = true;
      try {
        const data = await api('/api/feed?tab=videos&limit=10&cursor=' + encodeURIComponent(cursor));
        const more = listOf(data).map(normItem).filter(Boolean);
        cursor = data && data.nextCursor ? data.nextCursor : null;
        more.forEach(item => feed.appendChild(videoItem(item)));
        observeVideos(feed);
      } catch (e) { cursor = null; }
      loadingMore = false;
    };
  }
  loadVideos('foryou');
}
function videoItem(item) {
  const wrap = el('div', 'vitem');
  wrap.dataset.vid = item.id;
  const url = mediaUrl(item.mediaUrl);
  const v = document.createElement('video');
  v.src = url; v.loop = true; v.muted = true; v.playsInline = true;
  v.preload = prefs.dataSaver ? 'none' : 'metadata';
  wrap.appendChild(v);
  wrap.appendChild(el('div', 'shade'));
  const playInd = el('div', 'playind'); playInd.appendChild(iconEl('play'));
  wrap.appendChild(playInd);
  v.addEventListener('click', () => {
    if (v.paused) { v.muted = false; v.play().catch(() => {}); wrap.classList.remove('paused'); }
    else { v.pause(); wrap.classList.add('paused'); }
  });
  const progTrack = el('div', 'prog-track');
  const prog = el('div', 'prog');
  v.addEventListener('timeupdate', () => {
    if (v.duration) prog.style.width = (v.currentTime / v.duration * 100) + '%';
  });
  wrap.append(progTrack, prog);

  const rail = el('div', 'rail');
  const likeBtn = btn('r', null, () => { haptic('light'); toggleAction(item, 'like', paint); }, 'Like');
  const cBtn = btn('r', null, () => openCommentsSheet(item), 'Comments');
  const shareBtn = btn('r', null, () => shareItem(item), 'Share');
  const saveBtn = btn('r', null, () => { haptic('light'); toggleAction(item, 'save', paint); }, 'Save');
  const menuBtn = btn('r', null, () => itemMenu(item, () => wrap.remove(), () => {
    let p = cap.querySelector('p');
    if (!p) { p = el('p'); cap.appendChild(p); }
    p.innerHTML = ''; p.appendChild(richText(item.text || ''));
    if (item.editedAt && !cap.querySelector('.vedited')) cap.appendChild(el('span', 'vedited', 'Edited'));
  }), 'More options');
  function railBtn(b, icon, label) {
    b.innerHTML = '';
    const circ = el('div', 'circ'); circ.appendChild(iconEl(icon));
    b.append(circ, el('b', null, label));
  }
  function paint() {
    likeBtn.className = 'r' + (item.viewer.liked ? ' liked' : '');
    railBtn(likeBtn, item.viewer.liked ? 'heartf' : 'heart', fmt(item.counts.likes));
    railBtn(cBtn, 'comment', fmt(item.counts.comments));
    railBtn(shareBtn, 'share', 'Share');
    saveBtn.className = 'r' + (item.viewer.saved ? ' saved' : '');
    railBtn(saveBtn, 'bookmark', 'Save');
    railBtn(menuBtn, 'dots', '');
  }
  paint();
  rail.append(likeBtn, cBtn, shareBtn, saveBtn, menuBtn);
  wrap.appendChild(rail);

  const cap = el('div', 'cap');
  const uRow = el('div');
  uRow.style.display = 'flex'; uRow.style.alignItems = 'center'; uRow.style.gap = '9px';
  const uBtn = btn('u', null, () => go('#/user/' + encodeURIComponent(item.author.username || item.author.id)), 'Profile');
  uBtn.append(avatar(item.author, '', 36), el('span', null, '@' + (item.author.username || item.author.displayName)));
  if (item.author.verified) uBtn.appendChild(iconEl('verified'));
  uRow.appendChild(uBtn);
  if (!isMe(item.author)) uRow.appendChild(followButton(item.author, false));
  cap.appendChild(uRow);
  if (item.text) {
    const p = el('p'); p.appendChild(richText(item.text)); cap.appendChild(p);
  }
  if (item.editedAt) cap.appendChild(el('span', 'vedited', 'Edited'));
  wrap.appendChild(cap);
  wrap._video = v; wrap._item = item;
  return wrap;
}
function observeVideos(feed) {
  if (!('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      const v = en.target._video, item = en.target._item;
      if (!v) return;
      if (en.intersectionRatio >= 0.65) {
        if (!prefs.dataSaver && !prefs.reducedMotion) v.play().catch(() => {});
        en.target.classList.toggle('paused', v.paused);
        if (item) markViewed(item);
      } else {
        v.pause();
      }
    });
  }, { root: feed, threshold: [0, 0.65, 1] });
  feed.querySelectorAll('.vitem').forEach(n => io.observe(n));
  state.observers.push(io);
}

/* ---------- Comments ---------- */
function commentRow(item, c, onRemoved, onReply) {
  const author = normUser(c.author || c.user);
  const row = el('div', 'comment');
  const avBtn = btn(null, null, () => { closeSheet(); go('#/user/' + encodeURIComponent(author.username || author.id)); }, 'Profile');
  avBtn.style.padding = '0';
  avBtn.appendChild(avatar(author, 'av', 37));
  const body = el('div', 'body');
  const head = el('div');
  head.appendChild(el('span', 'n', author.displayName));
  if (c.createdAt) head.appendChild(el('span', 't', timeAgo(c.createdAt)));
  const txt = el('div'); txt.appendChild(richText(c.text || ''));
  body.append(head, txt);
  const cacts = el('div', 'cacts');
  if (onReply) cacts.appendChild(btn(null, 'Reply', () => onReply(c, author)));
  if (isMe(author)) {
    cacts.appendChild(btn('danger', 'Delete', () =>
      confirmSheet('Delete this comment?', 'This comment will be removed permanently.', 'Delete', async () => {
        try {
          await api('/api/comments/' + encodeURIComponent(c.id), { method: 'DELETE' });
          item.counts.comments = Math.max(0, item.counts.comments - 1);
          row.remove(); onRemoved && onRemoved();
          toast('Comment deleted');
        } catch (err) { toast(err.message, true); }
      })));
  }
  if (cacts.childNodes.length) body.appendChild(cacts);
  const likeBtn = btn('lk' + (c.viewer && c.viewer.liked ? ' on' : ''), null, async () => {
    haptic('light');
    const was = !!(c.viewer && c.viewer.liked);
    c.viewer = c.viewer || {}; c.viewer.liked = !was;
    c.likes = Math.max(0, (c.likes || (c.counts && c.counts.likes) || 0) + (c.viewer.liked ? 1 : -1));
    paintLike();
    try {
      const d = await api('/api/comments/' + encodeURIComponent(c.id) + '/like', { method: 'POST', body: {} });
      if (d && typeof d.liked === 'boolean') c.viewer.liked = d.liked;
      if (d && typeof d.likes === 'number') c.likes = d.likes;
      if (d && d.counts && typeof d.counts.likes === 'number') c.likes = d.counts.likes;
      paintLike();
    } catch (err) {
      c.viewer.liked = was;
      c.likes = Math.max(0, c.likes + (was ? 1 : -1));
      paintLike();
      toast(err.message, true);
    }
  }, 'Like comment');
  function paintLike() {
    likeBtn.className = 'lk' + (c.viewer && c.viewer.liked ? ' on' : '');
    likeBtn.innerHTML = '';
    likeBtn.append(iconEl(c.viewer && c.viewer.liked ? 'heartf' : 'heart'),
      el('b', null, fmt(c.likes != null ? c.likes : (c.counts && c.counts.likes) || 0)));
  }
  paintLike();
  row.append(avBtn, body, likeBtn);
  return row;
}
function commentsBlock(item) {
  const wrap = el('div');
  const list = el('div');
  list.appendChild(skeletonRows(3));
  const replyBar = el('div', 'replybar');
  const replyLabel = el('span');
  const replyCancel = btn(null, 'Cancel', () => setReply(null));
  replyBar.append(replyLabel, replyCancel);
  const bar = el('div', 'composerbar');
  const ta = document.createElement('textarea');
  ta.id = 'commentText'; ta.rows = 1; ta.maxLength = 500;
  ta.placeholder = 'Add a comment…';
  ta.setAttribute('aria-label', 'Add a comment');
  const send = btn('sendbtn', null, submit, 'Post comment');
  send.appendChild(iconEl('share'));
  send.disabled = true;
  ta.addEventListener('input', () => {
    send.disabled = !ta.value.trim();
    ta.style.height = 'auto';
    ta.style.height = Math.min(110, ta.scrollHeight) + 'px';
  });
  bar.append(avatar(state.me, '', 38), ta, send);
  wrap.append(list, replyBar, bar);
  let replyTo = null; // { rootId, username }
  function setReply(target) {
    replyTo = target;
    if (target) {
      replyLabel.innerHTML = '';
      replyLabel.append(document.createTextNode('Replying to '), el('b', null, '@' + target.username));
      replyBar.classList.add('on');
      ta.placeholder = 'Add a reply…';
      const mention = '@' + target.username + ' ';
      if (!ta.value.startsWith(mention)) ta.value = mention + ta.value.replace(/^@\S+\s*/, '');
      send.disabled = !ta.value.trim();
      ta.focus();
    } else {
      replyBar.classList.remove('on');
      ta.placeholder = 'Add a comment…';
    }
  }
  function onReply(c, author) {
    setReply({ rootId: c.parentId || c.id, username: author.username || author.displayName || '' });
  }
  function threadEl(c, replies) {
    const thread = el('div', 'thread');
    thread.dataset.cid = c.id;
    const box = el('div', 'replies');
    (replies || []).forEach(r => box.appendChild(commentRow(item, r, null, onReply)));
    thread.append(commentRow(item, c, () => { thread.remove(); load(); }, onReply), box);
    return thread;
  }
  let commentsCursor = null;
  const moreBtn = btn('btn-ghost loadmore', 'Load more comments', () => load(true));
  moreBtn.style.display = 'none';
  wrap.insertBefore(moreBtn, replyBar);
  async function load(append) {
    try {
      const path = itemPath(item) + '/comments?limit=50' +
        (append && commentsCursor ? '&cursor=' + encodeURIComponent(commentsCursor) : '');
      const data = await api(path);
      const comments = listOf(data);
      commentsCursor = data && data.nextCursor ? data.nextCursor : null;
      moreBtn.style.display = commentsCursor ? '' : 'none';
      if (!append) list.innerHTML = '';
      if (!append && !comments.length) {
        list.appendChild(emptyState('comment', 'No comments yet', 'Be the first to comment.'));
        return;
      }
      const byId = new Map(comments.map(c => [String(c.id), c]));
      const repliesOf = new Map();
      const roots = [];
      comments.forEach(c => {
        const pid = c.parentId != null ? String(c.parentId) : null;
        if (pid && byId.has(pid)) {
          if (!repliesOf.has(pid)) repliesOf.set(pid, []);
          repliesOf.get(pid).push(c);
        } else if (pid && append) {
          // Reply whose root was on an earlier page: attach to its thread.
          const box = list.querySelector('.thread[data-cid="' + CSS.escape(pid) + '"] .replies');
          if (box) box.appendChild(commentRow(item, c, null, onReply));
          else roots.push(c);
        } else roots.push(c);
      });
      roots.forEach(c => list.appendChild(threadEl(c, repliesOf.get(String(c.id)))));
    } catch (err) {
      if (!append) {
        list.innerHTML = '';
        list.appendChild(errorState(err.message, () => load()));
      } else toast(err.message, true);
    }
  }
  async function submit() {
    const text = ta.value.trim();
    if (!text) return;
    send.disabled = true;
    try {
      const body = { text };
      if (replyTo) body.parent_id = replyTo.rootId;
      const d = await api(itemPath(item) + '/comments', { method: 'POST', body });
      ta.value = ''; ta.style.height = 'auto';
      item.counts.comments += 1;
      cacheItem(item);
      const empty = list.querySelector('.empty');
      if (empty) empty.remove();
      const c = (d && (d.comment || d)) || {};
      if (c.id != null && c.parentId) {
        const thread = list.querySelector('.thread[data-cid="' + CSS.escape(String(c.parentId)) + '"] .replies');
        if (thread) thread.appendChild(commentRow(item, c, null, onReply));
        else load();
      } else if (c.id != null) {
        list.appendChild(threadEl(c, []));
      } else load();
      setReply(null);
      haptic('success');
    } catch (err) { toast(err.message, true); }
    send.disabled = false;
  }
  ta.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); submit(); } });
  load();
  return wrap;
}
function openCommentsSheet(item) {
  openSheet(sheet => {
    sheet.appendChild(el('h3', null, 'Comments'));
    sheet.appendChild(commentsBlock(item));
  });
}

/* Shared Short link (#/short/<id>): load that Short, then open the
   full-screen player on it. */
async function openShortById(id) {
  const cached = cachedItem(id);
  if (cached && cached.type === 'short') {
    state.pendingVideos = { items: [cached], startId: cached.id };
    renderVideos();
    return;
  }
  showSplash('Loading Short…');
  try {
    const data = await api('/api/shorts/' + encodeURIComponent(id));
    const item = normItem(data.short || data.item || data);
    if (state.route !== 'videos') return;
    state.pendingVideos = { items: [item], startId: item.id };
    renderVideos();
  } catch (err) {
    if (state.route !== 'videos') return;
    showGate('Short not found', 'This Short may have been deleted or is no longer available.',
      'Go to feed', () => go('#/feed'));
  }
}

/* ---------- Post detail ---------- */
async function renderPostDetail(id) {
  const scr = screenEl('post');
  scr.appendChild(subHeader('Post', '#/feed'));
  let item = cachedItem(id);
  if (!item) {
    const loading = el('div'); loading.appendChild(skeletonPosts(1));
    scr.appendChild(loading);
    setScreen(scr, 'feed');
    try {
      const data = await api('/api/posts/' + encodeURIComponent(id));
      item = normItem(data.post || data.item || data);
    } catch (err) {
      if (state.route !== 'post') return;
      loading.remove();
      scr.appendChild(errorState(err.message || 'This post could not load.', () => renderPostDetail(id)));
      return;
    }
    if (state.route !== 'post') return;
    loading.remove();
  }
  scr.appendChild(postCard(item, { detail: true, onDeleted: () => go('#/feed') }));
  scr.appendChild(el('div', 'sect comments-sect', 'Comments'));
  scr.appendChild(commentsBlock(item));
  setScreen(scr, 'feed');
  markViewed(item);
}

/* ---------- Create (post + Short) ---------- */
function renderCreate() {
  const scr = screenEl('create');
  const hd = el('div', 'subhd');
  const close = btn('ic', null, () => back('#/feed'), 'Close'); close.appendChild(iconEl('x'));
  hd.append(close, el('h2', null, 'Create'));
  scr.appendChild(hd);

  const choices = el('div', 'choices');
  const postChoice = btn('choice', null, () => setMode('post'));
  postChoice.append(iconEl('comment'), el('b', null, 'Write a post'),
    el('span', null, 'Text, photos and your take for the feed.'));
  const shortChoice = btn('choice', null, () => setMode('short'));
  shortChoice.append(iconEl('video'), el('b', null, 'Upload a Short'),
    el('span', null, 'Vertical video, up to 60 seconds.'));
  choices.append(postChoice, shortChoice);
  scr.appendChild(choices);
  const body = el('div');
  scr.appendChild(body);
  setScreen(scr, 'create');

  let imageFile = null, videoFile = null, videoMeta = null, previewUrl = '';
  let posterBlob = null, posterPromise = null;
  function clearPreview() { if (previewUrl) { URL.revokeObjectURL(previewUrl); previewUrl = ''; } }

  function setMode(mode) {
    state.createMode = mode;
    postChoice.classList.toggle('on', mode === 'post');
    shortChoice.classList.toggle('on', mode === 'short');
    body.innerHTML = '';
    if (mode === 'post') buildPost(); else buildShort();
  }

  function buildPost() {
    const aud = el('div', 'audrow');
    const pill = el('span', 'audpill'); pill.append(iconEl('globe'), el('span', null, 'Everyone can reply'));
    const counter = el('span', 'charcount', '0 / 280');
    aud.append(pill, counter);
    const composer = el('div', 'composer');
    composer.appendChild(avatar(state.me, 'av', 44));
    const ta = document.createElement('textarea');
    ta.maxLength = 280; ta.placeholder = "What's popping?";
    ta.setAttribute('aria-label', 'Post text');
    ta.addEventListener('input', () => {
      counter.textContent = ta.value.length + ' / 280';
      counter.classList.toggle('over', ta.value.length >= 260);
      postBtn.disabled = !ta.value.trim() && !imageFile;
    });
    composer.appendChild(ta);
    const previewBox = el('div');
    const fileInput = document.createElement('input');
    fileInput.type = 'file'; fileInput.accept = 'image/*'; fileInput.className = 'sr-only';
    fileInput.addEventListener('change', () => {
      const f = fileInput.files && fileInput.files[0];
      if (!f) return;
      if (f.size > 20 * 1024 * 1024) { toast('This photo is over 20 MB.', true); return; }
      imageFile = f; clearPreview(); previewUrl = URL.createObjectURL(f);
      previewBox.innerHTML = '';
      const pv = el('div', 'preview');
      const img = el('img'); img.src = previewUrl; img.alt = 'Selected photo';
      const rm = btn('rm', null, () => { imageFile = null; clearPreview(); previewBox.innerHTML = ''; postBtn.disabled = !ta.value.trim(); }, 'Remove photo');
      rm.appendChild(iconEl('x'));
      pv.append(img, rm);
      previewBox.appendChild(pv);
      postBtn.disabled = false;
    });
    const bar = el('div', 'cbar');
    const imgBtn = btn(null, null, () => fileInput.click(), 'Add photo'); imgBtn.appendChild(iconEl('image'));
    const popBtn = btn(null, null, () => $('#popFile').click(), 'Add a Pop'); popBtn.appendChild(iconEl('camera'));
    const sp = el('span', 'sp');
    const postBtn = btn('btn-grad', 'Post', submit);
    postBtn.disabled = true;
    bar.append(imgBtn, popBtn, sp, postBtn);
    body.append(aud, composer, previewBox, fileInput, bar);
    setTimeout(() => ta.focus(), 60);
    /* Re-encode JPEG/WebP photos through canvas before upload: this strips
       EXIF data (including GPS location) that the raw camera file carries.
       GIFs pass through untouched so animation survives. */
    function cleanPostImage(file) {
      if (!file || !/^image\/(jpeg|webp)$/.test(file.type || '')) return Promise.resolve(file);
      return new Promise(resolve => {
        const url = URL.createObjectURL(file);
        const img = new Image();
        img.onload = () => {
          try {
            const scale = Math.min(1, 2048 / Math.max(img.naturalWidth, img.naturalHeight));
            const canvas = document.createElement('canvas');
            canvas.width = Math.max(1, Math.round(img.naturalWidth * scale));
            canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));
            canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
            canvas.toBlob(blob => {
              URL.revokeObjectURL(url);
              resolve(blob && blob.size ? new File([blob], 'photo.jpg', { type: 'image/jpeg' }) : file);
            }, 'image/jpeg', 0.9);
          } catch (e) { URL.revokeObjectURL(url); resolve(file); }
        };
        img.onerror = () => { URL.revokeObjectURL(url); resolve(file); };
        img.src = url;
      });
    }
    async function submit() {
      const text = ta.value.trim();
      if (!text && !imageFile) return;
      postBtn.disabled = true; postBtn.textContent = 'Posting…';
      const form = new FormData();
      form.append('text', text);
      if (imageFile) form.append('image', await cleanPostImage(imageFile));
      try {
        await api('/api/posts', { method: 'POST', form });
        toast('Post published'); haptic('success');
        clearPreview();
        state.feedTab = 'foryou';
        go('#/feed');
      } catch (err) {
        toast(err.message, true); haptic('error');
        postBtn.disabled = false; postBtn.textContent = 'Post';
      }
    }
  }

  function buildShort() {
    const captionWrap = el('div', 'composer');
    captionWrap.appendChild(avatar(state.me, 'av', 44));
    const ta = document.createElement('textarea');
    ta.maxLength = 280; ta.placeholder = 'Add a caption for your Short…';
    ta.setAttribute('aria-label', 'Short caption');
    ta.style.minHeight = '56px';
    captionWrap.appendChild(ta);
    const counterRow = el('div', 'audrow');
    const counter = el('span', 'charcount', '0 / 280');
    ta.addEventListener('input', () => { counter.textContent = ta.value.length + ' / 280'; counter.classList.toggle('over', ta.value.length >= 260); });
    counterRow.appendChild(counter);
    const previewBox = el('div');
    const fileInput = document.createElement('input');
    fileInput.type = 'file'; fileInput.accept = 'video/*'; fileInput.className = 'sr-only';
    const uploadBox = btn('uploadbox', null, () => fileInput.click(), 'Choose a video');
    uploadBox.append(iconEl('video'), el('b', null, 'Drop your Short here'),
      el('span', null, 'MP4 or MOV · 60 sec max · 20 MB max · vertical 9:16 works best'));
    function capturePoster(source, dur) {
      return new Promise(resolve => {
        let done = false;
        const finish = blob => {
          if (done) return;
          done = true;
          clearTimeout(timer);
          resolve(blob || null);
        };
        const timer = setTimeout(() => finish(null), 4000);
        source.addEventListener('seeked', () => {
          try {
            const scale = Math.min(1, 540 / (source.videoWidth || 540), 960 / (source.videoHeight || 960));
            const canvas = document.createElement('canvas');
            canvas.width = Math.max(1, Math.round((source.videoWidth || 540) * scale));
            canvas.height = Math.max(1, Math.round((source.videoHeight || 960) * scale));
            canvas.getContext('2d').drawImage(source, 0, 0, canvas.width, canvas.height);
            canvas.toBlob(blob => finish(blob), 'image/jpeg', 0.82);
          } catch (e) { finish(null); }
        }, { once: true });
        try {
          source.currentTime = Math.min(0.5, Math.max(0.05, dur / 10));
        } catch (e) { finish(null); }
      });
    }
    fileInput.addEventListener('change', () => {
      const f = fileInput.files && fileInput.files[0];
      if (!f) return;
      if (f.size > 20 * 1024 * 1024) {
        toast('This video is over 20 MB (' + (f.size / 1048576).toFixed(1) + ' MB). Choose a smaller video.', true);
        fileInput.value = ''; return;
      }
      clearPreview(); previewUrl = URL.createObjectURL(f);
      posterBlob = null; posterPromise = null;
      const probe = document.createElement('video');
      probe.preload = 'metadata'; probe.muted = true; probe.playsInline = true; probe.src = previewUrl;
      probe.addEventListener('loadedmetadata', () => {
        const dur = probe.duration || 0;
        if (dur > 60.5) {
          toast('This Short is longer than 60 seconds (' + Math.round(dur) + ' sec). Trim it and try again.', true);
          videoFile = null; videoMeta = null; clearPreview();
          previewBox.innerHTML = ''; uploadBox.style.display = '';
          submitBtn.disabled = true; fileInput.value = '';
          return;
        }
        videoFile = f;
        videoMeta = { durationSeconds: Math.round(dur * 10) / 10, width: probe.videoWidth || 0, height: probe.videoHeight || 0 };
        posterPromise = capturePoster(probe, dur).then(blob => {
          if (videoFile === f) posterBlob = blob;
          return blob;
        });
        previewBox.innerHTML = '';
        const pv = el('div', 'preview');
        const v = document.createElement('video');
        v.src = previewUrl; v.controls = true; v.playsInline = true; v.loop = true; v.muted = true;
        const rm = btn('rm', null, () => {
          videoFile = null; videoMeta = null; posterBlob = null; posterPromise = null; clearPreview();
          previewBox.innerHTML = ''; uploadBox.style.display = '';
          submitBtn.disabled = true; fileInput.value = '';
        }, 'Remove video');
        rm.appendChild(iconEl('x'));
        const meta = el('span', 'meta',
          Math.round(dur) + ' sec · ' + (f.size / 1048576).toFixed(1) + ' MB' +
          (videoMeta.width ? ' · ' + videoMeta.width + '×' + videoMeta.height : ''));
        pv.append(v, rm, meta);
        previewBox.appendChild(pv);
        uploadBox.style.display = 'none';
        submitBtn.disabled = false;
      });
      probe.addEventListener('error', () => toast('This video file could not be read. Try another file.', true));
    });
    const bar = el('div', 'cbar');
    const sp = el('span', 'sp');
    const submitBtn = btn('btn-grad', 'Upload Short', submit);
    submitBtn.disabled = true;
    bar.append(sp, submitBtn);
    body.append(captionWrap, counterRow, previewBox, uploadBox, fileInput, bar);
    async function submit() {
      if (!videoFile || !videoMeta) return;
      submitBtn.disabled = true; submitBtn.textContent = 'Uploading…';
      const form = new FormData();
      form.append('video', videoFile);
      form.append('caption', ta.value.trim());
      form.append('durationSeconds', String(videoMeta.durationSeconds));
      form.append('width', String(videoMeta.width));
      form.append('height', String(videoMeta.height));
      const poster = posterBlob || (posterPromise ? await posterPromise.catch(() => null) : null);
      if (poster) form.append('poster', poster, 'poster.jpg');
      try {
        await api('/api/shorts', { method: 'POST', form });
        toast('Short published'); haptic('success');
        clearPreview();
        state.pendingVideos = null;
        go('#/videos');
      } catch (err) {
        toast(err.message, true); haptic('error');
        submitBtn.disabled = false; submitBtn.textContent = 'Upload Short';
      }
    }
  }
  setMode(state.createMode === 'short' ? 'short' : 'post');
}

/* ---------- Explore ---------- */
function userRow(user, subText) {
  const row = el('div', 'row');
  const main = btn(null, null, () => go('#/user/' + encodeURIComponent(user.username || user.id)), 'Open profile');
  main.style.display = 'flex'; main.style.alignItems = 'center'; main.style.gap = '12px';
  main.style.flex = '1'; main.style.minWidth = '0'; main.style.textAlign = 'left'; main.style.padding = '0'; main.style.color = 'var(--text)';
  main.appendChild(avatar(user, 'av', 48));
  const who = el('div', 'who');
  const n = el('div', 'n');
  n.appendChild(el('span', null, user.displayName));
  if (user.verified) n.appendChild(iconEl('verified'));
  who.append(n, el('div', 'u', subText || ('@' + (user.username || ''))));
  main.appendChild(who);
  row.append(main, followButton(user, true));
  return row;
}
function renderExplore(initialQ) {
  const scr = screenEl('search');
  const hd = el('div', 'subhd');
  hd.appendChild(el('h2', null, 'Explore'));
  scr.appendChild(hd);
  const searchBox = el('div', 'searchbox');
  searchBox.appendChild(iconEl('search'));
  const input = document.createElement('input');
  input.type = 'search'; input.placeholder = 'Search people, Pops and Shorts';
  input.setAttribute('aria-label', 'Search');
  input.value = initialQ || '';
  searchBox.appendChild(input);
  const clearBtn = btn('search-clear', null, () => {
    input.value = ''; clearBtn.style.display = 'none'; lastQ = null; search(''); input.focus();
  }, 'Clear search');
  clearBtn.appendChild(iconEl('x'));
  clearBtn.style.display = input.value ? '' : 'none';
  searchBox.appendChild(clearBtn);
  scr.appendChild(searchBox);
  const chips = el('div', 'chips');
  scr.appendChild(chips);
  const results = el('div');
  results.appendChild(skeletonRows(4));
  scr.appendChild(results);
  setScreen(scr, 'explore');

  let debounce = null, lastQ = null;
  async function search(q) {
    if (q === lastQ) return;
    lastQ = q;
    results.innerHTML = ''; results.appendChild(skeletonRows(4));
    try {
      const data = await api('/api/explore?q=' + encodeURIComponent(q));
      if (state.route !== 'explore') return;
      paint(data || {}, q);
    } catch (err) {
      if (state.route !== 'explore') return;
      results.innerHTML = '';
      results.appendChild(errorState(err.message, () => { lastQ = null; search(q); }));
    }
  }
  function paint(data, q) {
    results.innerHTML = '';
    const users = (data.users || []).map(normUser);
    const posts = (data.posts || []).map(normItem).filter(Boolean);
    const shorts = (data.shorts || []).map(normItem).filter(Boolean);
    const tags = (data.tags || []).map(t => typeof t === 'string'
      ? { tag: t, count: null }
      : { tag: t.tag || t.name || '', count: t.count != null ? t.count : (t.posts != null ? t.posts : null) })
      .filter(t => t.tag);
    if (!q) {
      chips.innerHTML = '';
      const all = btn('chip on', 'Trending', () => { input.value = ''; lastQ = null; search(''); });
      chips.appendChild(all);
      tags.slice(0, 8).forEach(t => {
        chips.appendChild(btn('chip', t.tag.startsWith('#') ? t.tag : '#' + t.tag, () => {
          input.value = t.tag; lastQ = null; search(t.tag);
        }));
      });
      tags.forEach(t => {
        const row = btn('trend', null, () => { input.value = t.tag; lastQ = null; search(t.tag); });
        row.appendChild(el('div', 'k', 'Trending'));
        row.appendChild(el('div', 'v', t.tag.startsWith('#') ? t.tag : '#' + t.tag));
        if (t.count != null) row.appendChild(el('div', 'c', fmt(t.count) + ' mentions'));
        results.appendChild(row);
      });
    }
    if (users.length) {
      results.appendChild(el('div', 'sect', 'People'));
      users.forEach(u => results.appendChild(userRow(u)));
    }
    if (shorts.length) {
      results.appendChild(el('div', 'sect', 'Shorts'));
      const mosaic = el('div', 'mosaic');
      shorts.forEach((item, i) => {
        const g = btn('g' + (i === 0 && shorts.length > 4 ? ' big' : ''), null, () => {
          state.pendingVideos = { items: shorts, startId: item.id };
          go('#/videos');
        }, 'Open Short');
        if (item.mediaUrl) appendVideoThumb(g, item.mediaUrl, item.posterUrl);
        const vw = el('span', 'vw'); vw.append(iconEl('play'), el('span', null, fmt(item.counts.views)));
        g.appendChild(vw);
        const badge = durationBadge(item);
        if (badge) g.appendChild(badge);
        mosaic.appendChild(g);
      });
      results.appendChild(mosaic);
    }
    if (posts.length) {
      results.appendChild(el('div', 'sect', 'Posts'));
      posts.forEach(item => results.appendChild(postCard(item)));
    }
    if (!users.length && !posts.length && !shorts.length && !tags.length) {
      results.appendChild(emptyState('search',
        q ? 'No results' : 'Explore is quiet',
        q ? '"' + q + '" — no results. Try another search.'
          : 'Trending posts and Shorts will appear here as people start posting.',
        q ? 'Clear search' : 'Write a post',
        q ? () => { input.value = ''; lastQ = null; search(''); }
          : () => { state.createMode = 'post'; go('#/create'); }));
    }
  }
  input.addEventListener('input', () => {
    clearBtn.style.display = input.value ? '' : 'none';
    clearTimeout(debounce);
    debounce = setTimeout(() => search(input.value.trim()), 350);
  });
  search((initialQ || '').trim());
}

/* ---------- Notifications ---------- */
async function renderNotifications() {
  const scr = screenEl('notifications');
  scr.appendChild(subHeader('Notifications', '#/feed'));
  const list = el('div');
  list.appendChild(skeletonRows(5));
  scr.appendChild(list);
  setScreen(scr, 'feed');
  let cursor = null, items = [], loadBtn = null;
  function paint() {
    list.innerHTML = '';
    if (!items.length) {
      list.appendChild(emptyState('bell', 'No notifications yet',
        'Likes, follows and comments will show up here.',
        'Explore TelePop', () => go('#/explore')));
      return;
    }
    items.forEach(n => list.appendChild(notifRow(n)));
    if (cursor) {
      loadBtn = btn('btn-ghost loadmore', 'Load more', () => load(false));
      list.appendChild(loadBtn);
    }
  }
  async function load(first) {
    if (!first && loadBtn) { loadBtn.disabled = true; loadBtn.textContent = 'Loading…'; }
    try {
      const data = await api('/api/notifications?limit=50' +
        (cursor ? '&cursor=' + encodeURIComponent(cursor) : ''));
      if (state.route !== 'notifications') return;
      const page = listOf(data);
      items = items.concat(page);
      cursor = (data && data.nextCursor) || null;
      paint();
      /* Mark only the notifications actually shown as read, so older
         pages keep their unread dot until the user loads them. */
      const unreadIds = page.filter(n => !(n.isRead ?? n.read)).map(n => n.id);
      if (unreadIds.length) {
        api('/api/notifications/read', { method: 'POST', body: { ids: unreadIds } })
          .then(() => refreshBadges()).catch(() => {});
      } else if (first) state.unreadNotifs = 0;
    } catch (err) {
      if (state.route !== 'notifications') return;
      if (first) {
        list.innerHTML = '';
        list.appendChild(errorState(err.message, renderNotifications));
      } else {
        toast(err.message, true);
        if (loadBtn) { loadBtn.disabled = false; loadBtn.textContent = 'Load more'; }
      }
    }
  }
  load(true);
}
function notifRow(n) {
  const actor = normUser(n.actor || n.user || n.from);
  const targetType = n.targetType || (n.shortId ? 'short' : n.postId ? 'post' : '');
  const targetId = n.targetId || n.shortId || n.postId || (n.post && n.post.id) || (n.short && n.short.id) || '';
  const thing = targetType === 'short' ? 'Short' : 'post';
  const verbs = {
    like: 'liked your ' + thing + '.', comment: 'commented on your ' + thing + '.',
    follow: 'started following you.', repost: 'reposted your ' + thing + '.',
    reply: 'replied to your comment.', mention: 'mentioned you.'
  };
  const row = btn('notif' + ((n.isRead ?? n.read) ? '' : ' unread'), null, () => {
    if (targetType === 'post' && targetId) go('#/post/' + encodeURIComponent(targetId));
    else if (targetType === 'short' && targetId) {
      api('/api/shorts/' + encodeURIComponent(targetId))
        .then(data => {
          const item = normItem(data.short || data.item || data);
          state.pendingVideos = { items: [item], startId: item.id };
          go('#/videos');
        })
        .catch(err => toast(err.message, true));
    }
    else if (actor.id || actor.username) go('#/user/' + encodeURIComponent(actor.username || actor.id));
  });
  row.appendChild(avatar(actor, 'av', 46));
  const tx = el('div', 'tx');
  const line = el('span');
  line.appendChild(el('b', null, actor.displayName));
  line.appendChild(document.createTextNode(' ' + (n.text || verbs[n.type] || 'interacted with you.')));
  tx.appendChild(line);
  if (n.createdAt) tx.appendChild(el('div', 't', timeAgo(n.createdAt)));
  row.appendChild(tx);
  const thumbUrl = mediaUrl(n.thumbUrl || n.mediaUrl || (n.post && n.post.mediaUrl) || (n.short && n.short.mediaUrl) || '');
  if (thumbUrl && !/\.(mp4|mov|webm)(\?|$)/i.test(thumbUrl)) {
    const img = el('img', 'thumb'); img.src = thumbUrl; img.alt = '';
    img.addEventListener('error', () => img.remove());
    row.appendChild(img);
  }
  return row;
}

/* ---------- Profile (own + other) ---------- */
async function renderProfile(idOrUsername) {
  const own = !idOrUsername;
  const scr = screenEl('profile');
  const profSkel = el('div');
  const bannerSkel = el('div', 'shine banner-skel');
  profSkel.append(bannerSkel, skeletonRows(2));
  scr.appendChild(profSkel);
  setScreen(scr, own ? 'profile' : '');
  let data;
  try {
    data = own ? await api('/api/me')
      : await api('/api/users/' + encodeURIComponent(idOrUsername));
  } catch (err) {
    if (!state.route.startsWith('profile') && state.route !== 'user') return;
    scr.innerHTML = '';
    scr.appendChild(subHeader('Profile', '#/feed'));
    scr.appendChild(errorState(err.message, () => renderProfile(idOrUsername)));
    return;
  }
  const rawUser = (data && (data.user || data)) || {};
  const user = normUser(rawUser);
  if (own) { state.me = user; }
  const mine = isMe(user);
  const posts = listOf(data, ['posts']).map(normItem).filter(Boolean);
  const shorts = listOf(data, ['shorts']).map(normItem).filter(Boolean);
  let postsCursor = (data && data.postsNextCursor) || null;
  let shortsCursor = (data && data.shortsNextCursor) || null;
  const pops = listOf(data, ['pops']);
  scr.innerHTML = '';

  if (!mine) scr.appendChild(subHeader(user.username ? '@' + user.username : 'Profile', '#/feed'));
  const bannerUrl = mediaUrl(user.bannerUrl);
  const bannerWrap = (mine || bannerUrl)
    ? btn('bannerwrap banner-tap', null,
        mine ? () => go('#/edit') : () => openImageViewer(user.bannerUrl, 'Profile banner'),
        mine ? 'Edit profile banner' : 'View profile banner')
    : el('div', 'bannerwrap');
  if (bannerUrl) {
    const bi = el('img', 'banner'); bi.src = bannerUrl; bi.alt = '';
    bi.addEventListener('error', () => bi.remove());
    bannerWrap.appendChild(bi);
  }
  if (mine) {
    const chip = el('span', 'banner-cam');
    chip.append(iconEl('camera'), el('span', null, bannerUrl ? 'Change banner' : 'Add banner'));
    bannerWrap.appendChild(chip);
  }
  scr.appendChild(bannerWrap);
  const pwrap = el('div', 'pwrap');
  const prow = el('div', 'prow');
  const pavaBtn = btn('pava-btn', null,
    mine ? () => go('#/edit') : () => openImageViewer(user.photoUrl, 'Profile photo'),
    mine ? 'Edit profile photo' : 'View profile photo');
  pavaBtn.appendChild(avatar(user, 'pava', 92));
  if (mine) {
    const cam = el('span', 'pava-cam');
    cam.appendChild(iconEl('camera'));
    pavaBtn.appendChild(cam);
  }
  prow.appendChild(pavaBtn);
  const pbtns = el('div', 'pbtns');
  if (mine) {
    pbtns.appendChild(btn('btn-ghost', 'Settings', () => go('#/settings')));
    pbtns.appendChild(btn('btn-grad', 'Edit profile', () => go('#/edit')));
  } else if (user.isBlocked) {
    /* Blocked profile: no Follow/Message, Unblock is the way back. */
    pbtns.appendChild(btn('btn-grad', 'Unblock', () =>
      confirmUnblock(user, () => renderProfile(idOrUsername))));
    const menu = btn('btn-ghost', null, () => menuSheet(null, [
      { icon: 'flag', label: 'Report', fn: () => reportSheet('user', user.id) }
    ]), 'More options');
    menu.appendChild(iconEl('dots'));
    menu.style.padding = '9px 12px';
    pbtns.appendChild(menu);
  } else {
    if (user.telegramUsername) {
      pbtns.appendChild(btn('btn-ghost', 'Message', () => openTelegramChat(user.telegramUsername)));
    }
    const fb = followButton(user, false);
    fb.className = user.isFollowing ? 'btn-ghost' : 'btn-grad';
    fb.addEventListener('click', () => setTimeout(() => {
      fb.className = user.isFollowing ? 'btn-ghost' : 'btn-grad';
    }, 350));
    pbtns.appendChild(fb);
    const menu = btn('btn-ghost', null, () => menuSheet(null, [
      { icon: 'flag', label: 'Report', fn: () => reportSheet('user', user.id) },
      { icon: 'block', label: 'Block', danger: true, fn: () =>
        confirmSheet('Block this user?',
          'Their posts will no longer be visible to you.',
          'Block', async () => {
            try {
              const d = await api('/api/users/' + encodeURIComponent(user.id) + '/block', { method: 'POST', body: {} });
              user.isBlocked = d && typeof d.blocked === 'boolean' ? d.blocked : true;
              toast('Blocked');
              renderProfile(idOrUsername);
            } catch (err) { toast(err.message, true); }
          }) }
    ]), 'More options');
    menu.appendChild(iconEl('dots'));
    menu.style.padding = '9px 12px';
    pbtns.appendChild(menu);
  }
  prow.appendChild(pbtns);
  pwrap.appendChild(prow);
  const pname = el('div', 'pname');
  pname.appendChild(el('span', null, user.displayName));
  if (user.verified) pname.appendChild(iconEl('verified'));
  pwrap.appendChild(pname);
  if (user.username) pwrap.appendChild(el('div', 'puser', '@' + user.username));
  if (user.bio) {
    const bio = el('p', 'pbio'); bio.appendChild(richText(user.bio)); pwrap.appendChild(bio);
  }
  const stats = el('div', 'pstats');
  const statBtn = (count, label, hash) => {
    const b = btn(null, null, hash ? () => go(hash) : null, fmt(count) + ' ' + label);
    b.append(el('b', null, fmt(count)), document.createTextNode(' ' + label));
    return b;
  };
  const uid = encodeURIComponent(user.id || user.username);
  stats.append(
    statBtn(user.counts.following, 'Following', '#/people/' + uid + '/following'),
    statBtn(user.counts.followers, 'Followers', '#/people/' + uid + '/followers'),
    statBtn(user.counts.likes, 'Likes', null)
  );
  pwrap.appendChild(stats);
  scr.appendChild(pwrap);

  if (!mine && user.isBlocked) {
    scr.appendChild(emptyState('block', 'You blocked this user',
      'Their posts, Shorts and Pops are hidden from you. Unblock them to see everything again.',
      'Unblock', () => confirmUnblock(user, () => renderProfile(idOrUsername))));
    const oldNavB = scr.querySelector('.nav');
    if (oldNavB) oldNavB.remove();
    scr.appendChild(bottomNav(''));
    return;
  }
  const ptabs = el('nav', 'ptabs');
  const gridBox = el('div');
  let activeTab = 'posts';
  const profileTabs = [['posts', 'Posts'], ['shorts', 'Shorts'], ['pops', 'Pops']];
  if (mine) profileTabs.push(['saved', 'Saved']);
  profileTabs.forEach(([key, label]) => {
    const b = btn(key === activeTab ? 'on' : '', label, () => {
      if (key === 'saved') { go('#/saved'); return; }
      activeTab = key;
      ptabs.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
      paintGrid();
    });
    ptabs.appendChild(b);
  });
  scr.append(ptabs, gridBox);
  function loadMoreBtn(type) {
    const b = btn('btn-ghost loadmore', type === 'post' ? 'Load more posts' : 'Load more Shorts', async () => {
      b.disabled = true; b.textContent = 'Loading…';
      try {
        const cur = type === 'post' ? postsCursor : shortsCursor;
        const d = await api('/api/users/' + encodeURIComponent(user.id) +
          '/content?type=' + type + '&limit=30&cursor=' + encodeURIComponent(cur));
        const more = listOf(d).map(normItem).filter(Boolean);
        if (type === 'post') { posts.push(...more); postsCursor = (d && d.nextCursor) || null; }
        else { shorts.push(...more); shortsCursor = (d && d.nextCursor) || null; }
        paintGrid();
      } catch (err) {
        toast(err.message, true);
        b.disabled = false;
        b.textContent = type === 'post' ? 'Load more posts' : 'Load more Shorts';
      }
    });
    return b;
  }
  function paintGrid() {
    gridBox.innerHTML = '';
    if (activeTab === 'posts') {
      if (!posts.length) {
        gridBox.appendChild(emptyState('comment', 'No posts yet',
          mine ? 'Write your first post — it will appear at the top of the feed.' : 'This user has not posted anything yet.',
          mine ? 'Write a post' : null, mine ? () => { state.createMode = 'post'; go('#/create'); } : null));
        return;
      }
      posts.forEach(item => gridBox.appendChild(postCard(item, {
        hideFollow: true,
        onDeleted: () => renderProfile(idOrUsername)
      })));
      if (postsCursor) gridBox.appendChild(loadMoreBtn('post'));
    } else if (activeTab === 'shorts') {
      if (!shorts.length) {
        gridBox.appendChild(emptyState('video', 'No Shorts yet',
          mine ? 'Upload a vertical video up to 60 seconds.' : 'This user has not uploaded any Shorts yet.',
          mine ? 'Upload a Short' : null, mine ? () => { state.createMode = 'short'; go('#/create'); } : null));
        return;
      }
      const grid = el('div', 'grid');
      shorts.forEach(item => {
        const g = btn('g', null, () => {
          state.pendingVideos = { items: shorts, startId: item.id };
          go('#/videos');
        }, 'Open Short');
        if (item.mediaUrl) appendVideoThumb(g, item.mediaUrl, item.posterUrl);
        const vw = el('span', 'vw'); vw.append(iconEl('play'), el('span', null, fmt(item.counts.views)));
        g.appendChild(vw);
        const badge = durationBadge(item);
        if (badge) g.appendChild(badge);
        grid.appendChild(g);
      });
      gridBox.appendChild(grid);
      if (shortsCursor) gridBox.appendChild(loadMoreBtn('short'));
    } else {
      if (!pops.length) {
        gridBox.appendChild(emptyState('camera', 'No Pops yet',
          mine ? 'Post your first Pop from My Pop at the top of the feed.' : 'This user has no Pops yet.'));
        return;
      }
      const grid = el('div', 'grid');
      pops.forEach((p, i) => {
        const g = btn('g', null, () => {
          state.pops = pops.map(x => Object.assign(normPop(x, user), { viewed: true }));
          openPopViewer(i);
        }, 'View Pop');
        const url = mediaUrl(p.mediaUrl || '');
        if (url && (p.mediaType === 'video' || /\.(mp4|mov|webm)(\?|$)/i.test(url))) {
          appendVideoThumb(g, p.mediaUrl, p.posterUrl);
        } else if (url) {
          const img = el('img'); img.src = url; img.alt = ''; img.loading = 'lazy';
          g.appendChild(img);
        }
        grid.appendChild(g);
      });
      gridBox.appendChild(grid);
    }
  }
  paintGrid();
  /* re-render nav so your own avatar stays fresh */
  const oldNav = scr.querySelector('.nav');
  if (oldNav) oldNav.remove();
  scr.appendChild(bottomNav(mine && own ? 'profile' : ''));
}
async function renderPeople(userId, kind) {
  const scr = screenEl('followers');
  scr.appendChild(subHeader(kind === 'following' ? 'Following' : 'Followers', '#/profile'));
  const tabs = el('nav', 'tabs');
  [['followers', 'Followers'], ['following', 'Following']].forEach(([key, label]) => {
    tabs.appendChild(btn(kind === key ? 'on' : '', label,
      () => go('#/people/' + encodeURIComponent(userId) + '/' + key)));
  });
  scr.appendChild(tabs);
  const searchBox = el('div', 'searchbox');
  searchBox.style.marginTop = '14px';
  searchBox.appendChild(iconEl('search'));
  const input = document.createElement('input');
  input.type = 'search';
  input.placeholder = kind === 'following' ? 'Search following' : 'Search followers';
  input.setAttribute('aria-label', input.placeholder);
  searchBox.appendChild(input);
  scr.appendChild(searchBox);
  const list = el('div');
  list.appendChild(skeletonRows(5));
  scr.appendChild(list);
  setScreen(scr, 'profile');
  let people = [], cursor = null, loadBtn = null;
  function paint() {
    const q = input.value.trim().toLowerCase();
    list.innerHTML = '';
    const shown = people.filter(u => !q || (u.displayName + ' ' + u.username).toLowerCase().includes(q));
    if (!shown.length) {
      list.appendChild(emptyState('user',
        q ? 'No one found' : (kind === 'following' ? 'Not following anyone yet' : 'No followers yet'),
        q ? 'Try another name.' : 'Find people in Explore and follow them.',
        q ? null : 'Explore', q ? null : () => go('#/explore')));
      return;
    }
    shown.forEach(u => list.appendChild(userRow(u)));
    if (cursor && !q) {
      loadBtn = btn('btn-ghost loadmore', 'Load more', () => load(false));
      list.appendChild(loadBtn);
    } else if (cursor && q) {
      list.appendChild(el('p', 'list-note', 'Search covers the people loaded so far. Clear the search to load more.'));
    }
  }
  input.addEventListener('input', paint);
  async function load(first) {
    if (!first && loadBtn) { loadBtn.disabled = true; loadBtn.textContent = 'Loading…'; }
    try {
      const data = await api('/api/users/' + encodeURIComponent(userId) + '/' + kind +
        '?limit=50' + (cursor ? '&cursor=' + encodeURIComponent(cursor) : ''));
      if (state.route !== 'people') return;
      people = people.concat(listOf(data, ['items', 'users']).map(x => normUser(x.user || x)));
      cursor = (data && data.nextCursor) || null;
      paint();
    } catch (err) {
      if (state.route !== 'people') return;
      if (first) {
        list.innerHTML = '';
        list.appendChild(errorState(err.message, () => renderPeople(userId, kind)));
      } else {
        toast(err.message, true);
        if (loadBtn) { loadBtn.disabled = false; loadBtn.textContent = 'Load more'; }
      }
    }
  }
  load(true);
}
/* ---------- image cropper (photo circle / banner 3:1) ---------- */
function openCropper(file, opts) {
  return new Promise(resolve => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const wrap = el('div', 'cropwrap');
      wrap.setAttribute('role', 'dialog');
      wrap.setAttribute('aria-label', opts.title);
      const head = el('div', 'crophead');
      const cancelBtn = btn('btn-ghost', 'Cancel', () => finish(null));
      const title = el('h2', null, opts.title);
      const applyBtn = btn('btn-grad', 'Apply', apply);
      head.append(cancelBtn, title, applyBtn);
      const stage = el('div', 'cropstage');
      const frame = el('div', 'crop-frame ' + (opts.shape === 'circle' ? 'circle' : 'rect'));
      frame.style.aspectRatio = opts.aspect + ' / 1';
      const pic = el('img', 'crop-img');
      pic.src = url; pic.alt = ''; pic.draggable = false;
      stage.append(pic, frame);
      const hint = el('div', 'crophint', 'Drag to position. Pinch or use the slider to zoom.');
      const zoomRow = el('div', 'cropzoom');
      const zoomLabel = el('label', null, 'Zoom');
      const slider = document.createElement('input');
      slider.type = 'range'; slider.min = '100'; slider.max = '400'; slider.value = '100';
      slider.setAttribute('aria-label', 'Zoom');
      zoomRow.append(zoomLabel, slider);
      wrap.append(head, stage, hint, zoomRow);
      document.body.appendChild(wrap);

      let frameW = 0, frameH = 0, baseScale = 1, zoom = 1, ox = 0, oy = 0;
      function layout() {
        const sw = stage.clientWidth, sh = stage.clientHeight;
        frameW = Math.min(sw - 32, (sh - 32) * opts.aspect);
        if (opts.shape === 'circle') frameW = Math.min(frameW, sh - 32, 320);
        frameH = frameW / opts.aspect;
        frame.style.width = frameW + 'px';
        frame.style.height = frameH + 'px';
        baseScale = Math.max(frameW / img.naturalWidth, frameH / img.naturalHeight);
        if (!layout.done) {
          layout.done = true;
          ox = (frameW - img.naturalWidth * baseScale) / 2;
          oy = (frameH - img.naturalHeight * baseScale) / 2;
        }
        clamp();
        paint();
      }
      function clamp() {
        const scale = baseScale * zoom;
        const w = img.naturalWidth * scale, h = img.naturalHeight * scale;
        ox = Math.min(0, Math.max(frameW - w, ox));
        oy = Math.min(0, Math.max(frameH - h, oy));
      }
      function paint() {
        const scale = baseScale * zoom;
        const fx = (stage.clientWidth - frameW) / 2;
        const fy = (stage.clientHeight - frameH) / 2;
        pic.style.width = (img.naturalWidth * scale) + 'px';
        pic.style.height = (img.naturalHeight * scale) + 'px';
        pic.style.transform = 'translate(' + (fx + ox) + 'px,' + (fy + oy) + 'px)';
      }
      function setZoom(next, cx, cy) {
        const prev = zoom;
        zoom = Math.min(4, Math.max(1, next));
        if (cx != null) {
          const fx = (stage.clientWidth - frameW) / 2;
          const fy = (stage.clientHeight - frameH) / 2;
          const px = cx - fx, py = cy - fy;
          ox = px - (px - ox) * (zoom / prev);
          oy = py - (py - oy) * (zoom / prev);
        }
        slider.value = String(Math.round(zoom * 100));
        clamp(); paint();
      }
      slider.addEventListener('input', () => setZoom(Number(slider.value) / 100));

      const pointers = new Map();
      let pinchDist = 0;
      stage.addEventListener('pointerdown', e => {
        stage.setPointerCapture(e.pointerId);
        pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (pointers.size === 2) {
          const [a, b] = [...pointers.values()];
          pinchDist = Math.hypot(a.x - b.x, a.y - b.y);
        }
      });
      stage.addEventListener('pointermove', e => {
        if (!pointers.has(e.pointerId)) return;
        const prev = pointers.get(e.pointerId);
        pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (pointers.size === 1) {
          ox += e.clientX - prev.x;
          oy += e.clientY - prev.y;
          clamp(); paint();
        } else if (pointers.size === 2) {
          const [a, b] = [...pointers.values()];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          const rect = stage.getBoundingClientRect();
          if (pinchDist > 0) {
            setZoom(zoom * (dist / pinchDist),
              (a.x + b.x) / 2 - rect.left, (a.y + b.y) / 2 - rect.top);
          }
          pinchDist = dist;
        }
      });
      const endPointer = e => { pointers.delete(e.pointerId); pinchDist = 0; };
      stage.addEventListener('pointerup', endPointer);
      stage.addEventListener('pointercancel', endPointer);
      stage.addEventListener('wheel', e => {
        e.preventDefault();
        const rect = stage.getBoundingClientRect();
        setZoom(zoom * (e.deltaY < 0 ? 1.08 : 0.92), e.clientX - rect.left, e.clientY - rect.top);
      }, { passive: false });

      function finish(blob) {
        wrap.remove();
        URL.revokeObjectURL(url);
        resolve(blob);
      }
      function apply() {
        const scale = baseScale * zoom;
        const canvas = document.createElement('canvas');
        canvas.width = opts.outW;
        canvas.height = opts.outH;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img,
          -ox / scale, -oy / scale, frameW / scale, frameH / scale,
          0, 0, opts.outW, opts.outH);
        canvas.toBlob(blob => finish(blob), 'image/jpeg', 0.9);
      }
      requestAnimationFrame(layout);
      haptic('light');
    };
    img.onerror = () => { URL.revokeObjectURL(url); resolve(null); };
    img.src = url;
  });
}
function renderEditProfile() {
  const me = state.me || normUser(null);
  const scr = screenEl('edit');
  scr.appendChild(subHeader('Edit profile', '#/profile'));
  const form = el('div');
  form.style.padding = '8px 16px 20px';
  const mkField = (label, value, max, hint, multiline) => {
    const f = el('div', 'field');
    f.appendChild(el('label', null, label));
    const input = multiline ? document.createElement('textarea') : document.createElement('input');
    if (!multiline) input.type = 'text';
    if (multiline) input.rows = 3;
    input.value = value || '';
    input.maxLength = max;
    f.appendChild(input);
    if (hint) f.appendChild(el('div', 'hint', hint));
    form.appendChild(f);
    return input;
  };
  const photoField = el('div', 'field');
  photoField.appendChild(el('label', null, 'Profile photo'));
  const photoInput = document.createElement('input');
  photoInput.type = 'file';
  photoInput.accept = 'image/jpeg,image/png,image/webp,image/gif';
  photoInput.className = 'sr-only';
  photoInput.id = 'profile-photo-input';
  const photoBtn = el('label', 'photo-edit');
  photoBtn.htmlFor = 'profile-photo-input';
  photoBtn.setAttribute('aria-label', 'Change profile photo');
  const photoHint = el('div', 'hint', 'JPEG, PNG, WebP or GIF, up to 20 MB.');
  const removePhoto = btn('banner-remove', 'Remove photo');
  let photoObjectUrl = '';
  function paintPhoto(url, hasCustom) {
    photoBtn.innerHTML = '';
    const resolved = mediaUrl(url);
    if (resolved) {
      const img = el('img'); img.src = resolved; img.alt = '';
      img.addEventListener('error', () => { img.remove(); photoBtn.classList.add('empty'); });
      photoBtn.appendChild(img);
      photoBtn.classList.remove('empty');
    } else {
      photoBtn.classList.add('empty');
      photoBtn.appendChild(el('span', 'photo-edit-initial',
        ((me.displayName || me.username || '?').trim().charAt(0) || '?').toUpperCase()));
    }
    const overlay = el('span', 'photo-edit-label');
    overlay.append(iconEl('camera'), el('span', null, resolved ? 'Change' : 'Add'));
    photoBtn.appendChild(overlay);
    removePhoto.style.display = hasCustom ? '' : 'none';
  }
  function refreshNavAvatar() {
    const old = document.querySelector('.nav .navav');
    if (old && state.me) old.replaceWith(avatar(state.me, 'navav', 26));
  }
  paintPhoto(me.photoUrl, me.hasCustomPhoto);
  photoInput.addEventListener('change', async () => {
    const file = photoInput.files && photoInput.files[0];
    photoInput.value = '';
    if (!file) return;
    if (file.size > 20 * 1024 * 1024) { toast('This photo is over 20 MB.', true); return; }
    if (!/^image\/(jpeg|png|webp|gif)$/.test(file.type || '')) {
      toast('Photo must be JPEG, PNG, WebP or GIF.', true);
      return;
    }
    const cropped = await openCropper(file,
      { title: 'Crop photo', shape: 'circle', aspect: 1, outW: 512, outH: 512 });
    if (!cropped) return;
    if (photoObjectUrl) URL.revokeObjectURL(photoObjectUrl);
    photoObjectUrl = URL.createObjectURL(cropped);
    paintPhoto(photoObjectUrl, true);
    photoBtn.classList.add('busy'); photoBtn.setAttribute('aria-disabled', 'true');
    removePhoto.disabled = true;
    try {
      const formData = new FormData();
      formData.append('photo', cropped, 'photo.jpg');
      const d = await api('/api/me/photo', { method: 'POST', form: formData });
      state.me = normUser((d && (d.user || d)) || state.me);
      me.photoUrl = state.me.photoUrl;
      me.hasCustomPhoto = state.me.hasCustomPhoto;
      paintPhoto(state.me.photoUrl, state.me.hasCustomPhoto);
      refreshNavAvatar();
      toast('Photo updated'); haptic('success');
    } catch (err) {
      paintPhoto(me.photoUrl, me.hasCustomPhoto);
      toast(err.message, true); haptic('error');
    } finally {
      photoBtn.classList.remove('busy'); photoBtn.removeAttribute('aria-disabled');
      removePhoto.disabled = false;
      if (photoObjectUrl) { URL.revokeObjectURL(photoObjectUrl); photoObjectUrl = ''; }
    }
  });
  removePhoto.addEventListener('click', async () => {
    removePhoto.disabled = true;
    photoBtn.classList.add('busy'); photoBtn.setAttribute('aria-disabled', 'true');
    try {
      const d = await api('/api/me/photo', { method: 'DELETE' });
      state.me = normUser((d && (d.user || d)) || state.me);
      me.photoUrl = state.me.photoUrl;
      me.hasCustomPhoto = state.me.hasCustomPhoto;
      paintPhoto(state.me.photoUrl, state.me.hasCustomPhoto);
      refreshNavAvatar();
      toast('Photo removed'); haptic('success');
    } catch (err) {
      toast(err.message, true); haptic('error');
    } finally {
      removePhoto.disabled = false;
      photoBtn.classList.remove('busy'); photoBtn.removeAttribute('aria-disabled');
    }
  });
  photoField.append(photoBtn, photoInput, photoHint, removePhoto);
  form.appendChild(photoField);

  const bannerField = el('div', 'field');
  bannerField.appendChild(el('label', null, 'Profile banner'));
  const bannerInput = document.createElement('input');
  bannerInput.type = 'file';
  bannerInput.accept = 'image/jpeg,image/png,image/webp,image/gif';
  bannerInput.className = 'sr-only';
  bannerInput.id = 'profile-banner-input';
  const bannerBtn = el('label', 'banner-edit');
  bannerBtn.htmlFor = 'profile-banner-input';
  bannerBtn.setAttribute('aria-label', 'Change profile banner');
  const bannerHint = el('div', 'hint', 'JPEG, PNG, WebP or GIF, up to 20 MB.');
  const removeBanner = btn('banner-remove', 'Remove banner');
  let bannerObjectUrl = '';
  function paintBanner(url) {
    bannerBtn.innerHTML = '';
    const resolved = mediaUrl(url);
    if (resolved) {
      const img = el('img'); img.src = resolved; img.alt = '';
      img.addEventListener('error', () => { img.remove(); bannerBtn.classList.add('empty'); });
      bannerBtn.appendChild(img);
      bannerBtn.classList.remove('empty');
    } else {
      bannerBtn.classList.add('empty');
    }
    const overlay = el('span', 'banner-edit-label');
    overlay.append(iconEl('camera'), el('span', null, resolved ? 'Change banner' : 'Add banner'));
    bannerBtn.appendChild(overlay);
    removeBanner.style.display = resolved ? '' : 'none';
  }
  paintBanner(me.bannerUrl);
  bannerInput.addEventListener('change', async () => {
    const file = bannerInput.files && bannerInput.files[0];
    bannerInput.value = '';
    if (!file) return;
    if (file.size > 20 * 1024 * 1024) { toast('This banner is over 20 MB.', true); return; }
    if (!/^image\/(jpeg|png|webp|gif)$/.test(file.type || '')) {
      toast('Banner must be JPEG, PNG, WebP or GIF.', true);
      return;
    }
    const cropped = await openCropper(file,
      { title: 'Crop banner', shape: 'rect', aspect: 3, outW: 1500, outH: 500 });
    if (!cropped) return;
    if (bannerObjectUrl) URL.revokeObjectURL(bannerObjectUrl);
    bannerObjectUrl = URL.createObjectURL(cropped);
    paintBanner(bannerObjectUrl);
    bannerBtn.classList.add('busy'); bannerBtn.setAttribute('aria-disabled', 'true');
    removeBanner.disabled = true;
    try {
      const formData = new FormData();
      formData.append('banner', cropped, 'banner.jpg');
      const d = await api('/api/me/banner', { method: 'POST', form: formData });
      state.me = normUser((d && (d.user || d)) || state.me);
      me.bannerUrl = state.me.bannerUrl;
      paintBanner(state.me.bannerUrl);
      toast('Banner updated'); haptic('success');
    } catch (err) {
      paintBanner(me.bannerUrl);
      toast(err.message, true); haptic('error');
    } finally {
      bannerBtn.classList.remove('busy'); bannerBtn.removeAttribute('aria-disabled');
      removeBanner.disabled = false;
      if (bannerObjectUrl) { URL.revokeObjectURL(bannerObjectUrl); bannerObjectUrl = ''; }
    }
  });
  removeBanner.addEventListener('click', async () => {
    removeBanner.disabled = true;
    bannerBtn.classList.add('busy'); bannerBtn.setAttribute('aria-disabled', 'true');
    try {
      const d = await api('/api/me/banner', { method: 'DELETE' });
      state.me = normUser((d && (d.user || d)) || state.me);
      me.bannerUrl = '';
      paintBanner('');
      toast('Banner removed'); haptic('success');
    } catch (err) {
      toast(err.message, true); haptic('error');
    } finally {
      removeBanner.disabled = false;
      bannerBtn.classList.remove('busy'); bannerBtn.removeAttribute('aria-disabled');
    }
  });
  bannerField.append(bannerBtn, bannerInput, bannerHint, removeBanner);
  form.appendChild(bannerField);

  const nameIn = mkField('Display name', me.displayName, 50);
  // Usernames are lowercase-only: capitals fold to small letters as the user
  // types and a leading @ is stripped, so there is never a fight with the
  // keyboard. Availability is checked live (debounced) while typing.
  const normalizeUsernameInput = v => String(v || '').replace(/^@+/, '').toLowerCase();
  const currentUsername = normalizeUsernameInput(me.username);
  const userIn = mkField('Username', currentUsername, 32,
    'Lowercase letters, numbers and underscores only.');
  userIn.setAttribute('autocapitalize', 'none');
  userIn.setAttribute('autocomplete', 'username');
  userIn.setAttribute('spellcheck', 'false');
  const usernameStatus = el('div', 'username-status');
  usernameStatus.setAttribute('aria-live', 'polite');
  userIn.parentElement.appendChild(usernameStatus);
  const bioIn = mkField('Bio', me.bio, 160, '', true);
  const row = el('div', 'btnrow edit-actions');
  row.appendChild(btn('btn-ghost', 'Cancel', () => back('#/profile')));
  // 'current' | 'checking' | 'available' | 'taken' | 'invalid' | 'error'
  let usernameState = 'current';
  const save = btn('btn-grad', 'Save', async () => {
    const displayName = nameIn.value.trim();
    const username = normalizeUsernameInput(userIn.value.trim());
    const bio = bioIn.value.trim();
    if (!displayName) { toast('Display name cannot be empty.', true); return; }
    if (!/^[a-z0-9_]{3,32}$/.test(username)) {
      toast('Username must be 3-32 characters: lowercase letters, numbers and underscores only.', true); return;
    }
    if (username !== currentUsername && usernameState !== 'available') {
      toast(usernameStatus.textContent || 'Please choose an available username.', true); return;
    }
    save.disabled = true; save.textContent = 'Saving…';
    try {
      const d = await api('/api/me', { method: 'PATCH', body: { displayName, username, bio } });
      state.me = normUser((d && (d.user || d)) || Object.assign({}, me, { displayName, username, bio }));
      toast('Profile saved'); haptic('success');
      go('#/profile');
    } catch (err) {
      toast(err.message, true);
      save.disabled = false; save.textContent = 'Save';
    }
  });
  row.appendChild(save);

  // Live username availability. Every keystroke bumps the sequence number,
  // so a slow answer for an older value can never overwrite a newer one.
  let usernameTimer = null;
  let usernameSeq = 0;
  function setUsernameStatus(state, text) {
    usernameState = state;
    usernameStatus.textContent = text || '';
    usernameStatus.className = 'username-status' +
      (state === 'available' ? ' ok' :
        state === 'taken' || state === 'invalid' || state === 'error' ? ' err' :
        state === 'checking' ? ' checking' : '');
    // Save stays off while a changed username is taken, invalid, still
    // being checked, or could not be checked. The user's own current
    // username never blocks saving.
    save.disabled = !(state === 'current' || state === 'available');
  }
  userIn.addEventListener('input', () => {
    const raw = userIn.value;
    const folded = normalizeUsernameInput(raw);
    if (folded !== raw) {
      const pos = userIn.selectionStart;
      userIn.value = folded;
      if (pos != null) {
        const next = Math.max(0, pos - (raw.length - folded.length));
        try { userIn.setSelectionRange(next, next); } catch (e) {}
      }
    }
    const value = folded.trim();
    const seq = ++usernameSeq;
    clearTimeout(usernameTimer);
    if (value === currentUsername) { setUsernameStatus('current', ''); return; }
    if (!value) { setUsernameStatus('invalid', 'Username is required.'); return; }
    if (!/^[a-z0-9_]{3,32}$/.test(value)) {
      setUsernameStatus('invalid',
        'Username must be 3-32 characters: lowercase letters, numbers and underscores only.');
      return;
    }
    setUsernameStatus('checking', 'Checking availability…');
    usernameTimer = setTimeout(async () => {
      try {
        const d = await api('/api/username-available?username=' + encodeURIComponent(value));
        if (seq !== usernameSeq || normalizeUsernameInput(userIn.value.trim()) !== value) return;
        if (d && d.available) setUsernameStatus('available', 'Username is available');
        else if (d && d.reasonCode === 'taken') setUsernameStatus('taken', 'Username is taken');
        else setUsernameStatus('invalid', (d && d.reason) ||
          'Username must be 3-32 characters: lowercase letters, numbers and underscores only.');
      } catch (err) {
        if (seq !== usernameSeq || normalizeUsernameInput(userIn.value.trim()) !== value) return;
        setUsernameStatus('error', 'Could not check this username. Please try again.');
      }
    }, 400);
  });

  form.appendChild(row);
  scr.appendChild(form);
  setScreen(scr, 'profile');
}

/* ---------- Settings / About / Privacy ---------- */
function switchRow(icon, title, sub, isOn, onToggle) {
  const row = el('div', 'setrow');
  const sic = el('div', 'sic'); sic.appendChild(iconEl(icon));
  const st = el('div', 'st');
  st.append(el('b', null, title), el('span', null, sub));
  const sw = btn('switch' + (isOn ? ' on' : ''), null, () => {
    const now = !sw.classList.contains('on');
    sw.classList.toggle('on', now);
    sw.setAttribute('aria-checked', String(now));
    haptic('light');
    onToggle(now);
  }, title);
  sw.setAttribute('role', 'switch');
  sw.setAttribute('aria-checked', String(!!isOn));
  row.append(sic, st, sw);
  return row;
}
function linkRow(icon, title, sub, onClick, danger) {
  const row = btn('setrow' + (danger ? ' danger' : ''), null, onClick);
  const sic = el('div', 'sic'); sic.appendChild(iconEl(icon));
  const st = el('div', 'st');
  st.append(el('b', null, title), el('span', null, sub));
  const chev = el('span', 'chev-r'); chev.appendChild(iconEl('chevr'));
  row.append(sic, st, chev);
  return row;
}
function renderSettings() {
  const me = state.me || normUser(null);
  const scr = screenEl('settings');
  scr.appendChild(subHeader('Settings', '#/profile'));
  const meRow = btn('row', null, () => go('#/edit'));
  meRow.style.padding = '14px 16px';
  meRow.appendChild(avatar(me, 'av', 48));
  const who = el('div', 'who');
  const n = el('div', 'n');
  n.appendChild(el('span', null, me.displayName));
  if (me.verified) n.appendChild(iconEl('verified'));
  who.append(n, el('div', 'u', '@' + (me.username || '') + ' · Telegram account linked'));
  const chev = el('span', 'chev-r'); chev.style.color = 'var(--muted)'; chev.appendChild(iconEl('chevr'));
  meRow.append(who, chev);
  scr.appendChild(meRow);

  scr.appendChild(el('div', 'sect', 'Appearance'));
  scr.appendChild(switchRow('moon', 'Dark mode', 'Easy on the eyes, TelePop navy',
    !document.body.classList.contains('light'),
    on => { prefs.theme = on ? 'dark' : 'light'; savePrefs(); applyPrefs(); }));
  scr.appendChild(switchRow('bell', 'Notifications', 'Badges for likes, follows and mentions',
    prefs.notifications,
    on => { prefs.notifications = on; savePrefs(); }));
  scr.appendChild(switchRow('send', 'Bot notifications', 'Telegram message for likes, comments and follows',
    me.notifyBot,
    async on => {
      try {
        const d = await api('/api/me', { method: 'PATCH', body: { notifyBot: on } });
        if (state.me) state.me.notifyBot = on;
        if (d && d.user) state.me = normUser(d.user);
        toast(on ? 'Bot notifications on' : 'Bot notifications off');
      } catch (err) {
        toast(err.message, true);
        renderSettings();
      }
    }));
  scr.appendChild(el('div', 'sect', 'Preferences'));
  scr.appendChild(switchRow('zap', 'Reduced motion', 'Less animation, Shorts will not autoplay',
    prefs.reducedMotion,
    on => { prefs.reducedMotion = on; savePrefs(); applyPrefs(); }));
  scr.appendChild(switchRow('video', 'Data saver', 'Shorts load on tap instead of preloading',
    prefs.dataSaver,
    on => { prefs.dataSaver = on; savePrefs(); }));
  scr.appendChild(linkRow('chart', 'Analytics', 'Views, likes and follower growth', () => go('#/analytics')));
  scr.appendChild(linkRow('bookmark', 'Saved items', 'Posts and Shorts you bookmarked', () => go('#/saved')));
  scr.appendChild(linkRow('pencil', 'Edit profile', 'Change your name, username and bio', () => go('#/edit')));
  scr.appendChild(linkRow('block', 'Blocked users', 'People you have blocked', () => go('#/blocked')));
  scr.appendChild(linkRow('shield', 'Privacy', 'How your data is handled', () => go('#/privacy')));
  scr.appendChild(linkRow('info', 'About TelePop', 'Version and what TelePop is', () => go('#/about')));
  if (tg && tg.close) {
    scr.appendChild(linkRow('x', 'Close TelePop', '@' + (me.username || ''), () => tg.close(), true));
  }
  scr.appendChild(el('div', 'ver', 'TelePop · Telegram Social Feed'));
  setScreen(scr, 'profile');
}
async function renderBlocked() {
  const scr = screenEl('blocked');
  scr.appendChild(subHeader('Blocked users', '#/settings'));
  const list = el('div');
  list.appendChild(skeletonRows(4));
  scr.appendChild(list);
  setScreen(scr, 'profile');
  let people = [], cursor = null, loadBtn = null;
  function paint() {
    list.innerHTML = '';
    if (!people.length) {
      list.appendChild(emptyState('block', 'No blocked users',
        'People you block will appear here. You can unblock them anytime.'));
      return;
    }
    people.forEach(u => {
      const row = el('div', 'row');
      const main = btn(null, null, () => go('#/user/' + encodeURIComponent(u.username || u.id)), 'Open profile');
      main.style.display = 'flex'; main.style.alignItems = 'center'; main.style.gap = '12px';
      main.style.flex = '1'; main.style.minWidth = '0'; main.style.textAlign = 'left';
      main.style.padding = '0'; main.style.color = 'var(--text)';
      main.appendChild(avatar(u, 'av', 48));
      const who = el('div', 'who');
      const n = el('div', 'n');
      n.appendChild(el('span', null, u.displayName));
      if (u.verified) n.appendChild(iconEl('verified'));
      who.append(n, el('div', 'u', '@' + (u.username || '')));
      main.appendChild(who);
      const ub = btn('btn-ghost', 'Unblock', () => confirmUnblock(u, () => {
        people = people.filter(x => x.id !== u.id);
        paint();
      }));
      row.append(main, ub);
      list.appendChild(row);
    });
    if (cursor) {
      loadBtn = btn('btn-ghost loadmore', 'Load more', () => load(false));
      list.appendChild(loadBtn);
    }
  }
  async function load(first) {
    if (!first && loadBtn) { loadBtn.disabled = true; loadBtn.textContent = 'Loading…'; }
    try {
      const data = await api('/api/me/blocked?limit=50' +
        (cursor ? '&cursor=' + encodeURIComponent(cursor) : ''));
      if (state.route !== 'blocked') return;
      people = people.concat(listOf(data, ['items', 'users']).map(x => normUser(x.user || x)));
      cursor = (data && data.nextCursor) || null;
      paint();
    } catch (err) {
      if (state.route !== 'blocked') return;
      if (first) {
        list.innerHTML = '';
        list.appendChild(errorState(err.message, () => renderBlocked()));
      } else {
        toast(err.message, true);
        if (loadBtn) { loadBtn.disabled = false; loadBtn.textContent = 'Load more'; }
      }
    }
  }
  load(true);
}
/* Saved posts and Shorts — only your own saves, newest save first. */
async function renderSaved() {
  const scr = screenEl('saved');
  scr.appendChild(subHeader('Saved', '#/profile'));
  const tabs = el('nav', 'ptabs');
  const list = el('div');
  let activeTab = 'all';
  let cursor = null;
  let items = [];
  let loadBtn = null;
  [['all', 'All'], ['post', 'Posts'], ['short', 'Shorts']].forEach(([key, label]) => {
    const b = btn(key === activeTab ? 'on' : '', label, () => {
      if (activeTab === key) return;
      activeTab = key;
      tabs.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
      load(true);
    });
    tabs.appendChild(b);
  });
  scr.append(tabs, list);
  setScreen(scr, 'profile');

  function paint() {
    list.innerHTML = '';
    if (!items.length) {
      list.appendChild(emptyState('bookmark', 'No saved items yet',
        activeTab === 'short' ? 'Tap the bookmark on any Short and it will show up here.'
          : activeTab === 'post' ? 'Tap the bookmark on any post and it will show up here.'
          : 'Tap the bookmark on any post or Short and it will show up here.',
        'Explore TelePop', () => go('#/explore')));
      return;
    }
    items.forEach(item => {
      const card = postCard(item, {
        onUnsave: () => {
          items = items.filter(x => !(x.id === item.id && x.type === item.type));
          toast('Removed from saved');
          paint();
        }
      });
      list.appendChild(card);
    });
    if (cursor) {
      loadBtn = btn('btn-ghost loadmore', 'Load more', () => load(false));
      list.appendChild(loadBtn);
    }
  }
  async function load(reset) {
    if (reset) {
      cursor = null;
      items = [];
      list.innerHTML = '';
      list.appendChild(skeletonPosts(2));
    } else if (loadBtn) {
      loadBtn.disabled = true;
      loadBtn.textContent = 'Loading…';
    }
    try {
      const qs = new URLSearchParams();
      if (activeTab !== 'all') qs.set('type', activeTab);
      if (cursor) qs.set('cursor', cursor);
      const data = await api('/api/me/saved' + (qs.toString() ? '?' + qs.toString() : ''));
      if (state.route !== 'saved') return;
      items = items.concat(listOf(data).map(normItem).filter(Boolean));
      cursor = (data && data.nextCursor) || null;
      paint();
    } catch (err) {
      if (state.route !== 'saved') return;
      list.innerHTML = '';
      list.appendChild(errorState(err.message, () => load(true)));
    }
  }
  load(true);
}
/* Creator analytics — only your own numbers, from /api/me/analytics. */
async function renderAnalytics() {
  const scr = screenEl('analytics');
  scr.appendChild(subHeader('Analytics', '#/settings'));
  const box = el('div', 'analytics');
  const heroSkel = el('div', 'shine analytics-hero-skel');
  const gridSkel = el('div', 'analytics-grid');
  for (let i = 0; i < 4; i++) gridSkel.appendChild(el('div', 'shine analytics-card-skel'));
  box.append(heroSkel, gridSkel);
  scr.appendChild(box);
  setScreen(scr, 'profile');
  try {
    const data = await api('/api/me/analytics');
    if (state.route !== 'analytics') return;
    const a = (data && data.analytics) || {};
    const t = a.totals || {};
    const week = a.last7Days || {};
    box.innerHTML = '';

    const hero = el('div', 'analytics-hero');
    const heroTop = el('div', 'analytics-hero-top');
    const heroIcon = el('span', 'analytics-hero-icon');
    heroIcon.appendChild(iconEl('eye'));
    heroTop.append(heroIcon, el('span', null, 'Total views'));
    const heroValue = el('div', 'analytics-hero-value', fmt(t.views));
    heroValue.title = (Number(t.views) || 0).toLocaleString('en-US');
    const heroSub = el('div', 'analytics-hero-sub',
      fmt(t.postViews) + ' on posts · ' + fmt(t.shortViews) + ' on Shorts');
    hero.append(heroTop, heroValue, heroSub);
    box.appendChild(hero);

    const card = (icon, label, value) => {
      const c = el('div', 'analytics-card');
      const head = el('div', 'analytics-card-head');
      head.append(iconEl(icon), el('span', null, label));
      const v = el('div', 'analytics-card-value', fmt(value));
      v.title = (Number(value) || 0).toLocaleString('en-US');
      c.append(head, v);
      return c;
    };

    box.appendChild(el('div', 'sect analytics-sect', 'All time'));
    const grid = el('div', 'analytics-grid');
    grid.append(
      card('heart', 'Likes', t.likes),
      card('comment', 'Comments', t.comments),
      card('user', 'Followers', t.followers),
      card('user', 'Following', t.following),
      card('image', 'Posts', t.posts),
      card('shorts', 'Shorts', t.shorts),
      card('camera', 'Pops', t.pops),
      card('zap', 'Active Pops', t.activePops)
    );
    box.appendChild(grid);

    box.appendChild(el('div', 'sect analytics-sect', 'Last 7 days'));
    const weekGrid = el('div', 'analytics-grid');
    weekGrid.append(
      card('eye', 'Views', week.views),
      card('user', 'New followers', week.newFollowers)
    );
    box.appendChild(weekGrid);

    box.appendChild(el('div', 'sect analytics-sect', 'Top content'));
    const top = a.topContent ? normItem(a.topContent) : null;
    if (top) {
      const topBox = el('div', 'analytics-top');
      topBox.appendChild(postCard(top, { hideFollow: true, onDeleted: () => renderAnalytics() }));
      box.appendChild(topBox);
    } else {
      box.appendChild(emptyState('chart', 'No content yet',
        'Post something or upload a Short and your top content will appear here.',
        'Create', () => go('#/create')));
    }
    box.appendChild(el('p', 'analytics-note',
      'Views count each person once per post or Short. Only you can see this page.'));
  } catch (err) {
    if (state.route !== 'analytics') return;
    box.innerHTML = '';
    box.appendChild(errorState(err.message, () => renderAnalytics()));
  }
}
function renderAbout(kind) {
  const scr = screenEl('about');
  scr.appendChild(subHeader(kind === 'privacy' ? 'Privacy' : 'About TelePop', '#/settings'));
  const box = el('div', 'abouttxt');
  const add = (h, p) => { if (h) box.appendChild(el('h3', null, h)); box.appendChild(el('p', null, p)); };
  if (kind === 'privacy') {
    add('', 'TelePop runs on your Telegram account. There is no separate password, and TelePop never receives your Telegram password.');
    add('What is stored', 'Your name, username, profile photo, and the posts, Shorts, Pops and comments you send on TelePop — only what is needed to run the app.');
    add('What never happens', 'Your data is never sold. Other users only see what you post publicly.');
    add('You stay in control', 'You can delete your post, Short or comment at any time. You can block or report anyone — reports are never shown to the other user.');
    add('Questions', 'Every post and profile has a report option. That is the fastest way to reach the team.');
  } else {
    add('', 'TelePop is the social feed inside Telegram — posts, Shorts, Pops and followers, without leaving Telegram.');
    add('How it works', 'The For You, Following and Trending tabs hold your feed. Shorts in the bottom bar opens full-screen Shorts. Pops are small moments from the day, shown at the top of the feed. Messaging stays in Telegram — tap Message on a profile to open that person\'s Telegram chat.');
    add('Simple rules', 'Post your own real content. Spam, abuse, scams and passing off content from other people as your own are not allowed. Report anything like that — the team will review it.');
    add('Version', 'TelePop Phase 1. If something looks wrong, report it from the post or profile menu.');
  }
  scr.appendChild(box);
  setScreen(scr, 'profile');
}

/* ---------- Router ---------- */
const ROOT_ROUTES = ['feed', 'explore', 'create', 'shorts', 'profile', 'videos'];
function go(hash) {
  if (location.hash === hash) { route(); return; }
  location.hash = hash;
}
function back(fallback) {
  if (state.navStack.length > 1) history.back();
  else go(fallback || '#/feed');
}
function parseHash() {
  const raw = (location.hash || '#/feed').replace(/^#\/?/, '');
  const [pathPart, queryPart] = raw.split('?');
  return { parts: pathPart.split('/').filter(Boolean), query: new URLSearchParams(queryPart || '') };
}
function route() {
  if (!state.me) return;
  closeSheet(); closePopViewer();
  const { parts, query } = parseHash();
  const name = parts[0] || 'feed';
  state.route = name;
  state.navStack.push(location.hash);
  if (state.navStack.length > 40) state.navStack.shift();
  const isRoot = ROOT_ROUTES.includes(name);
  if (tg && tg.BackButton) {
    try {
      if (isRoot) tg.BackButton.hide();
      else { tg.BackButton.show(); }
    } catch (e) {}
  }
  switch (name) {
    case 'feed': renderFeed(); break;
    case 'videos': case 'shorts': state.route = 'videos'; renderVideos(); break;
    case 'create': renderCreate(); break;
    case 'explore': renderExplore(query.get('q') || ''); break;
    case 'profile': renderProfile(null); break;
    case 'user': state.route = 'user'; renderProfile(decodeURIComponent(parts[1] || '')); break;
    case 'post': renderPostDetail(decodeURIComponent(parts[1] || '')); break;
    case 'short': state.route = 'videos'; openShortById(decodeURIComponent(parts[1] || '')); break;
    case 'people': renderPeople(decodeURIComponent(parts[1] || ''), parts[2] === 'following' ? 'following' : 'followers'); break;
    case 'notifications': renderNotifications(); break;
    case 'settings': renderSettings(); break;
    case 'blocked': renderBlocked(); break;
    case 'saved': renderSaved(); break;
    case 'analytics': renderAnalytics(); break;
    case 'edit': renderEditProfile(); break;
    case 'about': renderAbout('about'); break;
    case 'privacy': renderAbout('privacy'); break;
    default: state.route = 'feed'; renderFeed();
  }
}

/* ---------- Splash / gate / auth ---------- */
function showSplash(msg) {
  const scr = el('section', 'screen on'); scr.id = 'splash';
  const big = el('div', 'biglogo');
  const img = el('img'); img.src = 'logo.svg'; img.alt = 'TelePop';
  img.style.width = '100%'; img.style.height = '100%'; img.style.objectFit = 'cover';
  big.appendChild(img);
  const h1 = el('h1');
  h1.append(document.createTextNode('Tele'), el('span', 'pop', 'Pop'));
  scr.append(big, h1, el('p', null, msg || 'The feed Telegram was missing.'));
  const dots = el('div', 'load-dots');
  dots.append(el('i'), el('i'), el('i'));
  scr.appendChild(dots);
  app.innerHTML = '';
  app.appendChild(scr);
}
function showGate(title, text, retryLabel, retryFn) {
  const scr = el('section', 'screen on'); scr.id = 'splash';
  const big = el('div', 'biglogo');
  const img = el('img'); img.src = 'logo.svg'; img.alt = 'TelePop';
  img.style.width = '100%'; img.style.height = '100%'; img.style.objectFit = 'cover';
  big.appendChild(img);
  const h1 = el('h1');
  h1.append(document.createTextNode('Tele'), el('span', 'pop', 'Pop'));
  scr.append(big, h1, el('p', 'gatemsg', text));
  scr.querySelector('p').style.fontWeight = '600';
  scr.querySelector('p').style.color = 'var(--text)';
  if (title) {
    const t = el('p', 'gatemsg', title);
    scr.insertBefore(t, scr.querySelector('p'));
  }
  if (retryLabel) scr.appendChild(btn('btn-grad gatebtn', retryLabel, retryFn || (() => location.reload())));
  app.innerHTML = '';
  app.appendChild(scr);
}
function paintBadges() {
  const paint = (button, count) => {
    if (!button) return;
    const old = button.querySelector('.nbadge');
    if (old) old.remove();
    if (count > 0) button.appendChild(el('span', 'nbadge', count > 99 ? '99+' : String(count)));
  };
  paint(document.querySelector('button[aria-label="Notifications"]'),
    prefs.notifications ? state.unreadNotifs : 0);
}
async function refreshBadges() {
  try {
    if (prefs.notifications) {
      const data = await api('/api/notifications');
      state.unreadNotifs = data.unreadCount != null
        ? data.unreadCount
        : listOf(data).filter(n => !(n.isRead ?? n.read)).length;
    }
  } catch (e) {}
}
async function boot() {
  applyPrefs();
  if (tg) {
    try { tg.ready(); } catch (e) {}
    try { tg.expand(); } catch (e) {}
    if (tg.BackButton && tg.BackButton.onClick) {
      try { tg.BackButton.onClick(() => back('#/feed')); } catch (e) {}
    }
    if (tg.onEvent) {
      try { tg.onEvent('themeChanged', () => { if (!prefs.theme) applyPrefs(); }); } catch (e) {}
    }
  }
  showSplash();
  state.initData = resolveInitData();
  if (!state.initData) {
    showGate('Open in Telegram',
      'TelePop runs inside Telegram. Open the TelePop bot in Telegram and launch the app from there — your account connects automatically, no password needed.',
      'Try again', () => location.reload());
    return;
  }
  try {
    const data = await api('/api/auth/telegram', { method: 'POST', body: { initData: state.initData } });
    state.me = normUser((data && (data.user || data)) || null);
    if (!state.me.id && !state.me.username) {
      const meData = await api('/api/me');
      state.me = normUser((meData && (meData.user || meData)) || null);
    }
  } catch (err) {
    showGate('Could not connect', err.message, 'Retry', boot);
    return;
  }
  window.addEventListener('hashchange', route);
  if (!location.hash) history.replaceState(null, '', '#/feed');
  route();
  refreshBadges().then(paintBadges);
}

/* ---------- global wiring ---------- */
$('#popFile').addEventListener('change', e => {
  const f = e.target.files && e.target.files[0];
  e.target.value = '';
  uploadPop(f);
});
function paintOffline() { $('#offbar').classList.toggle('show', !navigator.onLine); }
window.addEventListener('online', () => { paintOffline(); toast('Back online'); });
window.addEventListener('offline', paintOffline);
paintOffline();
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { closeSheet(); closePopViewer(true); }
});
boot();
