import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Open_Sans } from "next/font/google";



export const metadata: Metadata = {
  title: 'FCA Teknoloji | Kurumsal İletişim ve Akıllı Ofis Çözümleri',
  description: 'FCA Teknoloji, Türkiye\'nin önde gelen kurumsal teknoloji sağlayıcısıdır. Video konferans, IP telefon, UC headset, akıllı ofis ve IoT çözümlerimizle işletmenizin dijital dönüşümüne liderlik ediyoruz.',
  keywords: ["FCA Teknoloji, video konferans, IP telefon, UC headset, akıllı ofis, IoT çözümleri, kurumsal iletişim, teknoloji, Türkiye, e-ticaret, Shopify, Logitech, Yealink, Poly, Cisco"],
  openGraph: {
    "title": "FCA Teknoloji | Kurumsal İletişim ve Akıllı Ofis Çözümleri",
    "description": "FCA Teknoloji, Türkiye'nin önde gelen kurumsal teknoloji sağlayıcısıdır. Video konferans, IP telefon, UC headset, akıllı ofis ve IoT çözümlerimizle işletmenizin dijital dönüşümüne liderlik ediyoruz.",
    "url": "https://www.fcateknoloji.com.tr",
    "siteName": "FCA Teknoloji",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/multiethnic-business-leaders-engaged-web-video-conference-office-lobby-exchanging-strategy_482257-132125.jpg",
        "alt": "Modern meeting room with video conferencing"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "FCA Teknoloji | Kurumsal İletişim ve Akıllı Ofis Çözümleri",
    "description": "FCA Teknoloji, Türkiye'nin önde gelen kurumsal teknoloji sağlayıcısıdır. Video konferans, IP telefon, UC headset, akıllı ofis ve IoT çözümlerimizle işletmenizin dijital dönüşümüne liderlik ediyoruz.",
    "images": [
      "http://img.b2bpic.net/free-photo/multiethnic-business-leaders-engaged-web-video-conference-office-lobby-exchanging-strategy_482257-132125.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});
const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${inter.variable} ${openSans.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
