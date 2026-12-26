import type { Metadata } from "next";

/** Project-site origin, including the GitHub Pages base path. */
export const siteUrl = "https://attenasafari.github.io/atena-safari-portfolio";

/** Existing case image already shipped on the site. */
const ogImage = "/cases/achareh-customer-home/after-home-categories.png";

export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const canonical = path.endsWith("/") ? path : `${path}/`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: "Atena Safari",
      type: "website",
      locale: "en_US",
      images: [
        {
          url: ogImage,
          alt: "Achareh customer home, from Atena Safari’s portfolio",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}
