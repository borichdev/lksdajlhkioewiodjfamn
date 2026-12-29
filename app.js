// Isolated simulation data — ZERO production credentials, real IPs, or keys.
const MOCK_DATA = {
  username: "demo_user",
  expiresAt: "2027-01-22",
  channels: [
    {
      id: "primary",
      label: "Personal Cloud",
      badge: "Primary · Hy2 + AWG",
      url: "https://personal-cloud.example/sub/demo-token-placeholder",
    },
    {
      id: "gist",
      label: "GitHub Gist",
      badge: "Backup · Hy2 only",
      url: "https://gist.githubusercontent.com/demo-owner/00000000000000000000000000000000/raw/sub.txt",
    },
  ],
  nodes: [
    {
      id: "sierra",
      city: "Prague",
      cc: "CZ",
      pingMs: 64,
      host: "198.51.100.20",
      awgPort: 51820,
      awgPubKey: "DEMO_PUBKEY_SIERRA_000000000000000000000000=",
      clientIp: "10.11.0.42/32",
      vpnUri: "vpn://DEMO_AMNEZIA_KEY_SIERRA_NOT_REAL_DO_NOT_IMPORT",
    },
    {
      id: "tango",
      city: "Zurich",
      cc: "CH",
      pingMs: 88,
      host: "198.51.100.30",
      awgPort: 51820,
      awgPubKey: "DEMO_PUBKEY_TANGO_0000000000000000000000000=",
      clientIp: "10.9.0.42/32",
      vpnUri: "vpn://DEMO_AMNEZIA_KEY_TANGO_NOT_REAL_DO_NOT_IMPORT",
    },
    {
      id: "lima",
      city: "Vienna",
      cc: "AT",
      pingMs: 92,
      host: "198.51.100.10",
      awgPort: 51820,
      awgPubKey: "DEMO_PUBKEY_LIMA_00000000000000000000000000=",
      clientIp: "10.8.0.42/32",
      vpnUri: "vpn://DEMO_AMNEZIA_KEY_LIMA_NOT_REAL_DO_NOT_IMPORT",
    },
  ],
};

const OS_LIST = [
  { id: "ios", name: "iOS", friendly: false },
  { id: "android", name: "Android", friendly: true },
  { id: "macos", name: "macOS", friendly: false },
  { id: "windows", name: "Windows", friendly: true },
  { id: "linux", name: "Linux", friendly: true },
];

const DOWNLOADS = {
  incy: {
    ios: { primary: { label: "App Store", url: "https://apps.apple.com/app/incy/id6756943388" } },
    android: { primary: { label: "GitHub Releases", url: "https://github.com/INCY-DEV/incy-platforms/releases" } },
    windows: { primary: { label: "GitHub Releases", url: "https://github.com/INCY-DEV/incy-platforms/releases" } },
    linux: { primary: { label: "GitHub Releases", url: "https://github.com/INCY-DEV/incy-platforms/releases" } },
  },
  happ: {
    ios: { primary: { label: "App Store", url: "https://apps.apple.com/app/happ-proxy-utility/id6504287215" } },
    android: { primary: { label: "GitHub Releases", url: "https://github.com/Happ-proxy/happ-android/releases" } },
    macos: { primary: { label: "GitHub Releases", url: "https://github.com/Happ-proxy/happ-desktop/releases" } },
    windows: { primary: { label: "GitHub Releases", url: "https://github.com/Happ-proxy/happ-desktop/releases" } },
    linux: { primary: { label: "GitHub Releases", url: "https://github.com/Happ-proxy/happ-desktop/releases" } },
  },
  streisand: {
    ios: { primary: { label: "App Store", url: "https://apps.apple.com/app/streisand/id6450534064" } },
  },
  v2box: {
    ios: { primary: { label: "App Store", url: "https://apps.apple.com/us/app/v2box-v2ray-client/id6446814690" } },
  },
  singbox: {
    macos: {
      primary: { label: "GitHub Releases", url: "https://github.com/SagerNet/sing-box/releases" },
      secondary: { label: "App Store", url: "https://apps.apple.com/us/app/sing-box-mt/id6785326793" },
    },
  },
  amnezia: {
    android: {
      primary: { label: "GitHub Releases", url: "https://github.com/amnezia-vpn/amnezia-client/releases" },
      secondary: { label: "Google Play", url: "https://play.google.com/store/apps/details?id=org.amnezia.vpn" },
    },
    macos: { primary: { label: "GitHub Releases", url: "https://github.com/amnezia-vpn/amnezia-client/releases" } },
    windows: { primary: { label: "GitHub Releases", url: "https://github.com/amnezia-vpn/amnezia-client/releases" } },
    linux: { primary: { label: "GitHub Releases", url: "https://github.com/amnezia-vpn/amnezia-client/releases" } },
  },
  awg: {
    ios: { primary: { label: "App Store", url: "https://apps.apple.com/app/amneziawg/id6478942365" } },
    android: {
      primary: { label: "GitHub Releases", url: "https://github.com/amnezia-vpn/amneziawg-android/releases" },
      secondary: { label: "Google Play", url: "https://play.google.com/store/apps/details?id=org.amnezia.awg" },
    },
    macos: {
      primary: { label: "GitHub Releases", url: "https://github.com/amnezia-vpn/amneziawg-apple/releases" },
      secondary: { label: "App Store", url: "https://apps.apple.com/app/amneziawg/id6478942365" },
    },
    windows: { primary: { label: "GitHub Releases", url: "https://github.com/amnezia-vpn/amneziawg-windows-client/releases" } },
    linux: { primary: { label: "GitHub", url: "https://github.com/amnezia-vpn/amneziawg-tools" } },
  },
};

const CLIENTS_BY_OS = {
  linux: ["incy", "happ", "amnezia", "awg"],
  android: ["incy", "happ", "amnezia", "awg"],
  windows: ["incy", "happ", "amnezia", "awg"],
  ios: ["incy", "awg", "streisand", "v2box", "happ"],
  macos: ["awg", "singbox", "amnezia", "happ"],
};

const CLIENT_META = {
  incy: { name: "Incy", mode: "sub", descKey: "incyDesc", iosWarn: false },
  happ: { name: "Happ", mode: "sub", descKey: "happDesc", iosWarn: true },
  streisand: { name: "Streisand", mode: "sub", descKey: "streisandDesc", iosWarn: false },
  v2box: { name: "V2Box", mode: "sub", descKey: "v2boxDesc", iosWarn: false },
  singbox: { name: "sing-box", mode: "sub", descKey: "singboxDesc", iosWarn: false },
  amnezia: { name: "AmneziaVPN", mode: "vpn", descKey: "amneziaDesc", iosWarn: true },
  awg: { name: "AmneziaWG", mode: "awg", descKey: "awgDesc", iosWarn: false },
};

