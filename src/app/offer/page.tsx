"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import TestimonialAboutCard from '@/components/sections/about/TestimonialAboutCard';
import { ShieldCheck } from "lucide-react";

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

  <div id="offer-request-form" data-section="offer-request-form">
      <ContactCTA
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Kurumsal Teklif Talebi"
      tagAnimation="opacity"
      title="Projeniz İçin Özel Teklif Alın"
      description="Büyük ölçekli projeleriniz veya özel çözümleriniz için FCA Teknoloji'den rekabetçi bir teklif alın. İhtiyaçlarınızı belirtin."
      buttons={[
        {
          text: "Teklifi Gönder",
        },
      ]}
      buttonAnimation="opacity"
    />
  </div>

  <div id="brief-about-section" data-section="brief-about-section">
      <TestimonialAboutCard
      useInvertedBackground={false}
      tag="FCA Teknoloji Hakkında"
      tagAnimation="opacity"
      title="Kurumsal Çözüm Ortağınız"
      description="FCA Teknoloji olarak, her ölçekten işletmeye özel, anahtar teslim teknoloji çözümleri sunuyoruz."
      subdescription="Yenilikçi yaklaşımımız, müşteri odaklı hizmet anlayışımız ve geniş ürün portföyümüzle sektörde fark yaratıyoruz."
      icon={ShieldCheck}
      imageSrc="http://img.b2bpic.net/free-photo/standard-quality-control-collage_23-2149631016.jpg"
      imageAlt="FCA Teknoloji corporate partner"
      mediaAnimation="slide-up"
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
