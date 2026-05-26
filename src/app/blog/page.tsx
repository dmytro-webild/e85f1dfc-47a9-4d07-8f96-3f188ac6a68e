"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import BlogCardOne from '@/components/sections/blog/BlogCardOne';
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

  <div id="blog-posts" data-section="blog-posts">
      <BlogCardOne
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      title="En Son Teknoloji Trendleri ve Haberler"
      description="Kurumsal iletişim, akıllı ofis ve IoT dünyasındaki en güncel gelişmeleri takip edin."
      blogs={[
        {
          id: "1",
          category: "Hibrit Çalışma",
          title: "Hibrit Çalışma Modellerinde Verimliliği Artırmanın Yolları",
          excerpt: "Esnek çalışma düzenlerinin yükselişiyle birlikte, hibrit çalışma modellerinde verimliliği sürdürmek kritik hale geldi. Teknoloji nasıl yardımcı oluyor?",
          imageSrc: "http://img.b2bpic.net/free-photo/bearded-manager-videoconference-call_482257-119473.jpg",
          imageAlt: "Hibrit çalışma ortamı",
          authorName: "Ayşe Demir",
          authorAvatar: "http://img.b2bpic.net/free-photo/businessman-solving-startup-problems-with-laptop-archived-documents-looking-annual-statistics-report-find-issue-young-analyst-reviewing-papers-executive-strategy-plan_482257-65811.jpg",
          date: "22 Mayıs 2024",
        },
        {
          id: "2",
          category: "Dijital Dönüşüm",
          title: "Kurumsal Dijital Dönüşümde Başarı Faktörleri",
          excerpt: "İşletmelerin dijitalleşme sürecinde karşılaşabileceği zorluklar ve bu zorlukların üstesinden gelmek için stratejik yaklaşımlar.",
          imageSrc: "http://img.b2bpic.net/free-photo/hong-kong-aerial-night_649448-1512.jpg",
          imageAlt: "Dijital dönüşüm grafikleri",
          authorName: "Can Yılmaz",
          authorAvatar: "http://img.b2bpic.net/free-photo/african-guy-wears-trendy-wristwatch-posing-with-smile-near-beige-wall-outdoor-portrait-black-man-good-mood-standing-with-arms-crossed_197531-21794.jpg",
          date: "15 Mayıs 2024",
        },
        {
          id: "3",
          category: "Akıllı Ofis",
          title: "Akıllı Ofis Teknolojileriyle İş Yerinde İnovasyon",
          excerpt: "IoT ve AI destekli akıllı ofis çözümleri, çalışma ortamlarını nasıl daha verimli ve interaktif hale getiriyor?",
          imageSrc: "http://img.b2bpic.net/free-photo/ai-admin-runs-code-data-center_482257-85845.jpg",
          imageAlt: "Akıllı ofis kontrol paneli",
          authorName: "Elif Kaya",
          authorAvatar: "http://img.b2bpic.net/free-photo/confident-middle-aged-businesswoman-looking-camera_74855-4120.jpg",
          date: "8 Mayıs 2024",
        },
        {
          id: "4",
          category: "Siber Güvenlik",
          title: "Kurumsal İletişimde Siber Güvenliğin Önemi",
          excerpt: "Gelişen siber tehditlere karşı kurumsal iletişim sistemlerinizi nasıl koruyabilirsiniz? Temel güvenlik adımları.",
          imageSrc: "http://img.b2bpic.net/free-photo/business-people-working-internet-security_53876-71506.jpg",
          imageAlt: "Siber güvenlik ağı",
          authorName: "Emre Can",
          authorAvatar: "http://img.b2bpic.net/free-photo/front-view-portrait-beautiful-woman_23-2148317338.jpg",
          date: "1 Mayıs 2024",
        },
        {
          id: "5",
          category: "IoT Analitik",
          title: "IoT Verileriyle Operasyonel Verimliliği Artırma",
          excerpt: "Nesnelerin İnterneti'nden gelen verileri analiz ederek işletmenizin operasyonel süreçlerini nasıl optimize edebilirsiniz?",
          imageSrc: "http://img.b2bpic.net/free-photo/employee-examining-company-performance_482257-121856.jpg",
          imageAlt: "IoT veri analizi dashboard",
          authorName: "Zeynep Aksoy",
          authorAvatar: "http://img.b2bpic.net/free-photo/confident-businessman_1098-16876.jpg",
          date: "24 Nisan 2024",
        },
        {
          id: "6",
          category: "Video Konferans",
          title: "Video Konferansın Geleceği: Yapay Zeka ve Yeni Nesil Özellikler",
          excerpt: "Yapay zeka destekli video konferans sistemleri, toplantı deneyimlerini nasıl dönüştürüyor ve işletmelere neler sunuyor?",
          imageSrc: "http://img.b2bpic.net/free-photo/smiley-man-enjoying-working-from-home_23-2148806684.jpg",
          imageAlt: "Yapay zeka destekli video konferans",
          authorName: "Ayşe Demir",
          authorAvatar: "http://img.b2bpic.net/free-photo/executive-assistant-multinational-company-work-big-business-project_482257-113916.jpg",
          date: "17 Nisan 2024",
        },
      ]}
    />
  </div>

  <div id="blog-faq" data-section="blog-faq">
      <FaqSplitText
      useInvertedBackground={false}
      faqs={[
        {
          id: "1",
          title: "En son teknoloji trendleri nelerdir?",
          content: "Kurumsal iletişimde yapay zeka entegrasyonu, hibrit çalışma modelleri için gelişmiş video konferans çözümleri ve akıllı ofis IoT uygulamaları öne çıkmaktadır.",
        },
        {
          id: "2",
          title: "Dijital dönüşüm neden önemlidir?",
          content: "Dijital dönüşüm, işletmelerin operasyonel verimliliğini artırmasını, müşteri deneyimini iyileştirmesini ve rekabet avantajı elde etmesini sağlar.",
        },
        {
          id: "3",
          title: "IoT çözümleri hangi faydaları sağlar?",
          content: "IoT çözümleri, enerji yönetimi, uzaktan izleme, verimlilik artışı ve güvenliği iyileştirme gibi birçok fayda sunar.",
        },
        {
          id: "4",
          title: "Siber güvenlikte nelere dikkat etmeliyim?",
          content: "Kurumsal verilerinizi korumak için güçlü şifreler kullanmalı, iki faktörlü kimlik doğrulamayı etkinleştirmeli ve düzenli güvenlik güncellemeleri yapmalısınız.",
        },
        {
          id: "5",
          title: "Video konferans için hangi donanımlar gereklidir?",
          content: "Yüksek kaliteli bir kamera, mikrofon, hoparlör ve stabil bir internet bağlantısı video konferans deneyiminizin sorunsuz olması için temel gereksinimlerdir.",
        },
      ]}
      sideTitle="Sıkça Sorulan Sorular"
      sideDescription="Teknoloji çözümlerimiz ve sektördeki yeniliklerle ilgili merak ettikleriniz."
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
