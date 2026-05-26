"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FeatureCardTwentyEight from '@/components/sections/feature/FeatureCardTwentyEight';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroSplitDualMedia from '@/components/sections/hero/HeroSplitDualMedia';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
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

  <div id="hero" data-section="hero">
      <HeroSplitDualMedia
      background={{
        variant: "plain",
      }}
      title="Yeni Nesil Kurumsal İletişim Çözümleri"
      description="FCA Teknoloji, modern iş yerleri için video konferans sistemleri, IP telefonlar ve akıllı ofis teknolojilerinde lider çözümler sunar. İş birliğinizi optimize edin."
      tag="Kurumsal İletişimde Lider"
      tagAnimation="opacity"
      buttons={[
        {
          text: "Ürünleri İncele",
          href: "/products",
        },
        {
          text: "Teklif Al",
          href: "/offer",
        },
      ]}
      buttonAnimation="opacity"
      mediaItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/multiethnic-business-leaders-engaged-web-video-conference-office-lobby-exchanging-strategy_482257-132125.jpg",
          imageAlt: "Modern meeting room with video conferencing",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/high-tech-clinical-environment-with-pc-displays-showing-healthcare-software_482257-124292.jpg",
          imageAlt: "Close-up of video conferencing device",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/diverse-people-discussing-marketing-statistics-online-videocall-meeting-conference-working-time-company-strategy-startup-office-remote-employees-preparing-investment-graph_482257-66467.jpg",
          imageAlt: "Diverse people discussing marketing statistics during online videocall meeting conference, working over time at company strategy in startup office. Remote employees preparing investment graph",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/general-director-reviewing-data-analytics-with-her-team-successful-development-plan_482257-118674.jpg",
          imageAlt: "General director reviewing data analytics with her team for successful development plan",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/accountant-busy-modern-startup-agency-imputing-financial-figures-pc_482257-126653.jpg",
          imageAlt: "Accountant in busy modern startup agency imputing financial figures on PC",
        },
      ]}
      mediaAnimation="slide-up"
      rating={5}
      ratingText="5.0 Yıldız Kurumsal Memnuniyet"
    />
  </div>

  <div id="featured-categories" data-section="featured-categories">
      <ProductCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "1",
          name: "Video Konferans Sistemleri",
          price: "Fiyat Teklif Alın",
          imageSrc: "http://img.b2bpic.net/free-photo/happy-woman-talking-with-her-father-video-call-using-tablet-computer_482257-19679.jpg",
          imageAlt: "Video Konferans Sistemleri",
        },
        {
          id: "2",
          name: "IP Telefonlar",
          price: "Fiyat Teklif Alın",
          imageSrc: "http://img.b2bpic.net/free-photo/happy-grey-haired-businesswoman-talking-with-colleague-phone-professional-confident-manager-chatting-smiling-working-computer-business-workplace-communication-concept_74855-11805.jpg",
          imageAlt: "IP Telefonlar",
        },
        {
          id: "3",
          name: "UC Kulaklıklar",
          price: "Fiyat Teklif Alın",
          imageSrc: "http://img.b2bpic.net/free-photo/unpleased-young-bald-call-center-man-wearing-headset-sitting-desk-with-work-tools-holding-clipboard-isolated-white-background_141793-84761.jpg",
          imageAlt: "UC Kulaklıklar",
        },
        {
          id: "4",
          name: "IoT Çözümleri",
          price: "Fiyat Teklif Alın",
          imageSrc: "http://img.b2bpic.net/free-photo/person-home-working-late-night_23-2150064929.jpg",
          imageAlt: "IoT Çözümleri",
        },
        {
          id: "5",
          name: "Aksesuarlar",
          price: "Fiyat Teklif Alın",
          imageSrc: "http://img.b2bpic.net/free-photo/minimalist-tech-setup-with-nvme-ssd_58702-17245.jpg",
          imageAlt: "Aksesuarlar",
        },
        {
          id: "6",
          name: "Kurumsal İletişim Sistemleri",
          price: "Fiyat Teklif Alın",
          imageSrc: "http://img.b2bpic.net/free-photo/data-center-coworkers-doing-yearly-maintenance-using-laptop-tablet_482257-115389.jpg",
          imageAlt: "Kurumsal İletişim Sistemleri",
        },
      ]}
      title="Öne Çıkan Ürün Kategorileri"
      description="İşletmenizin ihtiyaçlarına özel, en güncel teknoloji çözümlerini keşfedin."
    />
  </div>

  <div id="featured-brands" data-section="featured-brands">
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
      title="Güvendiğiniz Markalarla İş Ortaklığı"
      description="Logitech, Yealink, Poly, Jabra, Cisco ve HP Poly gibi sektör lideri markaların Türkiye'deki yetkili iş ortağıyız."
      speed={40}
    />
  </div>

  <div id="why-choose-us" data-section="why-choose-us">
      <FeatureCardTwentyEight
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          id: "1",
          title: "Hızlı Teknik Destek",
          subtitle: "Anında ve etkili çözüm",
          category: "Hizmet",
          value: "24/7",
        },
        {
          id: "2",
          title: "Kurumsal Çözüm Partneri",
          subtitle: "İşletmenize özel yaklaşımlar",
          category: "Partnerlik",
          value: "Uzmanlık",
        },
        {
          id: "3",
          title: "Orijinal Ürün Garantisi",
          subtitle: "Güvenli ve sertifikalı ürünler",
          category: "Garanti",
          value: "%100",
        },
        {
          id: "4",
          title: "Türkiye Geneli Hizmet",
          subtitle: "Her şehre özel kurulum ve destek",
          category: "Kapsam",
          value: "Ulusal",
        },
        {
          id: "5",
          title: "Proje ve Kurulum Desteği",
          subtitle: "Anahtar teslim entegrasyon",
          category: "Destek",
          value: "Kapsamlı",
        },
      ]}
      title="Neden FCA Teknoloji'yi Seçmelisiniz?"
      description="Kurumsal çözümlerde güvenilir ortağınız olarak, size özel hizmetler ve %100 orijinal ürün garantisi sunuyoruz."
    />
  </div>

  <div id="smart-meeting-room" data-section="smart-meeting-room">
      <ProductCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "1",
          name: "AI Kamera Sistemleri",
          price: "Fiyat Teklif Alın",
          imageSrc: "http://img.b2bpic.net/free-photo/shareholders-photovoltaics-plant-analyze-market-trends-videocall_482257-119817.jpg",
          imageAlt: "AI Kamera Sistemleri",
        },
        {
          id: "2",
          name: "Kablosuz Sunum Sistemleri",
          price: "Fiyat Teklif Alın",
          imageSrc: "http://img.b2bpic.net/free-photo/supervisors-saluting-workers-remote-videocall_482257-123821.jpg",
          imageAlt: "Kablosuz Sunum Sistemleri",
        },
        {
          id: "3",
          name: "Akıllı Beyaz Tahta",
          price: "Fiyat Teklif Alın",
          imageSrc: "http://img.b2bpic.net/free-photo/young-businesswoman-talking-group-colleagues-presentation-covid19-pandemic_637285-10671.jpg",
          imageAlt: "Akıllı Beyaz Tahta",
        },
        {
          id: "4",
          name: "Video Konferans Ekranları",
          price: "Fiyat Teklif Alın",
          imageSrc: "http://img.b2bpic.net/free-photo/financial-advisor-presents-detailed-stock-market-analysis-clients_482257-107526.jpg",
          imageAlt: "Video Konferans Ekranları",
        },
        {
          id: "5",
          name: "Oda Kontrol Sistemleri",
          price: "Fiyat Teklif Alın",
          imageSrc: "http://img.b2bpic.net/free-photo/doctor-giving-presentation-team-interim-doctors_107420-84782.jpg",
          imageAlt: "Oda Kontrol Sistemleri",
        },
        {
          id: "6",
          name: "Toplantı Planlama Ekranları",
          price: "Fiyat Teklif Alın",
          imageSrc: "http://img.b2bpic.net/free-photo/empty-blue-sign-posts-wall_23-2147764778.jpg",
          imageAlt: "Toplantı Planlama Ekranları",
        },
      ]}
      title="Akıllı Toplantı Odası Çözümleri"
      description="İş birliğini artıran, verimliliği yükselten yenilikçi toplantı odası teknolojileri."
    />
  </div>

  <div id="iot-solutions-section" data-section="iot-solutions-section">
      <FeatureCardTwentyEight
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          id: "1",
          title: "Akıllı Ofis Otomasyonu",
          subtitle: "Aydınlatma, ısıtma ve iklimlendirme kontrolü",
          category: "Otomasyon",
          value: "Verimli",
        },
        {
          id: "2",
          title: "Sensör Teknolojileri ve Veri Analizi",
          subtitle: "Doluluk, ortam kalitesi ve enerji tüketimi izleme",
          category: "Analiz",
          value: "Akıllı",
        },
        {
          id: "3",
          title: "Uzaktan İzleme ve Enerji Yönetimi",
          subtitle: "Maliyet tasarrufu ve sürdürülebilirlik için anlık kontrol",
          category: "Yönetim",
          value: "Sürdürülebilir",
        },
        {
          id: "4",
          title: "Güvenlik ve Erişim Kontrolü",
          subtitle: "Akıllı kilit sistemleri ve kamera entegrasyonu",
          category: "Güvenlik",
          value: "Entegre",
        },
        {
          id: "5",
          title: "Çevre Dostu Çözümler",
          subtitle: "Enerji tüketimi optimizasyonu ile karbon ayak izi azaltma",
          category: "Sürdürülebilirlik",
          value: "Çevre",
        },
      ]}
      title="Geleceğin Akıllı Ofisleri İçin IoT Çözümleri"
      description="Ofisinizi daha verimli, güvenli ve sürdürülebilir hale getiren entegre IoT teknolojileri."
    />
  </div>

  <div id="customer-logos" data-section="customer-logos">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "GlobalTech Solutions",
        "Innovate Corp",
        "EduFuture",
        "MedCare Group",
        "Cyber Security Inc.",
        "Data Analytics Pro",
        "Cloud Connect",
      ]}
      title="Referanslarımız"
      description="Sektör lideri şirketler FCA Teknoloji'ye güveniyor. Başarılı projelere imza attığımız seçkin müşteri portföyümüzle tanışın."
      speed={40}
    />
  </div>

  <div id="customer-testimonials" data-section="customer-testimonials">
      <TestimonialCardFifteen
      useInvertedBackground={false}
      testimonial="FCA Teknoloji'nin sunduğu video konferans çözümleri, uzaktan çalışma düzenimizi sorunsuz hale getirdi. Teknik destekleri de mükemmeldi."
      rating={5}
      author="Ayşe Yılmaz, CTO - Yıldız Holding"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/studio-portrait-serious-plump-male-eyeglasses-grey-background_613910-13573.jpg",
          alt: "Ayşe Yılmaz",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-fashionable-well-dressed-man-with-beard-posing-outdoors_1328-3274.jpg",
          alt: "Cem Kara",
        },
        {
          src: "http://img.b2bpic.net/free-photo/close-up-entrepreneur-with-corporate-job-looking-camera-business-office-portrait-young-man-preparing-work-planning-development-industry-with-technology-computer_482257-29387.jpg",
          alt: "Elif Kaya",
        },
        {
          src: "http://img.b2bpic.net/free-photo/high-angle-smiley-business-male_23-2148479546.jpg",
          alt: "Emre Can",
        },
        {
          src: "http://img.b2bpic.net/free-photo/smiling-young-businessman-suit-looking-camera-meeting_1163-4654.jpg",
          alt: "Zeynep Aksoy",
        },
      ]}
      ratingAnimation="blur-reveal"
      avatarsAnimation="blur-reveal"
    />
  </div>

  <div id="contact-offer-form" data-section="contact-offer-form">
      <ContactCTA
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="İhtiyaçlarınıza Özel Çözümler"
      tagAnimation="opacity"
      title="Teklif Alın veya Bizimle İletişime Geçin"
      description="Uzman ekibimiz, projenize en uygun kurumsal iletişim ve akıllı ofis çözümlerini sunmak için hazır. Detaylı bilgi ve teklif için formu doldurun."
      buttons={[
        {
          text: "Teklif Formu",
          href: "/offer",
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
