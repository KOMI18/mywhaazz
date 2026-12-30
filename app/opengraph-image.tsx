import { ImageResponse } from "next/og";

export const alt = "Whaazz, l'agent IA qui vend pour vous sur WhatsApp";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#0b3b2d", color: "#f4f7f2", padding: 72 }}>
        <div style={{ display: "flex", alignItems: "center", fontSize: 44 }}>
          <svg width="60" height="60" viewBox="0 0 32 32" style={{ marginRight: 20 }}>
            <path d="M9 2h14a7 7 0 0 1 7 7v11a7 7 0 0 1-7 7H11l-7.2 3.7A1.2 1.2 0 0 1 2 29.6V9a7 7 0 0 1 7-7Z" fill="#f4f7f2" />
            <path d="M18.2 6.500 9.500 16.300h5.700l-1.500 6.700 8.800-9.900h-5.700z" fill="#0b3b2d" />
          </svg>
          Whaazz
        </div>
        <div style={{ display: "flex", fontSize: 88, lineHeight: 1.05, letterSpacing: -3, maxWidth: 980 }}>
          L&apos;agent IA qui vend pour vous sur WhatsApp
        </div>
        <div style={{ display: "flex", fontSize: 34, color: "#f5b52e" }}>Réponses, commandes et rendez-vous, jour et nuit</div>
      </div>
    ),
    size
  );
}
