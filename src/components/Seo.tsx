import { Head } from "vite-react-ssg";

export const SITE_URL = "https://piercewang.com";
const SITE_NAME = "Pierce Wang";

export interface SeoProps {
  /** Page title. Omit it on the home page to use the site title. */
  title?: string;
  description: string;
  /** Route path, e.g. "/events". */
  path: string;
  /** Keep the page out of search results (used for the 404 page). */
  noindex?: boolean;
}

/**
 * Per-page title, description, canonical URL and Open Graph / Twitter tags.
 * vite-react-ssg writes these into each prerendered HTML file, so link previews work without JavaScript.
 */
export default function Seo({ title, description, path, noindex }: SeoProps) {
  const fullTitle = title ? `${title} · ${SITE_NAME}` : `${SITE_NAME}, violinist`;
  const url = `${SITE_URL}${path}`;
  return (
    <Head>
      <meta charSet="utf-8" />
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {!noindex && <link rel="canonical" href={url} />}
      {noindex && <meta name="robots" content="noindex" />}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={`${SITE_URL}/og.jpg`} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta name="twitter:card" content="summary_large_image" />
    </Head>
  );
}
