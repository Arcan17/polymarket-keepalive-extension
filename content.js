/**
 * Polymarket Live Keep-Alive
 * - Evita que Chrome duerma el tab y congele el feed
 * - Detecta si el precio lleva >60s sin cambiar y recarga la página
 * - Muestra un indicador verde/rojo en pantalla
 */

const CHECK_INTERVAL_MS = 5000;   // revisar cada 5s
const FREEZE_TIMEOUT_MS = 60000;  // si no cambia nada en 60s → recargar

let lastPriceText = "";
let lastChangeTime = Date.now();
let indicator = null;
let frozen = false;

// ── Crear indicador visual ────────────────────────────────────────────────────
function createIndicator() {
  const div = document.createElement("div");
  div.id = "pm-keepalive";
  div.style.cssText = `
    position: fixed;
    bottom: 16px;
    right: 16px;
    z-index: 99999;
    background: rgba(0,0,0,0.75);
    color: #fff;
    font-size: 11px;
    font-family: monospace;
    padding: 6px 10px;
    border-radius: 6px;
    border: 1px solid #333;
    pointer-events: none;
    line-height: 1.6;
  `;
  document.body.appendChild(div);
  return div;
}

function updateIndicator(status, lastSeen) {
  if (!indicator) indicator = createIndicator();
  const elapsed = Math.round((Date.now() - lastSeen) / 1000);
  const dot = status === "live" ? "🟢" : "🔴";
  indicator.innerHTML = `${dot} Polymarket Live<br>último cambio: ${elapsed}s atrás`;
  indicator.style.borderColor = status === "live" ? "#22c55e" : "#ef4444";
}

// ── Prevent Chrome tab throttling ────────────────────────────────────────────
// Chrome reduce timers en tabs inactivos — un AudioContext vacío lo evita
function preventThrottle() {
  try {
    const ctx = new AudioContext();
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();
    gain.gain.value = 0; // silencioso
    oscillator.connect(gain);
    gain.connect(ctx.destination);
    oscillator.start();
  } catch (e) {
    // No disponible en este contexto — no pasa nada
  }
}

// ── Loop principal ────────────────────────────────────────────────────────────
function checkLiveFeed() {
  // Buscar cualquier elemento de precio en la página
  const priceSelectors = [
    '[class*="price"]',
    '[class*="Price"]',
    '[class*="odds"]',
    '[data-testid*="price"]',
  ];

  let currentText = "";
  for (const sel of priceSelectors) {
    const els = document.querySelectorAll(sel);
    els.forEach(el => { currentText += el.textContent; });
  }

  // También incluir el título de la página (suele tener el precio)
  currentText += document.title;

  if (currentText !== lastPriceText && currentText.trim() !== "") {
    lastPriceText = currentText;
    lastChangeTime = Date.now();
    frozen = false;
  }

  const elapsed = Date.now() - lastChangeTime;

  if (elapsed > FREEZE_TIMEOUT_MS && !frozen) {
    frozen = true;
    console.log("[KeepAlive] Feed congelado >60s — recargando...");
    location.reload();
    return;
  }

  updateIndicator(elapsed < 30000 ? "live" : "frozen", lastChangeTime);
}

// ── Init ──────────────────────────────────────────────────────────────────────
preventThrottle();
setInterval(checkLiveFeed, CHECK_INTERVAL_MS);
console.log("[KeepAlive] Polymarket keep-alive activo");
