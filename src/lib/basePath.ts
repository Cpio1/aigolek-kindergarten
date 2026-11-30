/**
 * GitHub Pages (https://cpio1.github.io/aigolek-kindergarten/) үшін basePath = "/aigolek-kindergarten".
 * Жеке домен қосылса — бос жол "". Мән NEXT_PUBLIC_BASE_PATH арқылы build кезінде беріледі
 * (GitHub Actions оны actions/configure-pages нәтижесінен автоматты алады).
 *
 * next/image және metadata жолдарына basePath автоматты қосылмайды, сондықтан
 * public/ ішіндегі файлдарға сілтеме жасағанда withBasePath() қолданылады.
 */
export const BASE_PATH = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/+$/, "");

export function withBasePath(p: string): string {
  if (!p.startsWith("/") || p.startsWith("//")) return p;
  return `${BASE_PATH}${p}`;
}
