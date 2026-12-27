import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { collectedHead } from "@/lib/headCollector";

interface PageMetaProps {
  title: string;
  description: string;
}

const PageMeta = ({ title, description }: PageMetaProps) => {
  const { pathname } = useLocation();

  // Tijdens de build is er geen browser: bewaar de gegevens voor de vooraf opgebouwde HTML.
  if (typeof document === "undefined") {
    collectedHead.current = { title, description, pathname };
  }

  useEffect(() => {
    document.title = title;

    const setMeta = (name: string, content: string, isProperty = false) => {
      const attr = isProperty ? "property" : "name";
      let el = document.querySelector(`meta[${attr}="${name}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, name);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    setMeta("description", description);
    setMeta("og:title", title, true);
    setMeta("og:description", description, true);
    setMeta("og:type", "website", true);
    setMeta("og:url", `https://www.automobieltaxaties.nl${pathname}`, true);
    setMeta("og:site_name", "Automobiel Taxaties", true);
    setMeta("og:locale", "nl_NL", true);
    setMeta("og:image", "https://www.automobieltaxaties.nl/og-image.jpg", true);
    setMeta("og:image:width", "1200", true);
    setMeta("og:image:height", "630", true);
    setMeta("og:image:type", "image/jpeg", true);
    setMeta("og:image:alt", "Automobiel Taxaties, erkend taxatiebureau", true);
    setMeta("twitter:image", "https://www.automobieltaxaties.nl/og-image.jpg");

    // Canonical URL
    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", `https://www.automobieltaxaties.nl${pathname}`);

    return () => {
      document.title = "Automobiel Taxaties, Erkend taxatiebureau";
      canonical?.remove();
    };
  }, [title, description, pathname]);

  return null;
};

export default PageMeta;
