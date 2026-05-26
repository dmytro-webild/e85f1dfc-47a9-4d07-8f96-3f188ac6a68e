"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FeatureCardTwentyEight from '@/components/sections/feature/FeatureCardTwentyEight';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="bounce-effect"
        defaultTextAnimation="entrance-slide"
        borderRadius="pill"
        contentWidth="small"
        sizing="large"
        background="aurora"
        cardStyle="layered-gradient"
        primaryButtonStyle="radial-glow"
        secondaryButtonStyle="layered"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Ana Sayfa",
          id: "/",
        },
        {
          name: "Hakkımızda",
          id: "/about",
        },
        {
          name: "Ürünler",
          id: "/products",
        },
        {
          name: "Markalar",
          id: "/brands",
        },
        {
          name: "Çözümler",
          id: "/solutions",
        },
        {
          name: "Blog",
          id: "/blog",
        },
        {
          name: "İletişim",
          id: "/contact",
        },
        {
          name: "Teknik Destek",
          id: "/support",
        },
        {
          name: "Teklif Al",
          id: "/offer",
        },
      ]}
      logoSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=sm57ya"
      logoAlt="FCA Teknoloji Logo"
      brandName="FCA Teknoloji"
      bottomLeftText="Kurumsal İletişim Çözümleri"
      bottomRightText="bilgi@fcateknoloji.com.tr"
    />
  </div>

  <div id="brand-showcase" data-section="brand-showcase">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "Logitech",
        "Yealink",
        "Poly",
        "Jabra",
        "Cisco",
        "HP Poly",
        "Microsoft",
      ]}
      title="Temsil Ettiğimiz Markalar"
      description="Sektörün en prestijli ve güvenilir markalarının Türkiye'deki yetkili distribütörü ve çözüm ortağıyız."
      speed={40}
    />
  </div>

  <div id="brand-solutions" data-section="brand-solutions">
      <FeatureCardTwentyEight
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          id: "1",
          title: "Logitech Çözümleri",
          subtitle: "Kapsamlı Video Konferans Sistemleri",
          category: "Logitech",
          value: "Video",
        },
        {
          id: "2",
          title: "Yealink Entegrasyonları",
          subtitle: "IP Telefon ve UC Cihazları",
          category: "Yealink",
          value: "İletişim",
        },
        {
          id: "3",
          title: "Cisco Kurumsal Ürünler",
          subtitle: "Ağ ve Güvenlik Altyapısı",
          category: "Cisco",
          value: "Altyapı",
        },
        {
          id: "4",
          title: "Poly Entegrasyonları",
          subtitle: "Yüksek Kaliteli Ses ve Görüntü Çözümleri",
          category: "Poly",
          value: "Görüntü",
        },
        {
          id: "5",
          title: "Jabra Çözümleri",
          subtitle: "Profesyonel UC Kulaklıklar ve Konferans Cihazları",
          category: "Jabra",
          value: "Ses",
        },
      ]}
      title="Markalarımızla Çözümler"
      description="Her markanın benzersiz teknolojilerini kullanarak, işletmenize özel entegre çözümler geliştiriyoruz."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=sm57ya"
      logoAlt="FCA Teknoloji Logo"
      logoText="FCA Teknoloji"
      leftLink={{
        text: "Gizlilik Politikası",
        href: "/privacy",
      }}
      rightLink={{
        text: "Çerez Politikası",
        href: "/cookies",
      }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
