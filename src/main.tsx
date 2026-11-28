import { ViteReactSSG } from "vite-react-ssg";
import "@fontsource-variable/inter";
import "@fontsource-variable/fraunces";
import "./styles/index.css";
import { routes } from "./routes";

// vite-react-ssg prerenders each route to static HTML at build time, so every
// page has real content for search engines and link previews on GitHub Pages.
export const createRoot = ViteReactSSG({ routes }, () => {});

// Also prerender the 404 page as dist/404.html. GitHub Pages serves that file for unknown paths.
// vite-react-ssg reads this named export from the server entry.
export function includedRoutes(paths: string[]): string[] {
  return [...paths, "/404"];
}