const I18N = {
  ru: {
    skipToLinks: "Прямые ссылки",
    heroTitle: "Подключение VPN.",
    heroLead: "Пошаговая настройка под ваше устройство с приоритетом на Incy и Happ для автоматического обновления подписок.",
    startSetup: "Начать настройку →",
    copySubQuick: "Скопировать подписку",
    skipHero: "Пропустить к ссылкам",
    step1Kicker: "02 — Устройство",
    osTitle: "Выберите платформу",
    osSub: "Система определена автоматически. Можно выбрать любую.",
    detected: "ОПРЕДЕЛЕНО",
    friendly: "FRIENDLY",
    guideLabel: "ВИДЕОГИД · ANDROID",
    step2Kicker: "03 — Клиент",
    clientTitleFor: (os) => `Приложение для ${os}`,
    clientSub: "В первую очередь рекомендуем Incy: клиент поддерживает автообновляемые подписки.",
    recPrimary: "ПРИОРИТЕТ",
    recSecondary: "ПОДПИСКА",
    recAlt: "ПРЯМОЙ КЛЮЧ",
    incyDesc: "Основной клиент. Автообновление списка серверов и удобная передача подписок.",
    happDesc: "Альтернативный клиент для автообновляемых подписок и импорта по deep-link.",
    streisandDesc: "Нативный бесплатный iOS-клиент с поддержкой Hysteria 2 и автоподписок.",
    v2boxDesc: "Популярный бесплатный iOS-клиент для подписок и Hysteria 2.",
    singboxDesc: "Официальный клиент sing-box для macOS с поддержкой Hysteria 2 и подписок.",
    amneziaDesc: "Прямой ключ vpn:// на конкретную ноду. Не зависит от домена после импорта.",
    awgDesc: "Минималистичный WireGuard-форк с обфускацией. Файл .conf или QR.",
    download: "Скачать",
    back: "← Назад",
    continue: "Далее →",
    step3Kicker: "04 — Импорт",
    readyIncy: "Импорт в Incy",
    readyIncySub: "Personal Cloud (основной) отдаёт Hysteria 2 + личный AWG по x-hwid; GitHub Gist — статичный резерв (только Hysteria 2).",
    readyHapp: "Импорт в Happ",
    readyHappSub: "Выберите канал подписки и откройте в Happ или скопируйте ссылку.",
    readyAmnezia: "Импорт в AmneziaVPN",
    readyAmneziaSub: "Выберите локацию, скопируйте ключ и вставьте его в приложении.",
    readyAwg: "Импорт в AmneziaWG",
    readyAwgSub: "Выберите локацию и скачайте файл .conf или отсканируйте QR.",
    copyLink: "Скопировать ссылку",
    copyKey: "Скопировать ключ",
    downloadConf: "Скачать .conf",
    copyConf: "Скопировать .conf",
    openIncy: "Открыть в Incy",
    openHapp: "Открыть в Happ",
    showQr: "QR-код",
    allLinks: "Все ссылки и конфиги",
    backToGuide: "← Вернуться к гиду",
    directTitle: "Прямые ссылки и конфиги",
    directSub: "Incy и Happ с автообновлением, а также AmneziaVPN / AmneziaWG.",
    subsLabel: "01 / Подписки с автообновлением",
    altLabel: "02 / Прямые конфигурации",
    simDrawer: "СИМУЛЯЦИЯ / СПИСОК ЗЕРКАЛ",
    simNote: "Данные изолированы от продакшена: IP 198.51.100.x, ключи и ссылки — тестовые заглушки.",
    copy: "Скопировать",
    copied: "Скопировано",
    downloaded: ".conf скачан",
    until: "до",
    unlimited: "бессрочно",
    qrNote: "Отсканируйте QR-код внутри выбранного приложения.",
    iosRuAppStoreWarn: "RU App Store: много фейков, оригинал может быть удалён.",
    devTitle: "Ключи AmneziaWG",
    devAdd: "+ Устройство",
    devRename: "Имя",
    devRotate: "Перевыпустить",
    devDelete: "Удалить",
    devSave: "Сохранить",
    devCancel: "Отмена",
    devPlaceholder: "Например: iPhone, Ноутбук",
    devHint: "1 ключ = 1 устройство одновременно. После создания или перевыпуска серверы применят изменения за ~30 сек.",
    devLimit: "Достигнут лимит устройств",
    devCreated: "Ключ создан (~30 с до активации)",
    devRotated: "Ключ перевыпущен (~30 с до активации)",
    devRenamed: "Имя обновлено",
    devDeleted: "Ключ удалён",
    devConfirmRotate: "Перевыпустить ключ? Старый .conf / vpn:// перестанет работать примерно через 30 секунд.",
    devConfirmDelete: "Удалить этот ключ? Устройство потеряет доступ примерно через 30 секунд.",
    devErr: "Не удалось обновить ключ",
    devDemoOnly: "В демо-режиме управление ключами отключено",
    devNone: "Нет ключей — создайте первый слот",
    devFpLabel: "PUB",
    close: "ЗАКРЫТЬ ×",
    copyFailed: "Не удалось скопировать",
    devConfirmBtn: "Подтвердить",
    devSourceAuto: "AUTO",
    devSourceManual: "РУЧНОЙ",
    nodesUnavailable: "Серверы временно недоступны — используйте резервную подписку выше.",
    qrTooLarge: "Слишком длинный ключ для QR — скопируйте или скачайте файл.",
    loadFailed: "Не удалось загрузить данные. Проверьте ссылку или повторите позже.",
    statusExpired: "ИСТЕКЛА",
  },
  en: {
    skipToLinks: "Direct links",
    heroTitle: "VPN Setup.",
    heroLead: "Guided configuration for your device, prioritizing Incy and Happ for auto-updating subscriptions.",
    startSetup: "Start setup →",
    copySubQuick: "Copy subscription",
    skipHero: "Skip to links",
    step1Kicker: "02 — Device",
    osTitle: "Select platform",
    osSub: "Your OS is detected automatically. Pick any option.",
    detected: "DETECTED",
    friendly: "FRIENDLY",
    guideLabel: "GUIDE · ANDROID",
    step2Kicker: "03 — Client",
    clientTitleFor: (os) => `App for ${os}`,
    clientSub: "Incy is recommended first for seamless auto-updating subscription delivery.",
    recPrimary: "PRIMARY",
    recSecondary: "SUBSCRIPTION",
    recAlt: "DIRECT KEY",
    incyDesc: "Primary client. Auto-updating server list and reliable subscription sharing.",
    happDesc: "Alternative client for auto-updating subscriptions and deep-link import.",
    streisandDesc: "Native free iOS client supporting Hysteria 2 and auto-updating subscriptions.",
    v2boxDesc: "Popular free iOS client for subscriptions and Hysteria 2.",
    singboxDesc: "Official sing-box client for macOS with Hysteria 2 and subscription support.",
    amneziaDesc: "Direct vpn:// key to a single node. Domain-independent after import.",
    awgDesc: "Minimal obfuscated WireGuard fork. .conf file or QR code.",
    download: "Download",
    back: "← Back",
    continue: "Continue →",
    step3Kicker: "04 — Import",
    readyIncy: "Import into Incy",
    readyIncySub: "Personal Cloud (primary) serves Hysteria 2 + personal AWG via x-hwid; GitHub Gist is a static backup (Hysteria 2 only).",
    readyHapp: "Import into Happ",
    readyHappSub: "Pick a mirror and open directly in Happ or copy the URL.",
    readyAmnezia: "Import into AmneziaVPN",
    readyAmneziaSub: "Select a location, copy the key, and paste inside the app.",
    readyAwg: "Import into AmneziaWG",
    readyAwgSub: "Select a location and download .conf or scan the QR code.",
    copyLink: "Copy URL",
    copyKey: "Copy key",
    downloadConf: "Download .conf",
    copyConf: "Copy .conf",
    openIncy: "Open in Incy",
    openHapp: "Open in Happ",
    showQr: "QR code",
    allLinks: "All links & configs",
    backToGuide: "← Back to guide",
    directTitle: "Direct links & configs",
    directSub: "Auto-updating Incy / Happ subscriptions and direct AmneziaVPN / AmneziaWG configs.",
    subsLabel: "01 / Auto-updating subscriptions",
    altLabel: "02 / Direct configurations",
    simDrawer: "SIMULATION / MIRROR LIST",
    simNote: "Isolated from production: 198.51.100.x IPs, keys, and URLs are placeholders.",
    copy: "Copy",
    copied: "Copied",
    downloaded: ".conf downloaded",
    until: "until",
    unlimited: "unlimited",
    qrNote: "Scan this QR code inside the selected app.",
    iosRuAppStoreWarn: "RU App Store: many fakes exist; the real app may be removed.",
    devTitle: "AmneziaWG Keys",
    devAdd: "+ Device",
    devRename: "Rename",
    devRotate: "Rotate",
    devDelete: "Delete",
    devSave: "Save",
    devCancel: "Cancel",
    devPlaceholder: "e.g. iPhone, Laptop",
    devHint: "1 key = 1 simultaneous device. Servers apply created or rotated keys within ~30s.",
    devLimit: "Device limit reached",
    devCreated: "Key created (~30s to activate)",
    devRotated: "Key rotated (~30s to activate)",
    devRenamed: "Label updated",
    devDeleted: "Key deleted",
    devConfirmRotate: "Rotate this key? The old .conf / vpn:// will stop working in ~30 seconds.",
    devConfirmDelete: "Delete this key? The device will lose access in ~30 seconds.",
    devErr: "Failed to update key",
    devDemoOnly: "Key management is disabled in demo mode",
    devNone: "No keys — create your first slot",
    devFpLabel: "PUB",
    close: "CLOSE ×",
    copyFailed: "Copy failed",
    devConfirmBtn: "Confirm",
    devSourceAuto: "AUTO",
    devSourceManual: "MANUAL",
    nodesUnavailable: "Servers temporarily unavailable — use the backup subscription above.",
    qrTooLarge: "Payload too large for QR — copy text or download file.",
    loadFailed: "Could not load data. Check your link or try again later.",
    statusExpired: "EXPIRED",
  },
};

