import type { ReactNode } from "react";
import type { RouteRecord } from "vite-react-ssg";
import Layout from "./components/Layout";
import Seo, { type SeoProps } from "./components/Seo";
import Biography from "./pages/Biography";
import Events from "./pages/Events";
import Home from "./pages/Home";
import Media from "./pages/Media";
import NotFound from "./pages/NotFound";
import Paganini from "./pages/Paganini";
import Repertoire from "./pages/Repertoire";
import Resume from "./pages/Resume";
import Teaching from "./pages/Teaching";

/** Each page's head metadata, in one place. Descriptions are kept short for search results. */
const seo = {
  home: {
    description: "Violinist Pierce Wang: performing, recording and teaching in New York.",
    path: "/",
  },
  events: {
    title: "Events",
    description: "Upcoming and past performances by violinist Pierce Wang.",
    path: "/events",
  },
  media: {
    title: "Recordings",
    description: "Selected recordings by violinist Pierce Wang: sonatas, chamber music and more.",
    path: "/media",
  },
  repertoire: {
    title: "Repertoire",
    description: "Repertoire of violinist Pierce Wang, searchable by composer, status and category.",
    path: "/repertoire",
  },
  biography: {
    title: "Biography",
    description: "Biography of violinist Pierce Wang.",
    path: "/biography",
  },
  teaching: {
    title: "Teaching",
    description: "Violin teaching studio of Pierce Wang: approach, location, fees and policies.",
    path: "/teaching",
  },
  resume: {
    title: "Resume",
    description: "Resume of violinist Pierce Wang.",
    path: "/resume",
  },
  paganini: {
    title: "Paganini Caprices technique map",
    description:
      "Technique use across Paganini's 24 Caprices, Op. 1, scored from 0 to 10, with a selectable practice set that shows how much of each technique it covers.",
    path: "/tools/paganini",
  },
  notFound: {
    title: "Page not found",
    description: "This page does not exist on piercewang.com.",
    path: "/404",
    noindex: true,
  },
} satisfies Record<string, SeoProps>;

/** Puts the page's head tags next to its content. */
function withSeo(meta: SeoProps, element: ReactNode) {
  return (
    <>
      <Seo {...meta} />
      {element}
    </>
  );
}

export const routes: RouteRecord[] = [
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: withSeo(seo.home, <Home />) },
      { path: "events", element: withSeo(seo.events, <Events />) },
      { path: "media", element: withSeo(seo.media, <Media />) },
      { path: "repertoire", element: withSeo(seo.repertoire, <Repertoire />) },
      { path: "biography", element: withSeo(seo.biography, <Biography />) },
      { path: "teaching", element: withSeo(seo.teaching, <Teaching />) },
      { path: "resume", element: withSeo(seo.resume, <Resume />) },
      { path: "tools/paganini", element: withSeo(seo.paganini, <Paganini />) },
      { path: "*", element: withSeo(seo.notFound, <NotFound />) },
    ],
  },
];
