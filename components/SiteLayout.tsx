import "@/app/globals.css";
import type { Locale } from "@/data/siteMetadata";
import BrandLogos from "./BrandLogos";
import SiteHeader from "./SiteHeader";

export default function SiteLayout({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return (
    <html lang={locale}>
      <body className="bg-black text-white">
        <SiteHeader />
        <main>{children}</main>
        <footer className="mt-20 border-t border-white/10">
          <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-6 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
            <div>
              © {new Date().getFullYear()} Advanced Materials & Strength Evaluation Lab.
              All rights reserved.<br />
              Designed &amp; Developed by Chanui Park.
            </div>
            <BrandLogos />
          </div>
        </footer>
      </body>
    </html>
  );
}
