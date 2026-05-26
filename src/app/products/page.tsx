"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import PricingCardEight from '@/components/sections/pricing/PricingCardEight';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import { Award, Lightbulb, ShieldCheck, Star, TrendingUp } from "lucide-react";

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

  <div id="product-catalog" data-section="product-catalog">
      <ProductCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "prod-1",
          name: "Poly Studio X50",
          price: "Teklif Alın",
          imageSrc: "http://img.b2bpic.net/free-photo/manager-rd-company-specialist-office-building-solar-powered-prototype_482257-130204.jpg",
          imageAlt: "Poly Studio X50 Video Bar",
        },
        {
          id: "prod-2",
          name: "Yealink VP59 IP Telefon",
          price: "Teklif Alın",
          imageSrc: "http://img.b2bpic.net/free-photo/male-doctor-sitting-his-office-communicating-with-someone-phone_637285-5208.jpg",
          imageAlt: "Yealink VP59 IP Telefon",
        },
        {
          id: "prod-3",
          name: "Jabra Evolve2 85 UC Kulaklık",
          price: "Teklif Alın",
          imageSrc: "http://img.b2bpic.net/free-photo/snoopy-senior-man-with-thick-gray-beard-posing-isolated-with-his-attractive-nosy-blonde-wife-holding-hands-ear-trying-overhear-private-conversation-secret-curious-news-eavesdropping_343059-2386.jpg",
          imageAlt: "Jabra Evolve2 85 UC Kulaklık",
        },
        {
          id: "prod-4",
          name: "Akıllı Ofis Sensör Kiti",
          price: "Teklif Alın",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-with-chronic-disability-talking-online-videocall-meeting-with-man-internet-teleconference-female-wheelchair-user-with-health-condition-using-remote-videoconference-telework-chat_482257-44026.jpg",
          imageAlt: "Akıllı Ofis Sensör Kiti",
        },
        {
          id: "prod-5",
          name: "Cisco Catalyst 9300 Switch",
          price: "Teklif Alın",
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-hand-touching-speakers_23-2149625146.jpg",
          imageAlt: "Cisco Catalyst 9300 Switch",
        },
        {
          id: "prod-6",
          name: "Logitech Tap Room System",
          price: "Teklif Alın",
          imageSrc: "http://img.b2bpic.net/free-photo/online-communication-connection-networking-icon_53876-13770.jpg",
          imageAlt: "Logitech Tap Room System",
        },
      ]}
      title="Tüm Ürünlerimiz"
      description="Kurumsal iletişim ve akıllı ofis teknolojilerinde geniş ürün yelpazemizi keşfedin. İhtiyacınız olan her şey burada."
    />
  </div>

  <div id="pricing-plans" data-section="pricing-plans">
      <PricingCardEight
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      plans={[
        {
          id: "basic",
          badge: "Başlangıç",
          badgeIcon: Star,
          price: "Teklif Alın",
          subtitle: "Küçük ve Orta Ölçekli İşletmeler İçin",
          buttons: [
            {
              text: "Detaylı Bilgi",
              href: "/offer",
            },
          ],
          features: [
            "Temel Video Konferans Paketi",
            "5 IP Telefon Desteği",
            "Standart Kurulum",
          ],
        },
        {
          id: "pro",
          badge: "Popüler",
          badgeIcon: Award,
          price: "Teklif Alın",
          subtitle: "Büyüyen İşletmeler İçin İdeal",
          buttons: [
            {
              text: "Detaylı Bilgi",
              href: "/offer",
            },
          ],
          features: [
            "Gelişmiş Video Konferans Paketi",
            "20 IP Telefon Desteği",
            "Akıllı Ofis Entegrasyonu (Seçili Özellikler)",
            "Uzman Kurulum ve Eğitim",
          ],
        },
        {
          id: "enterprise",
          badge: "Kurumsal",
          badgeIcon: ShieldCheck,
          price: "Teklif Alın",
          subtitle: "Büyük Ölçekli ve Özel Projeler İçin",
          buttons: [
            {
              text: "Detaylı Bilgi",
              href: "/offer",
            },
          ],
          features: [
            "Özelleştirilebilir Tüm Çözümler",
            "Sınırsız IP Telefon/Cihaz Desteği",
            "Kapsamlı IoT Entegrasyonu",
            "7/24 Öncelikli Teknik Destek",
            "Proje Yönetimi ve Anahtar Teslim Çözüm",
          ],
        },
        {
          id: "special-project",
          badge: "Özel Proje",
          badgeIcon: Lightbulb,
          price: "Görüşme Sonrası",
          subtitle: "Büyük ve Karmaşık Projeler",
          buttons: [
            {
              text: "Teklif Alın",
              href: "/offer",
            },
          ],
          features: [
            "Tamamen Kişiselleştirilmiş Çözümler",
            "Özel Proje Yöneticisi Ataması",
            "Yerinde Destek ve Entegrasyon",
            "Devamlı Danışmanlık Hizmetleri",
          ],
        },
        {
          id: "growth",
          badge: "Gelişim",
          badgeIcon: TrendingUp,
          price: "Teklif Alın",
          subtitle: "Orta Ölçekli Büyüme",
          buttons: [
            {
              text: "Detaylı Bilgi",
              href: "/offer",
            },
          ],
          features: [
            "Genişletilmiş Video Konferans",
            "30 IP Telefon Desteği",
            "Gelişmiş IoT Entegrasyonu",
            "Öncelikli Kurulum ve Bakım",
          ],
        },
      ]}
      title="Kurumsal Çözüm Paketleri"
      description="İşletmenizin ölçeğine ve ihtiyacına göre tasarlanmış özel çözüm paketlerimizi inceleyin."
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