function detectOs() {
  const ua = navigator.userAgent.toLowerCase();
  if (/iphone|ipad|ipod/.test(ua)) return "ios";
  if (/android/.test(ua)) return "android";
  if (/mac os x|macintosh/.test(ua)) return "macos";
  if (/windows/.test(ua)) return "windows";
  return "linux";
}

const detectedOs = detectOs();

const state = {
  lang: "ru",
  mode: "wizard",
  slide: 0,
  os: detectedOs,
  client: CLIENTS_BY_OS[detectedOs][0],
  nodeId: "sierra",
  channelId: "primary",
  deviceId: null,
  devFormMode: null, // null | "create" | "rename"
  confirmAction: null, // null | "rotate" | "delete"
  devBusy: false,
  nodesLoaded: false,
  loadError: false,
  portalApiUrl: null,
  qrValue: "",
};

const t = (key) => {
  const v = I18N[state.lang][key];
  return typeof v === "function" ? v : v || key;
};

const getNode = () => MOCK_DATA.nodes.find((n) => n.id === state.nodeId) || MOCK_DATA.nodes[0];
const getChannel = () => MOCK_DATA.channels.find((c) => c.id === state.channelId) || MOCK_DATA.channels[0];
const getMaxDevices = () => Number(MOCK_DATA.maxDevices) || 5;
const getDevices = () => (Array.isArray(MOCK_DATA.devices) ? MOCK_DATA.devices : []);
const getDevice = () => {
  const devs = getDevices();
  if (!devs.length) return null;
  return devs.find((d) => String(d.id) === String(state.deviceId)) || devs[0];
};
function syncSelectedDevice() {
  const devs = getDevices();
  if (!devs.length) {
    state.deviceId = null;
    return;
  }
  if (!devs.some((d) => String(d.id) === String(state.deviceId))) {
    state.deviceId = devs[0].id;
  }
}
function getDeviceNodeConfig(device, node) {
  if (device && device.configs && device.configs[node.id]) {
    return device.configs[node.id];
  }
  return {
    awgConf: node.awgConf || "",
    vpnUri: node.vpnUri || "",
  };
}
function escapeHtml(s) {
  return String(s || "").replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[ch]));
}
function buildAwgConf(node, device) {
  const cfg = getDeviceNodeConfig(device, node);
  if (cfg.awgConf) return cfg.awgConf;
  return [
    "[Interface]",
    "PrivateKey = DEMO_CLIENT_PRIVATE_KEY_PLACEHOLDER=",
    `Address = ${node.clientIp}`,
    "DNS = 1.1.1.1, 1.0.0.1",
    "Jc = 4",
    "Jmin = 40",
    "Jmax = 70",
    "S1 = 50",
    "S2 = 60",
    "",
    "[Peer]",
    `PublicKey = ${node.awgPubKey}`,
    `Endpoint = ${node.host}:${node.awgPort}`,
    "AllowedIPs = 0.0.0.0/0",
    "PersistentKeepalive = 25",
  ].join("\n");
}
function getVpnUri(node, device) {
  const cfg = getDeviceNodeConfig(device, node);
  return cfg.vpnUri || node.vpnUri || "#";
}

function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.remove("show"), 1800);
}

async function fetchWithTimeout(url, opts = {}, ms = 9000) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), ms);
  try {
    return await fetch(url, { ...opts, signal: ctrl.signal });
  } finally {
    clearTimeout(timer);
  }
}

function isSafeHttpsUrl(raw) {
  try {
    const u = new URL(String(raw || ""));
    return u.protocol === "https:";
  } catch {
    return false;
  }
}

function decodeBase64Utf8(b64) {
  const bin = atob(b64);
  const bytes = Uint8Array.from(bin, (ch) => ch.charCodeAt(0));
  return new TextDecoder("utf-8").decode(bytes);
}

function formatBytes(bytes) {
  const b = Number(bytes) || 0;
  if (b <= 0) return "0 MB";
  if (b >= 1024 ** 3) return `${(b / 1024 ** 3).toFixed(1)} GB`;
  return `${Math.max(1, Math.round(b / 1024 ** 2))} MB`;
}

async function copyText(val, msg) {
  let ok = false;
  try {
    await navigator.clipboard.writeText(val);
    ok = true;
  } catch {
    try {
      const ta = document.createElement("textarea");
      ta.value = val;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      ok = document.execCommand("copy");
      ta.remove();
    } catch {
      ok = false;
    }
  }
  showToast(ok ? (msg || t("copied")) : t("copyFailed"));
}

function downloadConf(node, device) {
  const blob = new Blob([buildAwgConf(node, device)], { type: "text/plain;charset=utf-8" });
  const a = document.createElement("a");
  const url = URL.createObjectURL(blob);
  a.href = url;
  const prefix = MOCK_DATA.isLive ? "pc" : "pc-demo";
  const devSlug = device && device.label
    ? "-" + device.label.toLowerCase().replace(/[^a-z0-9_-]+/g, "-").replace(/^-|-$/g, "").slice(0, 16)
    : "";
  a.download = `${prefix}-${node.id}${devSlug}.conf`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast(t("downloaded"));
}

async function deviceApiRequest(path, method, body, onRender) {
  if (!state.portalApiUrl) {
    showToast(t("devDemoOnly"));
    return null;
  }
  if (state.devBusy) return null;
  state.devBusy = true;
  if (typeof onRender === "function") onRender();
  try {
    const opts = { method, cache: "no-store" };
    if (body !== undefined) {
      opts.headers = { "Content-Type": "application/json" };
      opts.body = JSON.stringify(body);
    }
    const resp = await fetchWithTimeout(`${state.portalApiUrl}${path}`, opts, 10000);
    const data = await resp.json().catch(() => ({}));
    if (!resp.ok) {
      showToast(resp.status === 409 ? t("devLimit") : t("devErr"));
      return null;
    }
    if (Array.isArray(data.devices)) {
      MOCK_DATA.devices = data.devices;
      if (data.maxDevices !== undefined) MOCK_DATA.maxDevices = data.maxDevices;
      if (data.createdId) state.deviceId = data.createdId;
      syncSelectedDevice();
    }
    return data;
  } catch {
    showToast(t("devErr"));
    return null;
  } finally {
    state.devBusy = false;
  }
}

