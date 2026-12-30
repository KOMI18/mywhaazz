export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://whaazz.invity.site";
export const SITE_NAME = "Whaazz";

/** JSON-LD prêt pour dangerouslySetInnerHTML (le "<" est neutralisé). */
export const jsonLd = (data: object) => ({ __html: JSON.stringify(data).replace(/</g, "\\u003c") });
