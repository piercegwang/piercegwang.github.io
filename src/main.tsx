import { ViteReactSSG } from "vite-react-ssg";
import "@fontsource-variable/inter";
import "@fontsource-variable/fraunces";
import "./styles/index.css";
import { routes } from "./routes";

// vite-react-ssg prerenders each route to static HTML at build time, so every
// page has real content for search engines and link previews on GitHub Pages.
export const createRoot = ViteReactSSG({ routes }, () => {});