function renderDeviceBar(containerId, onChange) {
  const el = document.getElementById(containerId);
  if (!el) return;
  const devs = getDevices();
  const maxDev = getMaxDevices();
  const activeDev = getDevice();
  const canManage = Boolean(state.portalApiUrl);
  const atLimit = devs.length >= maxDev;

  const tabsHtml = devs.length
    ? devs.map((d) => {
        const isSel = activeDev && String(d.id) === String(activeDev.id);
        const ipPart = d.ipSuffix ? `<span class="dev-ip">.${escapeHtml(d.ipSuffix)}</span>` : "";
        return `<button type="button" class="device-tab${isSel ? " active" : ""}" data-dev-id="${escapeHtml(d.id)}"><span>${escapeHtml(d.label)}</span>${ipPart}</button>`;
      }).join("")
    : `<span class="mono muted" style="margin:0;font-size:11px;">${escapeHtml(t("devNone"))}</span>`;

  const formHtml = state.devFormMode && canManage
    ? `<form class="device-form" id="${containerId}_form">
         <input type="text" class="device-input" id="${containerId}_input" maxlength="32"
           placeholder="${escapeHtml(t("devPlaceholder"))}"
           value="${state.devFormMode === "rename" && activeDev ? escapeHtml(activeDev.label) : ""}" />
         <button type="submit" class="btn btn-solid btn-sm" ${state.devBusy ? "disabled" : ""}>${escapeHtml(t("devSave"))}</button>
         <button type="button" class="btn btn-outline btn-sm" id="${containerId}_cancel">${escapeHtml(t("devCancel"))}</button>
       </form>`
    : "";

  const metaHtml = activeDev
    ? `<div class="device-meta">
         <span class="device-fp mono">${t("devFpLabel")}: ${escapeHtml(activeDev.pubKeyShort || "")}${activeDev.source === "hwid" ? ` · ${escapeHtml(t("devSourceAuto"))}` : ` · ${escapeHtml(t("devSourceManual"))}`}</span>
         ${canManage ? `
           <div class="device-actions">
             ${state.confirmAction
               ? `<span class="mono" style="font-size:10.5px;color:#ff8a8a;">${escapeHtml(t(state.confirmAction === "rotate" ? "devConfirmRotate" : "devConfirmDelete"))}</span>
                  <button type="button" class="btn btn-solid btn-sm" id="${containerId}_confirm_yes" ${state.devBusy ? "disabled" : ""}>${escapeHtml(t("devConfirmBtn"))}</button>
                  <button type="button" class="btn btn-outline btn-sm" id="${containerId}_confirm_no" ${state.devBusy ? "disabled" : ""}>${escapeHtml(t("devCancel"))}</button>`
               : `<button type="button" class="btn btn-outline btn-sm" id="${containerId}_ren" ${state.devBusy ? "disabled" : ""}>${escapeHtml(t("devRename"))}</button>
                  <button type="button" class="btn btn-outline btn-sm" id="${containerId}_rot" ${state.devBusy ? "disabled" : ""}>${escapeHtml(t("devRotate"))}</button>
                  <button type="button" class="btn btn-outline btn-sm btn-danger" id="${containerId}_del" ${state.devBusy ? "disabled" : ""}>${escapeHtml(t("devDelete"))}</button>`}
           </div>
         ` : ""}
       </div>`
    : "";

  el.innerHTML = `
    <div class="device-head">
      <div class="device-head-left mono">
        <span>${escapeHtml(t("devTitle"))}</span>
        <span class="device-count">${devs.length} / ${maxDev}</span>
      </div>
      ${canManage ? `<button type="button" class="btn btn-outline btn-sm" id="${containerId}_add" ${(atLimit || state.devBusy) ? "disabled" : ""} title="${atLimit ? escapeHtml(t("devLimit")) : ""}">${escapeHtml(t("devAdd"))}</button>` : ""}
    </div>
    <div class="device-tabs">${tabsHtml}</div>
    ${formHtml}
    ${metaHtml}
    <p class="device-hint">${escapeHtml(t("devHint"))}</p>
  `;

  el.querySelectorAll("[data-dev-id]").forEach((b) => {
    b.addEventListener("click", () => {
      if (state.devBusy) return;
      state.deviceId = b.dataset.devId;
      state.devFormMode = null;
      state.confirmAction = null;
      onChange();
    });
  });

  const addBtn = document.getElementById(`${containerId}_add`);
  if (addBtn) {
    addBtn.addEventListener("click", () => {
      if (state.devBusy) return;
      state.devFormMode = "create";
      state.confirmAction = null;
      onChange();
      setTimeout(() => {
        const inp = document.getElementById(`${containerId}_input`);
        if (inp) inp.focus();
      }, 0);
    });
  }
  const renBtn = document.getElementById(`${containerId}_ren`);
  if (renBtn) {
    renBtn.addEventListener("click", () => {
      if (state.devBusy) return;
      state.devFormMode = "rename";
      state.confirmAction = null;
      onChange();
      setTimeout(() => {
        const inp = document.getElementById(`${containerId}_input`);
        if (inp) { inp.focus(); inp.select(); }
      }, 0);
    });
  }
  const cancelBtn = document.getElementById(`${containerId}_cancel`);
  if (cancelBtn) {
    cancelBtn.addEventListener("click", () => {
      if (state.devBusy) return;
      state.devFormMode = null;
      onChange();
    });
  }
  const formEl = document.getElementById(`${containerId}_form`);
  if (formEl) {
    formEl.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (state.devBusy) return;
      const inp = document.getElementById(`${containerId}_input`);
      const label = inp ? inp.value.trim() : "";
      if (state.devFormMode === "create") {
        const res = await deviceApiRequest("/devices", "POST", { label }, onChange);
        if (res) { state.devFormMode = null; showToast(t("devCreated")); }
      } else if (state.devFormMode === "rename" && activeDev) {
        const res = await deviceApiRequest(`/devices/${encodeURIComponent(activeDev.id)}`, "PATCH", { label }, onChange);
        if (res) { state.devFormMode = null; showToast(t("devRenamed")); }
      }
      onChange();
    });
  }
  const rotBtn = document.getElementById(`${containerId}_rot`);
  if (rotBtn && activeDev) {
    rotBtn.addEventListener("click", () => {
      if (state.devBusy) return;
      state.confirmAction = "rotate";
      onChange();
    });
  }
  const delBtn = document.getElementById(`${containerId}_del`);
  if (delBtn && activeDev) {
    delBtn.addEventListener("click", () => {
      if (state.devBusy) return;
      state.confirmAction = "delete";
      onChange();
    });
  }
  const confirmNo = document.getElementById(`${containerId}_confirm_no`);
  if (confirmNo) {
    confirmNo.addEventListener("click", () => {
      if (state.devBusy) return;
      state.confirmAction = null;
      onChange();
    });
  }
  const confirmYes = document.getElementById(`${containerId}_confirm_yes`);
  if (confirmYes && activeDev) {
    confirmYes.addEventListener("click", async () => {
      if (state.devBusy) return;
      const action = state.confirmAction;
      state.confirmAction = null;
      if (action === "rotate") {
        const res = await deviceApiRequest(`/devices/${encodeURIComponent(activeDev.id)}/rotate`, "POST", undefined, onChange);
        if (res) showToast(t("devRotated"));
      } else if (action === "delete") {
        const res = await deviceApiRequest(`/devices/${encodeURIComponent(activeDev.id)}`, "DELETE", undefined, onChange);
        if (res) showToast(t("devDeleted"));
      }
      onChange();
    });
  }
}

