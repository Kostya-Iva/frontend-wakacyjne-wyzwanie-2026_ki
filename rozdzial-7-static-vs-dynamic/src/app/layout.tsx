import type { Metadata } from "next";
import "./globals.css";

// TODO: Zastąp domyślne metadane konfiguracją opisującą cały serwis.
export const metadata: Metadata = {
  metadataBase: new URL("http://localhost:3000"),
  title: {
    default: "Katalog Produktów",
    template: "%s | Katalog Produktów",
  },
  description: "Publiczny katalog produktów.",
  openGraph: {
    title: "Katalog Produktów",
    description: "Publiczny katalog produktów.",
    siteName: "Katalog Produktów",
    locale: "pl_PL",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pl" className="h-full antialiased">
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
