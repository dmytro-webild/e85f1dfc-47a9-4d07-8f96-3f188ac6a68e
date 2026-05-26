"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';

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

  <div id="technical-support-faq" data-section="technical-support-faq">
      <FaqSplitText
      useInvertedBackground={false}
      faqs={[
        {
          id: "1",
          title: "Kurulum hizmeti veriyor musunuz?",
          content: "Evet, tüm kurumsal çözümlerimiz için profesyonel kurulum ve entegrasyon hizmetleri sunmaktayız.",
        },
        {
          id: "2",
          title: "Garanti süreci nasıl işler?",
          content: "Satın aldığınız ürünler marka garantisi altındadır. Garanti süreçleri ve koşulları için destek ekibimizle iletişime geçebilirsiniz.",
        },
        {
          id: "3",
          title: "Uzaktan destek sağlıyor musunuz?",
          content: "Evet, birçok teknik sorun için uzaktan bağlantı ve destek hizmeti sunarak hızlı çözümler sağlıyoruz.",
        },
        {
          id: "4",
          title: "Yedek parça temini sağlıyor musunuz?",
          content: "Evet, yetkili distribütör olarak, sattığımız ürünler için orijinal yedek parça temini ve değişimi hizmeti sunmaktayız.",
        },
        {
          id: "5",
          title: "Sözleşmeli bakım hizmetiniz var mı?",
          content: "Kurumsal müşterilerimize özel, düzenli bakım ve onarım hizmetleri sunan esnek sözleşmeli paketlerimiz bulunmaktadır.",
        },
      ]}
      sideTitle="Teknik Destek Sıkça Sorulan Sorular"
      sideDescription="Ürünlerimizin kurulumu, kullanımı ve sorun giderme adımları hakkında detaylı bilgilere ulaşın."
      faqsAnimation="slide-up"
      textPosition="left"
    />
  </div>

  <div id="direct-support-contact" data-section="direct-support-contact">
      <ContactCTA
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Destek Hattı"
      tagAnimation="opacity"
      title="Doğrudan Destek İçin Bize Ulaşın"
      description="Sorularınız veya teknik yardım talepleriniz için uzman ekibimize ulaşabilirsiniz. Hızlı ve etkili çözümler sunuyoruz."
      buttons={[
        {
          text: "Destek Talebi Oluştur",
          href: "/contact",
        },
      ]}
      buttonAnimation="opacity"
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
