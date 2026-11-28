import type { RouteRecord } from "vite-react-ssg";
import Layout from "./components/Layout";
import Biography from "./pages/Biography";
import Events from "./pages/Events";
import Home from "./pages/Home";
import Media from "./pages/Media";
import NotFound from "./pages/NotFound";
import Repertoire from "./pages/Repertoire";
import Resume from "./pages/Resume";
import Teaching from "./pages/Teaching";

export const routes: RouteRecord[] = [
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "events", element: <Events /> },
      { path: "media", element: <Media /> },
      { path: "repertoire", element: <Repertoire /> },
      { path: "biography", element: <Biography /> },
      { path: "teaching", element: <Teaching /> },
      { path: "resume", element: <Resume /> },
      { path: "*", element: <NotFound /> },
    ],
  },
];
