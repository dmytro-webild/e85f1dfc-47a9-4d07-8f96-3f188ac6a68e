"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FeatureCardTwentyEight from '@/components/sections/feature/FeatureCardTwentyEight';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import TestimonialCardFifteen from '@/components/sections/testimonial/TestimonialCardFifteen';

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

  <div id="solutions-overview" data-section="solutions-overview">
      <FeatureCardTwentyEight
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          id: "1",
          title: "Video Konferans Sistemleri",
          subtitle: "Kesintisiz ve yüksek kaliteli online toplantılar",
          category: "İletişim",
          value: "Hibrit Çalışma",
        },
        {
          id: "2",
          title: "IP Telefon Sistemleri",
          subtitle: "Modern ve güvenilir kurumsal telefon çözümleri",
          category: "Telefoni",
          value: "VoIP",
        },
        {
          id: "3",
          title: "UC Kulaklık Çözümleri",
          subtitle: "Profesyonel ses kalitesi ve konfor",
          category: "Donanım",
          value: "Konfor",
        },
        {
          id: "4",
          title: "Akıllı Ofis Teknolojileri",
          subtitle: "Verimli ve sürdürülebilir çalışma alanları",
          category: "Otomasyon",
          value: "IoT",
        },
        {
          id: "5",
          title: "IoT Çözümleri",
          subtitle: "Operasyonel verimlilik ve enerji yönetimi",
          category: "İnovasyon",
          value: "Sensörler",
        },
        {
          id: "6",
          title: "Kurumsal İletişim Sistemleri",
          subtitle: "Entegre ve güvenli platformlar",
          category: "Platform",
          value: "Merkezi",
        },
      ]}
      title="Kurumsal Çözümlerimiz"
      description="İşletmenizin dijital dönüşüm yolculuğunda yanınızdayız. Geniş çözüm portföyümüzle verimliliğinizi artırın."
    />
  </div>

  <div id="solution-testimonials" data-section="solution-testimonials">
      <TestimonialCardFifteen
      useInvertedBackground={false}
      testimonial="FCA Teknoloji'nin entegre akıllı ofis çözümleri sayesinde operasyonel maliyetlerimizde %20 azalma sağladık ve çalışan verimliliğimiz arttı. Gerçekten fark yarattılar."
      rating={5}
      author="Can Demir, Operasyon Müdürü - Büyük Holding"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/concentrated-worker-using-his-tablet_1134-570.jpg",
          alt: "Can Demir",
        },
        {
          src: "http://img.b2bpic.net/free-photo/serious-woman-holding-phone-tablet-hands_1262-19394.jpg",
          alt: "Pınar Yılmaz",
        },
        {
          src: "http://img.b2bpic.net/free-photo/businessman-wearing-coat_1098-3778.jpg",
          alt: "Barış Öztürk",
        },
        {
          src: "http://img.b2bpic.net/free-photo/young-businesswoman-portrait-office_1262-1506.jpg",
          alt: "Deniz Akın",
        },
        {
          src: "http://img.b2bpic.net/free-photo/side-view-business-man-outdoor_23-2148479550.jpg",
          alt: "Mert Sönmez",
        },
      ]}
      ratingAnimation="blur-reveal"
      avatarsAnimation="blur-reveal"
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