function renderQrSvg(value) {
  if (typeof qrcode !== "function") {
    throw new Error("QR library not loaded");
  }
  const str = String(value);
  const ecc = str.length <= 220 ? "M" : "L";
  const qr = qrcode(0, ecc);
  qr.addData(str, "Byte");
  qr.make();
  const count = qr.getModuleCount();
  const margin = 4;
  const total = count + margin * 2;
  let d = "";
  for (let r = 0; r < count; r++) {
    for (let c = 0; c < count; c++) {
      if (qr.isDark(r, c)) {
        d += `M${c + margin},${r + margin}h1v1h-1z`;
      }
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${total} ${total}" shape-rendering="crispEdges" role="img" aria-label="QR code"><rect width="${total}" height="${total}" fill="#fff"/><path d="${d}" fill="#000"/></svg>`;
}

function openQr(title, val) {
  state.qrValue = val;
  document.getElementById("qrTitle").textContent = title.toUpperCase();
  try {
    document.getElementById("qrFrame").innerHTML = renderQrSvg(val);
    document.getElementById("qrNote").textContent = t("qrNote");
  } catch {
    document.getElementById("qrFrame").textContent = "—";
    document.getElementById("qrNote").textContent = t("qrTooLarge");
  }
  document.getElementById("qrModal").classList.add("open");
  document.getElementById("qrModal").setAttribute("aria-hidden", "false");
}

function closeQr() {
  document.getElementById("qrModal").classList.remove("open");
  document.getElementById("qrModal").setAttribute("aria-hidden", "true");
}

function goToSlide(index) {
  const clamped = Math.max(0, Math.min(3, index));
  state.slide = clamped;
  document.querySelectorAll(".slide").forEach((el) => {
    el.classList.toggle("active", Number(el.dataset.slide) === clamped);
  });
  document.getElementById("progressFill").style.width = `${((clamped + 1) / 4) * 100}%`;
  document.getElementById("stepIndicator").textContent = `0${clamped + 1} / 04`;
  if (clamped === 3) renderReady();
  window.scrollTo({ top: 0, behavior: "instant" });
}

function setMode(mode) {
  state.mode = mode;
  document.getElementById("wizard").hidden = mode === "direct";
  document.getElementById("directView").hidden = mode !== "direct";
  document.getElementById("stepIndicator").classList.toggle("hidden", mode === "direct");
  document.getElementById("skipBtn").hidden = mode === "direct";
  document.getElementById("progressFill").style.width = mode === "direct" ? "100%" : `${((state.slide + 1) / 4) * 100}%`;
  if (mode === "direct") renderDirect();
  window.scrollTo({ top: 0, behavior: "instant" });
}

function renderOsGrid() {
  const grid = document.getElementById("osGrid");
  grid.innerHTML = "";
  OS_LIST.forEach((os, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "os-row" + (state.os === os.id ? " selected" : "");
    btn.setAttribute("role", "radio");
    btn.setAttribute("aria-checked", String(state.os === os.id));
    const badges = [];
    if (os.id === detectedOs) badges.push(`<span class="os-tag">${t("detected")}</span>`);
    if (os.friendly) badges.push(`<span class="os-badge os-badge-friendly">${t("friendly")}</span>`);
    btn.innerHTML = `
      <span class="os-left">
        <span class="os-idx">0${i + 1}</span>
        <span class="os-name">${os.name}</span>
      </span>
      <span class="os-badges">${badges.length ? badges.join("") : `<span class="os-tag">—</span>`}</span>
    `;
    btn.addEventListener("click", () => {
      state.os = os.id;
      const allowed = CLIENTS_BY_OS[os.id] || CLIENTS_BY_OS.linux;
      if (!allowed.includes(state.client)) state.client = allowed[0];
      renderOsGrid();
      renderClientGrid();
    });
    grid.appendChild(btn);
  });
}

function renderClientGrid() {
  const osObj = OS_LIST.find((o) => o.id === state.os) || OS_LIST[0];
  document.getElementById("clientTitle").textContent = t("clientTitleFor")(osObj.name);
  const grid = document.getElementById("clientGrid");
  grid.innerHTML = "";

  const ids = CLIENTS_BY_OS[state.os] || CLIENTS_BY_OS.linux;
  const defs = ids.map((id) => ({
    id,
    ...CLIENT_META[id],
    desc: t(CLIENT_META[id].descKey),
    dl: DOWNLOADS[id][state.os],
  }));

  defs.forEach((c) => {
    const row = document.createElement("div");
    row.className = "client-row" + (state.client === c.id ? " selected" : "");
    row.setAttribute("role", "radio");
    row.setAttribute("aria-checked", String(state.client === c.id));
    row.tabIndex = 0;
    const warnHtml = state.os === "ios" && c.iosWarn
      ? `<p class="client-row-desc mono" style="font-size:11px;opacity:0.82;margin-top:6px;">[!] ${t("iosRuAppStoreWarn")}</p>`
      : "";
    row.innerHTML = `
      <div class="client-row-title">
        <span class="client-row-name">${c.name}</span>
      </div>
      <p class="client-row-desc">${c.desc}</p>${warnHtml}
      <div class="client-row-dls">
        <a class="client-row-dl" href="${c.dl.primary.url}" target="_blank" rel="noopener noreferrer">${t("download")}: ${c.dl.primary.label} ↗</a>
        ${c.dl.secondary ? `<a class="client-row-dl secondary" href="${c.dl.secondary.url}" target="_blank" rel="noopener noreferrer">${c.dl.secondary.label} ↗</a>` : ""}
      </div>
    `;
    row.addEventListener("click", (e) => {
      if (e.target.closest("a")) return;
      state.client = c.id;
      renderClientGrid();
    });
    row.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        state.client = c.id;
        renderClientGrid();
      }
    });
    grid.appendChild(row);
  });
}

function renderNodeTable(id, onChange) {
  const el = document.getElementById(id);
  el.innerHTML = "";
  MOCK_DATA.nodes.forEach((n) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "node-cell" + (n.id === state.nodeId ? " active" : "");
    b.innerHTML = `
      <span><strong>${escapeHtml(n.city)}</strong><span class="cc">${escapeHtml(n.cc)}</span></span>
      <span class="ping">${escapeHtml(n.pingMs)} ms</span>
    `;
    b.addEventListener("click", () => {
      state.nodeId = n.id;
      onChange();
    });
    el.appendChild(b);
  });
}

function makeChannelTabs(onChange) {
  const wrap = document.createElement("div");
  wrap.className = "channel-tabs";
  MOCK_DATA.channels.forEach((ch) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "channel-tab" + (ch.id === state.channelId ? " active" : "");
    b.textContent = ch.label;
    b.addEventListener("click", () => {
      state.channelId = ch.id;
      onChange();
    });
    wrap.appendChild(b);
  });
  return wrap;
}

