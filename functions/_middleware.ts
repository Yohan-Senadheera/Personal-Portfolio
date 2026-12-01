// Redirect pages.dev to the real domain, give each tool page its own HTML for search engines,
// and answer unknown pages with a real 404.
import { SEO, SITE, SeoPage } from "../src/content/seo";

type El = {
  setAttribute(n: string, v: string): void;
  setInnerContent(c: string, o?: { html: boolean }): void;
  append(c: string, o?: { html: boolean }): void;
};
declare const HTMLRewriter: {
  new (): {
    on(selector: string, handler: { element(el: El): void }): InstanceType<typeof HTMLRewriter>;
    transform(res: Response): Response;
  };
};

const OTHER_PAGES = new Set(["", "/index.html", "/classic", "/i-love-you", "/iloveyou", "/love"]);

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const link = (href: string, text: string) => `<a style="color:#8fb3ff" href="${href}">${esc(text)}</a>`;

function body(path: string, page: SeoPage): string {
  const others = Object.entries(SEO)
    .filter(([p]) => p !== path && p !== "/tools")
    .map(([p, o]) => `<li>${link(p, o.name)}: ${esc(o.description)}</li>`)
    .join("");
  const faq = page.faq.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join("");
  return (
    `<h1>${esc(page.h1)}</h1><p>${esc(page.intro)}</p>` +
    (faq ? `<h2>Common questions</h2>${faq}` : "") +
    `<h2>${path === "/tools" ? "Tools" : "More free tools"}</h2><ul>${others}</ul>` +
    `<p>By ${link("/", "Yohan Senadheera")}, Site Reliability &amp; DevOps Engineer · ${link("/tools", "All tools")}</p>`
  );
}

function jsonLd(path: string, page: SeoPage): string {
  const url = SITE + path;
  const author = { "@type": "Person", name: "Yohan Senadheera", url: `${SITE}/` };
  const crumbs = [
    { name: "Yohan Senadheera", item: `${SITE}/` },
    { name: "Free tools", item: `${SITE}/tools` },
    ...(path === "/tools" ? [] : [{ name: page.name, item: url }]),
  ];
  const graph: object[] = [
    {
      "@type": "BreadcrumbList",
      itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, ...c })),
    },
    page.category
      ? {
          "@type": "WebApplication",
          name: page.h1,
          url,
          description: page.description,
          applicationCategory: page.category,
          operatingSystem: "Any",
          browserRequirements: "Requires JavaScript",
          isAccessibleForFree: true,
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          author,
        }
      : { "@type": "CollectionPage", name: page.h1, url, description: page.description, author },
  ];
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
  return `<script type="application/ld+json">${json}</script>`;
}

export const onRequest = async ({ request, next }: { request: Request; next: () => Promise<Response> }) => {
  const url = new URL(request.url);
  if (url.hostname === "yohan-senadheera.pages.dev") {
    url.hostname = "yohan.is-a.dev";
    return Response.redirect(url.toString(), 301);
  }
  const res = await next();
  if (!(res.headers.get("content-type") ?? "").includes("text/html")) return res;
  const path = url.pathname.replace(/\/+$/, "");
  const page = SEO[path];
  if (!page) {
    // Verification files (/google...) and API routes keep their own status.
    const known = OTHER_PAGES.has(path) || path.startsWith("/google") || path.startsWith("/api/");
    return known || res.status !== 200 ? res : new Response(res.body, { status: 404, headers: res.headers });
  }
  const title = `${page.title} | Yohan Senadheera`;
  const canonical = SITE + path;
  const attr = (name: string, value: string) => ({ element: (el: El) => el.setAttribute(name, value) });
  return new HTMLRewriter()
    .on("title", { element: (el) => el.setInnerContent(title) })
    .on('meta[name="description"]', attr("content", page.description))
    .on('meta[property="og:title"]', attr("content", page.title))
    .on('meta[property="og:description"]', attr("content", page.description))
    .on('meta[property="og:url"]', attr("content", canonical))
    .on('meta[name="twitter:title"]', attr("content", page.title))
    .on('meta[name="twitter:description"]', attr("content", page.description))
    .on('link[rel="canonical"]', attr("href", canonical))
    .on("head", { element: (el) => el.append(jsonLd(path, page), { html: true }) })
    .on("#seo-text", { element: (el) => el.setInnerContent(body(path, page), { html: true }) })
    .transform(res);
};
