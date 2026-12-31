/** « 237699000001@s.whatsapp.net » devient « +237 699 00 00 01 ». */
export function formatPhone(raw?: string | null) {
  const digits = (raw ?? "").split("@")[0].replace(/\D/g, "");
  if (!digits) return "Numéro inconnu";
  const cm = digits.match(/^237(\d{3})(\d{2})(\d{2})(\d{2})$/);
  return cm ? `+237 ${cm.slice(1).join(" ")}` : `+${digits}`;
}
export const whatsappLink = (raw: string, text: string) =>
  `https://wa.me/${raw.split("@")[0].replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;