function renderReady() {
  const node = getNode();
  const ch = getChannel();
  const dev = getDevice();
  const devBar = document.getElementById("wizardDevices");
  const nodeTable = document.getElementById("wizardNodes");
  const panel = document.getElementById("wizardPanel");
  panel.innerHTML = "";
  const meta = CLIENT_META[state.client] || CLIENT_META.incy;

  if (meta.mode === "sub") {
    const isIncy = state.client === "incy";
    const isHapp = state.client === "happ";
    const readyTitle = isIncy ? t("readyIncy") : isHapp ? t("readyHapp") : `${meta.name} — ${t("step3Kicker")}`;
    const readySub = isIncy ? t("readyIncySub") : t("readyHappSub");
    document.getElementById("readyTitle").textContent = readyTitle;
    document.getElementById("readySub").textContent = readySub;
    if (devBar) devBar.hidden = true;
    nodeTable.hidden = true;

    const head = document.createElement("div");
    head.className = "panel-head";
    head.innerHTML = `<div><h3>${escapeHtml(meta.name)} / ${escapeHtml(ch.label)}</h3><p class="mono">${escapeHtml(ch.badge)}</p></div>`;
    head.appendChild(makeChannelTabs(renderReady));
    panel.appendChild(head);

    const openBtnHtml = (isIncy || isHapp)
      ? `<button type="button" class="btn btn-outline" id="wOpenApp">${escapeHtml(t(isIncy ? "openIncy" : "openHapp"))}</button>`
      : "";
    const body = document.createElement("div");
    body.innerHTML = `
      <div class="url-box">
        <code>${escapeHtml(ch.url)}</code>
        <button type="button" class="btn btn-solid" id="wCopySub">${escapeHtml(t("copyLink"))}</button>
      </div>
      <div class="btn-row" style="margin-top:14px">
        ${openBtnHtml}
        <button type="button" class="btn btn-outline" id="wQrSub">${escapeHtml(t("showQr"))}</button>
      </div>
    `;
    panel.appendChild(body);
    document.getElementById("wCopySub").addEventListener("click", () => copyText(ch.url));
    const openBtn = document.getElementById("wOpenApp");
    if (openBtn) {
      openBtn.addEventListener("click", () => {
        if (!isSafeHttpsUrl(ch.url) && !(isIncy && String(MOCK_DATA.incyDeepLink || "").startsWith("incy://"))) {
          showToast(t("copyFailed"));
          return;
        }
        const target = isIncy && MOCK_DATA.incyDeepLink && String(MOCK_DATA.incyDeepLink).startsWith("incy://")
          ? MOCK_DATA.incyDeepLink
          : `${isIncy ? "incy" : "happ"}://add/${ch.url}`;
        if (MOCK_DATA.isLive) window.location.href = target;
        else copyText(target, `Demo: ${isIncy ? "incy" : "happ"}://add/...`);
      });
    }
    document.getElementById("wQrSub").addEventListener("click", () => openQr(`${meta.name} / ${ch.label}`, ch.url));
  } else if (meta.mode === "vpn") {
    document.getElementById("readyTitle").textContent = t("readyAmnezia");
    document.getElementById("readySub").textContent = t("readyAmneziaSub");
    if (!state.nodesLoaded && MOCK_DATA.isLive) {
      if (devBar) devBar.hidden = true;
      nodeTable.hidden = true;
      panel.innerHTML = `<p class="muted" style="margin:0">${escapeHtml(t("nodesUnavailable"))}</p>`;
      return;
    }
    if (devBar) {
      devBar.hidden = false;
      renderDeviceBar("wizardDevices", renderReady);
    }
    nodeTable.hidden = false;
    renderNodeTable("wizardNodes", renderReady);
    const vpnUri = getVpnUri(node, dev);
    const devLabel = dev ? ` · ${escapeHtml(dev.label)}` : "";
    const noDev = MOCK_DATA.isLive && getDevices().length === 0;
    panel.innerHTML = `
      <div class="panel-head"><div><h3>AmneziaVPN / ${escapeHtml(node.city)}${devLabel}</h3><p class="mono">${escapeHtml(node.host)}</p></div></div>
      <div class="url-box"><code>${noDev ? escapeHtml(t("devNone")) : escapeHtml(vpnUri)}</code></div>
      <div class="btn-row">
        <button type="button" class="btn btn-solid" id="wCopyVpn" ${noDev ? "disabled" : ""}>${escapeHtml(t("copyKey"))}</button>
        <button type="button" class="btn btn-outline" id="wQrVpn" ${noDev ? "disabled" : ""}>${escapeHtml(t("showQr"))}</button>
      </div>
    `;
    document.getElementById("wCopyVpn").addEventListener("click", () => copyText(vpnUri));
    document.getElementById("wQrVpn").addEventListener("click", () => openQr(`AmneziaVPN / ${node.city}${dev ? " / " + dev.label : ""}`, vpnUri));
  } else {
    document.getElementById("readyTitle").textContent = t("readyAwg");
    document.getElementById("readySub").textContent = t("readyAwgSub");
    if (!state.nodesLoaded && MOCK_DATA.isLive) {
      if (devBar) devBar.hidden = true;
      nodeTable.hidden = true;
      panel.innerHTML = `<p class="muted" style="margin:0">${escapeHtml(t("nodesUnavailable"))}</p>`;
      return;
    }
    if (devBar) {
      devBar.hidden = false;
      renderDeviceBar("wizardDevices", renderReady);
    }
    nodeTable.hidden = false;
    renderNodeTable("wizardNodes", renderReady);
    const devLabel = dev ? ` · ${escapeHtml(dev.label)}` : "";
    const noDev = MOCK_DATA.isLive && getDevices().length === 0;
    panel.innerHTML = `
      <div class="panel-head"><div><h3>AmneziaWG / ${escapeHtml(node.city)}${devLabel}</h3><p class="mono">${escapeHtml(node.host)}:${escapeHtml(node.awgPort)}</p></div></div>
      <div class="btn-row">
        <button type="button" class="btn btn-solid" id="wDlConf" ${noDev ? "disabled" : ""}>${escapeHtml(t("downloadConf"))}</button>
        <button type="button" class="btn btn-outline" id="wCopyConf" ${noDev ? "disabled" : ""}>${escapeHtml(t("copyConf"))}</button>
        <button type="button" class="btn btn-outline" id="wQrConf" ${noDev ? "disabled" : ""}>${escapeHtml(t("showQr"))}</button>
      </div>
    `;
    document.getElementById("wDlConf").addEventListener("click", () => downloadConf(node, dev));
    document.getElementById("wCopyConf").addEventListener("click", () => copyText(buildAwgConf(node, dev)));
    document.getElementById("wQrConf").addEventListener("click", () => openQr(`AmneziaWG / ${node.city}${dev ? " / " + dev.label : ""}`, buildAwgConf(node, dev)));
  }
}

