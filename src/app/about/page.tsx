"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import MetricCardTwo from '@/components/sections/metrics/MetricCardTwo';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import TestimonialAboutCard from '@/components/sections/about/TestimonialAboutCard';
import { Sparkles } from "lucide-react";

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

  <div id="about-section" data-section="about-section">
      <TestimonialAboutCard
      useInvertedBackground={false}
      tag="FCA Teknoloji Hakkında"
      tagAnimation="opacity"
      title="Geleceğin İş Yerlerini Şekillendiriyoruz"
      description="FCA Teknoloji, 20 yılı aşkın tecrübesiyle Türkiye'nin önde gelen kurumsal teknoloji sağlayıcılarından biridir."
      subdescription="Video konferans, IP telefon, UC kulaklık ve akıllı ofis çözümlerinde uzman ekibimizle, iş ortaklarımızın dijital dönüşüm yolculuğunda yanınızdayız."
      icon={Sparkles}
      imageSrc="http://img.b2bpic.net/free-photo/corporate-building-with-empty-room_23-2148727503.jpg"
      imageAlt="Modern corporate office environment"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="metrics-section" data-section="metrics-section">
      <MetricCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      metrics={[
        {
          id: "1",
          value: "1000+",
          description: "Memnun Kurumsal Müşteri",
        },
        {
          id: "2",
          value: "20+",
          description: "Yıllık Sektör Tecrübesi",
        },
        {
          id: "3",
          value: "99%",
          description: "Proje Tamamlama Oranı",
        },
        {
          id: "4",
          value: "150+",
          description: "Uzman Sertifikalı Ekip",
        },
        {
          id: "5",
          value: "50+",
          description: "Sektörel Ödül ve Sertifika",
        },
      ]}
      title="Başarı Rakamlarımız"
      description="FCA Teknoloji olarak, kurulduğumuz günden bu yana elde ettiğimiz gurur verici başarılar."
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
