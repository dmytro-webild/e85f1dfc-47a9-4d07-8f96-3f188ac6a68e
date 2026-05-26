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

  <div id="contact-page-form" data-section="contact-page-form">
      <ContactCTA
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Bize Ulaşın"
      tagAnimation="opacity"
      title="Teklif Talebi ve Destek İçin"
      description="Kurumsal çözümlerimiz hakkında bilgi almak, teklif istemek veya destek almak için aşağıdaki formu doldurun."
      buttons={[
        {
          text: "Mesaj Gönder",
          href: "/contact",
        },
      ]}
      buttonAnimation="opacity"
    />
  </div>

  <div id="general-contact-faq" data-section="general-contact-faq">
      <FaqSplitText
      useInvertedBackground={false}
      faqs={[
        {
          id: "1",
          title: "Çalışma saatleriniz nedir?",
          content: "Hafta içi 09:00 - 18:00 saatleri arasında hizmet vermekteyiz. Destek talepleri için 7/24 online formumuzu kullanabilirsiniz.",
        },
        {
          id: "2",
          title: "Hangi şehirlerde hizmet veriyorsunuz?",
          content: "Türkiye genelinde tüm şehirlerde satış, kurulum ve teknik destek hizmetleri sunmaktayız.",
        },
        {
          id: "3",
          title: "Ödeme seçenekleriniz nelerdir?",
          content: "Kurumsal müşterilerimize özel ödeme planları ve seçenekleri sunmaktayız. Detaylı bilgi için lütfen satış ekibimizle iletişime geçin.",
        },
        {
          id: "4",
          title: "FCA Teknoloji'nin showroom'u var mı?",
          content: "Maalesef fiziksel bir showroom'umuz bulunmamaktadır. Ancak ürün demoları için online toplantılar veya özel sunumlar düzenleyebiliriz.",
        },
        {
          id: "5",
          title: "Bayilik başvurusu yapabilir miyim?",
          content: "Bayilik ve iş ortaklığı programlarımız hakkında bilgi almak için lütfen 'İş Ortaklığı' sayfamızı ziyaret edin veya doğrudan bizimle iletişime geçin.",
        },
      ]}
      sideTitle="Sıkça Sorulan Sorular"
      sideDescription="İletişim kanallarımız, çalışma saatlerimiz ve genel konular hakkında merak ettikleriniz."
      faqsAnimation="slide-up"
      textPosition="left"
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