function renderDirect() {
  const node = getNode();
  const ch = getChannel();
  const dev = getDevice();
  const devLabel = dev ? ` · ${escapeHtml(dev.label)}` : "";
  const vpnUri = getVpnUri(node, dev);
  const noDev = MOCK_DATA.isLive && getDevices().length === 0;

  const subPanel = document.getElementById("directSubPanel");
  subPanel.innerHTML = "";
  const head = document.createElement("div");
  head.className = "panel-head";
  head.innerHTML = `<div><h3>Incy / Happ</h3><p>${t("incyDesc")}</p></div>`;
  head.appendChild(makeChannelTabs(renderDirect));
  subPanel.appendChild(head);

  const subBody = document.createElement("div");
  subBody.style.display = "flex";
  subBody.style.flexDirection = "column";
  subBody.style.gap = "14px";
  const incyDl = DOWNLOADS.incy[state.os] && DOWNLOADS.incy[state.os].primary;
  const happDl = DOWNLOADS.happ[state.os] && DOWNLOADS.happ[state.os].primary;
  const amnDl = DOWNLOADS.amnezia[state.os] || DOWNLOADS.amnezia.android;
  const awgDl = DOWNLOADS.awg[state.os] || DOWNLOADS.awg.android;
  const dlLinks = [
    incyDl ? `<a href="${escapeHtml(incyDl.url)}" target="_blank" rel="noopener noreferrer">Incy ${escapeHtml(incyDl.label)} ↗</a>` : "",
    happDl ? `<a href="${escapeHtml(happDl.url)}" target="_blank" rel="noopener noreferrer">Happ ${escapeHtml(happDl.label)} ↗</a>` : "",
  ].filter(Boolean).join("");

  subBody.innerHTML = `
    <div class="url-box">
      <code>${escapeHtml(ch.url)}</code>
      <button type="button" class="btn btn-solid" id="dCopySub">${escapeHtml(t("copyLink"))}</button>
    </div>
    <div class="btn-row">
      <button type="button" class="btn btn-outline" id="dIncy">${escapeHtml(t("openIncy"))}</button>
      <button type="button" class="btn btn-outline" id="dHapp">${escapeHtml(t("openHapp"))}</button>
      <button type="button" class="btn btn-outline" id="dQrSub">${escapeHtml(t("showQr"))}</button>
    </div>
    <div class="dl-line">
      <span>${escapeHtml(t("download"))}:</span>
      ${dlLinks}
    </div>
  `;
  subPanel.appendChild(subBody);

  const directDevEl = document.getElementById("directDevices");
  const directNodesEl = document.getElementById("directNodes");
  const directAltEl = document.getElementById("directAltGrid");
  if (!state.nodesLoaded && MOCK_DATA.isLive) {
    if (directDevEl) directDevEl.hidden = true;
    if (directNodesEl) directNodesEl.hidden = true;
    directAltEl.innerHTML = `<div class="panel" style="grid-column:1/-1"><p class="muted" style="margin:0">${escapeHtml(t("nodesUnavailable"))}</p></div>`;
  } else {
    if (directDevEl) directDevEl.hidden = false;
    if (directNodesEl) directNodesEl.hidden = false;
    renderDeviceBar("directDevices", renderDirect);
    renderNodeTable("directNodes", renderDirect);

    const amnLinks = [
      amnDl && amnDl.primary ? `<a href="${escapeHtml(amnDl.primary.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(amnDl.primary.label)} ↗</a>` : "",
      amnDl && amnDl.secondary ? `<a href="${escapeHtml(amnDl.secondary.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(amnDl.secondary.label)} ↗</a>` : "",
    ].filter(Boolean).join("");
    const awgLinks = [
      awgDl && awgDl.primary ? `<a href="${escapeHtml(awgDl.primary.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(awgDl.primary.label)} ↗</a>` : "",
      awgDl && awgDl.secondary ? `<a href="${escapeHtml(awgDl.secondary.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(awgDl.secondary.label)} ↗</a>` : "",
    ].filter(Boolean).join("");

    directAltEl.innerHTML = `
      <div class="panel">
        <div><h3>AmneziaVPN / ${escapeHtml(node.city)}${devLabel}</h3><p>${escapeHtml(t("amneziaDesc"))}</p></div>
        <div class="btn-row">
          <button type="button" class="btn btn-solid" id="dCopyVpn" ${noDev ? "disabled" : ""}>${escapeHtml(t("copyKey"))}</button>
          <button type="button" class="btn btn-outline" id="dQrVpn" ${noDev ? "disabled" : ""}>${escapeHtml(t("showQr"))}</button>
        </div>
        <div class="dl-line"><span>${escapeHtml(t("download"))}:</span>${amnLinks}</div>
      </div>
      <div class="panel">
        <div><h3>AmneziaWG / ${escapeHtml(node.city)}${devLabel}</h3><p>${escapeHtml(t("awgDesc"))}</p></div>
        <div class="btn-row">
          <button type="button" class="btn btn-solid" id="dDlConf" ${noDev ? "disabled" : ""}>${escapeHtml(t("downloadConf"))}</button>
          <button type="button" class="btn btn-outline" id="dCopyConf" ${noDev ? "disabled" : ""}>${escapeHtml(t("copy"))}</button>
          <button type="button" class="btn btn-outline" id="dQrConf" ${noDev ? "disabled" : ""}>${escapeHtml(t("showQr"))}</button>
        </div>
        <div class="dl-line"><span>${escapeHtml(t("download"))}:</span>${awgLinks}</div>
      </div>
    `;
    document.getElementById("dCopyVpn").addEventListener("click", () => copyText(vpnUri));
    document.getElementById("dQrVpn").addEventListener("click", () => openQr(`AmneziaVPN / ${node.city}${dev ? " / " + dev.label : ""}`, vpnUri));
    document.getElementById("dDlConf").addEventListener("click", () => downloadConf(node, dev));
    document.getElementById("dCopyConf").addEventListener("click", () => copyText(buildAwgConf(node, dev)));
    document.getElementById("dQrConf").addEventListener("click", () => openQr(`AmneziaWG / ${node.city}${dev ? " / " + dev.label : ""}`, buildAwgConf(node, dev)));
  }

  document.getElementById("dCopySub").addEventListener("click", () => copyText(ch.url));
  document.getElementById("dIncy").addEventListener("click", () => {
    if (!isSafeHttpsUrl(ch.url) && !String(MOCK_DATA.incyDeepLink || "").startsWith("incy://")) {
      showToast(t("copyFailed"));
      return;
    }
    const target = MOCK_DATA.incyDeepLink && String(MOCK_DATA.incyDeepLink).startsWith("incy://")
      ? MOCK_DATA.incyDeepLink
      : `incy://add/${ch.url}`;
    if (MOCK_DATA.isLive) window.location.href = target;
    else copyText(target, "Demo: incy://add/...");
  });
  document.getElementById("dHapp").addEventListener("click", () => {
    if (!isSafeHttpsUrl(ch.url)) { showToast(t("copyFailed")); return; }
    const target = `happ://add/${ch.url}`;
    if (MOCK_DATA.isLive) window.location.href = target;
    else copyText(target, "Demo: happ://add/...");
  });
  document.getElementById("dQrSub").addEventListener("click", () => openQr(`Incy / Happ / ${ch.label}`, ch.url));
}

function applyLang() {
  document.documentElement.lang = state.lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const val = t(el.dataset.i18n);
    if (typeof val === "string") el.textContent = val;
  });
  document.querySelectorAll(".lang-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.lang === state.lang);
  });
  const exp = MOCK_DATA.expiresAt === "unlimited" ? t("unlimited") : `${t("until")} ${MOCK_DATA.expiresAt}`;
  const trafficStr = MOCK_DATA.isLive && (MOCK_DATA.usedBytes || MOCK_DATA.totalBytes)
    ? ` · ${formatBytes(MOCK_DATA.usedBytes)}${MOCK_DATA.totalBytes > 0 ? " / " + formatBytes(MOCK_DATA.totalBytes) : ""}`
    : "";
  document.getElementById("directExpiry").textContent = `${exp}${trafficStr}`;
  const isExp = MOCK_DATA.expiresAt !== "unlimited" && /^\d{4}-\d{2}-\d{2}$/.test(MOCK_DATA.expiresAt) && new Date(MOCK_DATA.expiresAt + "T23:59:59Z") < new Date();
  document.getElementById("welcomeStatus").textContent = state.loadError
    ? "UNAVAILABLE"
    : isExp
      ? t("statusExpired")
      : (MOCK_DATA.expiresAt === "unlimited" ? `ACTIVE / ${t("unlimited").toUpperCase()}` : `ACTIVE / ${MOCK_DATA.expiresAt}`);
  renderOsGrid();
  renderClientGrid();
  if (state.slide === 3) renderReady();
  if (state.mode === "direct") renderDirect();
}

