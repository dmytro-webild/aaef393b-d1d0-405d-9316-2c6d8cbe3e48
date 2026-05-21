"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureHoverPattern from '@/components/sections/feature/featureHoverPattern/FeatureHoverPattern';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroOverlayTestimonial from '@/components/sections/hero/HeroOverlayTestimonial';
import MetricCardSeven from '@/components/sections/metrics/MetricCardSeven';
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardSix from '@/components/sections/testimonial/TestimonialCardSix';
import { LineChart, Shield, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="elastic-effect"
        defaultTextAnimation="background-highlight"
        borderRadius="soft"
        contentWidth="smallMedium"
        sizing="mediumSizeLargeTitles"
        background="noise"
        cardStyle="inset"
        primaryButtonStyle="gradient"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Features",
          id: "#features",
        },
        {
          name: "Metrics",
          id: "#metrics",
        },
        {
          name: "Pricing",
          id: "#pricing",
        },
        {
          name: "Support",
          id: "#faq",
        },
      ]}
      brandName="NexBlue Crypto"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroOverlayTestimonial
      title="Institutional Grade Crypto Security"
      description="The future of high-frequency trading built on enterprise-grade infrastructure. Experience seamless performance with unparalleled depth."
      testimonials={[
        {
          name: "Alex Rivet",
          handle: "@arivet",
          testimonial: "The best infrastructure for our treasury management.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/confident-entrepreneur-satisfied-with-own-success_1163-5474.jpg",
        },
        {
          name: "Sarah Chen",
          handle: "@schen",
          testimonial: "Low latency is unmatched. True market leaders.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/asia-businesswoman-social-distancing-new-normal-virus-prevention-looking-camera-presentation-colleague-about-plan-video-call-while-work-office-night_7861-3197.jpg",
        },
        {
          name: "Markus Volt",
          handle: "@mvolt",
          testimonial: "Security audits passed with flying colors. A++.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/futuristic-technology-hologram_23-2151917438.jpg",
        },
        {
          name: "Elena Ross",
          handle: "@eross",
          testimonial: "Finally a platform that feels like real finance.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/modern-businessman-uses-digital-graphs-analytics-improve-finance-models_482257-126516.jpg",
        },
        {
          name: "David Wu",
          handle: "@dwu",
          testimonial: "Total transparency and incredible execution.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/cheerful-attractive-businesswoman-crossing-arms_1262-4724.jpg",
        },
      ]}
      buttons={[
        {
          text: "Get Started",
          href: "#contact",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/3d-render-modern-technology-background-with-digital-particles-design_1048-15444.jpg"
      imageAlt="Crypto Dashboard Background"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/smiling-middle-aged-business-leader-window_1262-5674.jpg",
          alt: "Business leader portrait 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/confident-middle-aged-businesswoman_74855-1573.jpg",
          alt: "Business leader portrait 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/closeup-happy-middle-aged-business-leader_1262-4823.jpg",
          alt: "Business leader portrait 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/positive-middle-aged-business-leader-window_1262-5388.jpg",
          alt: "Business leader portrait 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/young-asian-caucasian-adult-creative-partnets-working-with-new-project-discussion-brainstorm-office-day-timemeeting-designer-partners-conversation-with-focus-concentrate_609648-2133.jpg",
          alt: "Business leader portrait 5",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <MetricSplitMediaAbout
      useInvertedBackground={true}
      title="Decades of Financial Expertise"
      description="We bridge the gap between traditional finance and decentralized innovation."
      metrics={[
        {
          value: "99.9%",
          title: "Uptime",
        },
        {
          value: "1.2s",
          title: "Avg Latency",
        },
        {
          value: "$5B+",
          title: "AUM Managed",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/3d-rendering-blockchain-technology_23-2151480192.jpg"
      mediaAnimation="blur-reveal"
      metricsAnimation="slide-up"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureHoverPattern
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          icon: Shield,
          title: "Institutional Custody",
          description: "Cold storage, multi-sig, and comprehensive insurance.",
        },
        {
          icon: Zap,
          title: "High Frequency API",
          description: "Microsecond execution for high-volume traders.",
        },
        {
          icon: LineChart,
          title: "Real-time Analytics",
          description: "Advanced insights into market sentiment and flow.",
        },
      ]}
      title="Enterprise Features"
      description="Powering the world's most demanding traders."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardSeven
      animationType="depth-3d"
      textboxLayout="split"
      useInvertedBackground={true}
      metrics={[
        {
          id: "m1",
          value: "45%",
          title: "Q3 Growth",
          items: [
            "Assets under management",
            "Active monthly users",
            "Volume throughput",
          ],
        },
        {
          id: "m2",
          value: "120+",
          title: "API Integrations",
          items: [
            "Exchange connectivity",
            "Liquidity providers",
            "Bank settlement",
          ],
        },
        {
          id: "m3",
          value: "24/7",
          title: "Global Support",
          items: [
            "Expert coverage",
            "Dedicated account managers",
            "Instant resolution",
          ],
        },
      ]}
      title="Market Dominance"
      description="Quantifiable growth in a volatile market."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardFour
      animationType="slide-up"
      textboxLayout="split"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          name: "Bitcoin Fund",
          price: "Low Fee",
          variant: "Growth",
          imageSrc: "http://img.b2bpic.net/free-psd/gradient-graphic-design-template_23-2150273687.jpg",
        },
        {
          id: "p2",
          name: "Ethereum Yield",
          price: "4.5% APY",
          variant: "Passive",
          imageSrc: "http://img.b2bpic.net/free-photo/asian-woman-freelancer-working-from-home-business-app-home-business-laptop-computer-businesswoman-office-working-sitting-woman-work-communication-internet-people-online-happy-technology_482257-47239.jpg",
        },
        {
          id: "p3",
          name: "Institutional Vault",
          price: "High Security",
          variant: "Safety",
          imageSrc: "http://img.b2bpic.net/free-photo/location-map-direction-right-side_187299-45230.jpg",
        },
        {
          id: "p4",
          name: "Volume Trading",
          price: "Tiered",
          variant: "Active",
          imageSrc: "http://img.b2bpic.net/free-psd/analyze-stock-market-trends-with-this-modern-vibrant-candlestick-chart-design-element_84443-57328.jpg",
        },
        {
          id: "p5",
          name: "Liquidity Pool",
          price: "High Return",
          variant: "Yield",
          imageSrc: "http://img.b2bpic.net/free-photo/army-officer-examines-reconnaissance-system-world-map_482257-90133.jpg",
        },
        {
          id: "p6",
          name: "Global Settlement",
          price: "Fast",
          variant: "Transfer",
          imageSrc: "http://img.b2bpic.net/free-photo/representation-user-experience-interface-design_23-2150169837.jpg",
        },
      ]}
      title="Investment Portfolio"
      description="Access diverse asset classes with one simple interface."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSix
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "t1",
          name: "Alex",
          handle: "@alex",
          testimonial: "Outstanding reliability.",
          imageSrc: "http://img.b2bpic.net/free-photo/closeup-portrait-confident-business-leader_1262-4808.jpg",
        },
        {
          id: "t2",
          name: "Sarah",
          handle: "@sarah",
          testimonial: "Fastest API in the game.",
          imageSrc: "http://img.b2bpic.net/free-photo/urban-manager_1098-16099.jpg",
        },
        {
          id: "t3",
          name: "Markus",
          handle: "@markus",
          testimonial: "Perfect compliance tools.",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-exhausted-workaholic-man-manager-typing-financial-strategy-using-laptop-computer-while-sitting-desk-table-business-company-office_482257-2321.jpg",
        },
        {
          id: "t4",
          name: "Elena",
          handle: "@elena",
          testimonial: "My portfolio has never looked better.",
          imageSrc: "http://img.b2bpic.net/free-photo/octogenarian-engineer-crypto-mining-farm-with-specialized-server-racks-using-blockchain-technology-fintech-expert-inspecting-asic-racks-solving-complex-computational-operations-data-center_482257-70453.jpg",
        },
        {
          id: "t5",
          name: "David",
          handle: "@david",
          testimonial: "Excellent enterprise support.",
          imageSrc: "http://img.b2bpic.net/free-photo/bald-man-with-beard-wearing-business-clothes-glasses-smiling-cheerful-showing-pointing-with-fingers-teeth-mouth-dental-health-concept_839833-16033.jpg",
        },
      ]}
      title="Loved by Global Teams"
      description="Proven reliability in the world of crypto."
    />
  </div>

  <div id="socialProof" data-section="socialProof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "LedgerBlock",
        "CoinFlow",
        "SafeNode",
        "PrimeAssets",
        "VaultGroup",
        "GrowthFlow",
        "GlobalLedger",
      ]}
      title="Trusted by Industry Leaders"
      description="Connecting the financial landscape."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="split"
      useInvertedBackground={true}
      faqs={[
        {
          id: "q1",
          title: "How secure is the platform?",
          content: "We use multi-sig cold storage and enterprise-grade hardware.",
        },
        {
          id: "q2",
          title: "Do you offer API keys?",
          content: "Yes, we provide advanced WebSocket and REST APIs.",
        },
        {
          id: "q3",
          title: "Can I integrate my bank?",
          content: "Our platform supports seamless integration with various banks.",
        },
      ]}
      title="Common Questions"
      description="Everything you need to know about our institutional services."
      faqsAnimation="blur-reveal"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={false}
      background={{
        variant: "canvas-reveal",
      }}
      text="Ready to scale your crypto operations?"
      buttons={[
        {
          text: "Contact Sales",
          href: "#",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoText="NexBlue Crypto"
      leftLink={{
        text: "Privacy",
        href: "#",
      }}
      rightLink={{
        text: "Terms",
        href: "#",
      }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
