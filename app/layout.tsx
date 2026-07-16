import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  const imageUrl = `${protocol}://${host}/og.png`;

  return {
    title: "Pusula Akademi | YKS Öğrenci Takip ve Dershane Portalı",
    description: "Kişiye özel YKS ders programı, deneme sonuçları, çalışma takibi ve öğrenci, öğretmen, veli, yönetici panelleri.",
    openGraph: {
      title: "Pusula Akademi | YKS yolculuğun, tek merkezde.",
      description: "Kişiye özel program, deneme analizi ve akademik takip platformu.",
      type: "website",
      images: [{ url: imageUrl, width: 1200, height: 630, alt: "Pusula Akademi YKS portalı" }],
    },
    twitter: {
      card: "summary_large_image",
      title: "Pusula Akademi",
      description: "YKS yolculuğun, tek merkezde.",
      images: [imageUrl],
    },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="tr"><body>{children}</body></html>;
}