async function tryLoadFromGistHash() {
  const hash = (window.location.hash || "").replace(/^#/, "");
  if (!hash) return false;
  const params = new URLSearchParams(hash);
  const gistId = params.get("g") || "";
  const userToken = params.get("t") || "";
  const ownerRaw = params.get("u") || "borichdev";
  const owner = /^[a-z0-9](?:[a-z0-9-]{0,37}[a-z0-9])?$/i.test(ownerRaw) ? ownerRaw : "borichdev";
  const hasGist = /^[a-f0-9]{16,40}$/i.test(gistId);
  const hasToken = /^[a-f0-9]{16,64}$/i.test(userToken);
  if (!hasGist && !hasToken) return false;

  const workersBase = "https://personal-cloud.borich.dev";
  const rawUrl = hasGist
    ? `https://gist.githubusercontent.com/${encodeURIComponent(owner)}/${encodeURIComponent(gistId)}/raw/sub.txt`
    : "";
  let loaded = false;
  let portalApiLoaded = false;

  // 1. If we have a token, hydrate real nodes/AWG/VPN keys from Personal Cloud API
  if (hasToken) {
    try {
      const apiUrl = `${workersBase}/api/portal/${encodeURIComponent(userToken)}`;
      const apiResp = await fetchWithTimeout(apiUrl, { cache: "no-store" }, 9000);
      if (apiResp.ok) {
        const live = await apiResp.json();
        if (live && Array.isArray(live.nodes) && live.nodes.length) {
          Object.assign(MOCK_DATA, live);
          state.portalApiUrl = apiUrl;
          state.nodeId = live.nodes[0].id;
          state.nodesLoaded = true;
          syncSelectedDevice();
          loaded = true;
          portalApiLoaded = Array.isArray(live.channels) && live.channels.length > 0;
        }
      }
    } catch {}
  }

  // 2. Ensure GitHub Gist title & channel are set when #g= is present
  if (hasGist) {
    try {
      const resp = await fetchWithTimeout(`${rawUrl}?t=${Date.now()}`, { cache: "no-store" }, 8000);
      if (resp.ok) {
        const text = await resp.text();
        let title = MOCK_DATA.username || "Personal Cloud";
        for (const line of text.split(/\r?\n/)) {
          const m = line.match(/^#profile-title:\s*(.+)$/i);
          if (m) {
            const val = m[1].trim();
            if (val.startsWith("base64:")) {
              try { title = decodeBase64Utf8(val.slice(7)); } catch {}
            } else {
              title = val;
            }
            break;
          }
        }
        const safeName = String(params.get("n") || "").replace(/[^\w .@+-]/g, "").slice(0, 32);
        if (!loaded) MOCK_DATA.username = safeName || title;
        MOCK_DATA.isLive = true;
        loaded = true;
      }
    } catch {}
  }

  if (!loaded) return false;

  if (portalApiLoaded) {
    // Keep channels returned by /api/portal (Personal Cloud primary, GitHub Gist backup)
    if (hasGist && !MOCK_DATA.channels.some((c) => c.id === "gist")) {
      MOCK_DATA.channels.push({ id: "gist", label: "GitHub Gist", badge: "Backup · Hy2 only", url: rawUrl });
    }
    state.channelId = MOCK_DATA.channels[0].id;
  } else {
    // Fallback channels when /api/portal is unreachable
    const channels = [];
    if (hasToken) {
      channels.push({
        id: "primary",
        label: "Personal Cloud",
        badge: "Primary · Hy2 + AWG",
        url: `${workersBase}/sub/${userToken}`,
      });
    }
    if (hasGist) {
      channels.push({
        id: "gist",
        label: "GitHub Gist",
        badge: channels.length ? "Backup · Hy2 only" : "Primary · Hy2 only",
        url: rawUrl,
      });
    }
    if (channels.length) {
      MOCK_DATA.channels = channels;
      state.channelId = channels[0].id;
    }
  }

  const metaUser = document.getElementById("metaUser");
  if (metaUser) metaUser.textContent = `USER: ${MOCK_DATA.username}`;
  const directUser = document.getElementById("directUser");
  if (directUser) directUser.textContent = MOCK_DATA.username;
  return true;
}

async function tryLoadLiveData() {
  const injectedUrl = (document.body && document.body.dataset && document.body.dataset.apiUrl) || window.__DATA_URL__ || "";
  if (!injectedUrl && (await tryLoadFromGistHash())) return;
  try {
    const dataUrl = injectedUrl || "data.json";
    const resp = await fetchWithTimeout(dataUrl, { cache: "no-store" }, 9000);
    if (!resp.ok) {
      if (injectedUrl) {
        state.loadError = true;
        MOCK_DATA.isLive = true;
        state.nodesLoaded = false;
      }
      return;
    }
    const live = await resp.json();
    if (!live || !Array.isArray(live.nodes) || !live.nodes.length) return;
    Object.assign(MOCK_DATA, live);
    if (injectedUrl) state.portalApiUrl = injectedUrl;
    state.nodeId = live.nodes[0].id;
    state.nodesLoaded = true;
    syncSelectedDevice();
    state.channelId = (live.channels && live.channels[0] && live.channels[0].id) || "primary";
    const metaUser = document.getElementById("metaUser");
    if (metaUser) metaUser.textContent = `USER: ${live.username}`;
    const directUser = document.getElementById("directUser");
    if (directUser) directUser.textContent = live.username;
  } catch {
    if (injectedUrl) {
      state.loadError = true;
      MOCK_DATA.isLive = true;
      state.nodesLoaded = false;
    }
  }
}

async function init() {
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.lang = btn.dataset.lang;
      applyLang();
    });
  });

  document.getElementById("brandHome").addEventListener("click", () => {
    setMode("wizard");
    goToSlide(0);
  });
  document.getElementById("startBtn").addEventListener("click", () => goToSlide(1));
  document.getElementById("heroCopySubBtn").addEventListener("click", () => copyText(getChannel().url));
  document.getElementById("skipBtn").addEventListener("click", () => setMode("direct"));
  document.getElementById("skipHeroBtn").addEventListener("click", () => setMode("direct"));
  document.getElementById("toDirectBtn").addEventListener("click", () => setMode("direct"));
  document.getElementById("backToWizard").addEventListener("click", () => setMode("wizard"));

  document.querySelectorAll("[data-nav]").forEach((btn) => {
    btn.addEventListener("click", () => {
      goToSlide(state.slide + (btn.dataset.nav === "next" ? 1 : -1));
    });
  });

  document.addEventListener("keydown", (e) => {
    if (document.getElementById("qrModal").classList.contains("open")) {
      if (e.key === "Escape") closeQr();
      return;
    }
    if (state.mode !== "wizard") return;
    if (e.key === "ArrowRight") goToSlide(state.slide + 1);
    if (e.key === "ArrowLeft") goToSlide(state.slide - 1);
  });

  document.getElementById("qrBackdrop").addEventListener("click", closeQr);
  document.getElementById("qrClose").addEventListener("click", closeQr);
  document.getElementById("qrCopyBtn").addEventListener("click", () => copyText(state.qrValue));

  applyLang();
  goToSlide(0);
  await tryLoadLiveData();
  if (state.loadError) showToast(t("loadFailed"));
  applyLang();
}

init();
