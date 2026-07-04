import { ui, defaultLang, type Lang } from "./ui";

type UiKey = keyof (typeof ui)[typeof defaultLang];

export function useTranslations(lang: Lang) {
  return function t(key: UiKey): string {
    return ui[lang][key] ?? ui[defaultLang][key];
  };
}

export function getLangPath(lang: Lang): string {
  return lang === defaultLang ? "/" : `/${lang}/`;
}

export function getServicePath(lang: Lang, slug: string): string {
  const prefix = lang === defaultLang ? "" : `/${lang}`;
  return `${prefix}/services/${slug}/`;
}

export function getProjectPath(lang: Lang, slug: string): string {
  const prefix = lang === defaultLang ? "" : `/${lang}`;
  return `${prefix}/projects/${slug}/`;
}

export { defaultLang };
export type { Lang };
