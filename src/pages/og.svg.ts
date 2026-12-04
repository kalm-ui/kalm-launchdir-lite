import type { APIRoute } from "astro";

export const GET: APIRoute = () => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#F2F4EF"/>
  <rect x="64" y="64" width="1072" height="502" fill="none" stroke="#3F6212" stroke-opacity="0.35" stroke-width="1.5"/>
  <text x="112" y="210" font-family="system-ui,sans-serif" font-size="22" letter-spacing="4" fill="#3F6212">CRI-98 ARCHITECTURAL DESK LAMP</text>
  <text x="112" y="320" font-family="system-ui,sans-serif" font-size="76" font-weight="600" fill="#111111">Arclight Task</text>
  <text x="112" y="395" font-family="system-ui,sans-serif" font-size="28" fill="#52525B">Counterweighted anodized aluminum arm with rotary dimmer.</text>
  <text x="112" y="510" font-family="monospace" font-size="18" fill="#3F6212">KALM UI · KIT 126/300 · ASTRO 5</text>
</svg>`;
  return new Response(svg, { headers: { "Content-Type": "image/svg+xml; charset=utf-8" } });
};
