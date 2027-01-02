export const formatDay = (iso: string) => new Date(iso).toLocaleDateString("fr-FR", { day: "numeric", month: "short", year: "numeric" });

const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();

/** Dernière visite. Les visites ne sont notées que depuis l'ajout de l'administration. */
export const lastSeen = (iso: string | null) => {
  if (!iso) return "Aucune visite notée";
  const days = Math.round((startOfDay(new Date()) - startOfDay(new Date(iso))) / 86_400_000);
  return days <= 0 ? "Vu aujourd'hui" : days === 1 ? "Vu hier" : days < 30 ? `Vu il y a ${days} jours` : `Vu le ${formatDay(iso)}`;
};
