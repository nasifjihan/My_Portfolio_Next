import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import ScrollToTop from "@/components/ScrollToTop";
import { profileLinks } from "@/content/site";
import { getSiteSettings } from "@/lib/payload";
import "../globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSiteSettings();
  const url = site.url || "http://localhost:3000";
  const title = `${site.name} — ${site.role}`;

  return {
    metadataBase: new URL(url),
    title: {
      default: title,
      template: `%s | ${site.name}`,
    },
    description: site.description,
    applicationName: `${site.name} Portfolio`,
    authors: [{ name: site.name, url }],
    creator: site.name,
    keywords: [
      "Nasif Jihan",
      "MERN Stack Developer",
      "React Developer",
      "Next.js Developer",
      "Frontend Developer",
      "Node.js Developer",
      "TypeScript",
      "Bangladesh",
    ],
    alternates: { canonical: "/" },
    openGraph: {
      type: "website",
      url,
      siteName: title,
      title,
      description: site.description,
      images: [
        {
          url: "/image/nasif-hero.jpeg",
          width: 1065,
          height: 1156,
          alt: site.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: site.description,
      images: ["/image/nasif-hero.jpeg"],
    },
    icons: {
      icon: "/favicon.png",
      shortcut: "/favicon.png",
      apple: "/favicon.png",
    },
    robots: { index: true, follow: true },
  };
}

export const viewport: Viewport = {
  themeColor: "#ecf0f3",
  colorScheme: "light",
};

export default async function FrontendLayout({ children }: LayoutProps<"/">) {
  const site = await getSiteSettings();
  const url = site.url || "http://localhost:3000";

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: site.jobTitle,
    description: site.description,
    url,
    email: `mailto:${site.email}`,
    telephone: site.phone,
    image: `${url}/image/nasif-hero.jpeg`,
    address: {
      "@type": "PostalAddress",
      addressLocality: site.basedIn,
      addressCountry: "BD",
    },
    worksFor: { "@type": "Organization", name: site.employer },
    sameAs: profileLinks,
    knowsAbout: [
      "React",
      "Next.js",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Tailwind CSS",
    ],
  };

  return (
    <html
      lang="en"
      className={`${poppins.variable} h-full scroll-pt-[12vh] scroll-smooth antialiased`}
    >
      <body className="flex min-h-full flex-col bg-surface text-ink">
        <Header site={site} />
        {children}
        <Footer />
        <ScrollToTop />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </body>
    </html>
  );
}
