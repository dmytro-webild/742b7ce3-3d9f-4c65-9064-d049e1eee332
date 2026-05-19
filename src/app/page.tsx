"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureCardSixteen from '@/components/sections/feature/FeatureCardSixteen';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import HeroSplitKpi from '@/components/sections/hero/HeroSplitKpi';
import MetricCardThree from '@/components/sections/metrics/MetricCardThree';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';
import { Building2, Globe, Utensils } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="bounce-effect"
        defaultTextAnimation="entrance-slide"
        borderRadius="pill"
        contentWidth="compact"
        sizing="mediumLarge"
        background="aurora"
        cardStyle="inset"
        primaryButtonStyle="double-inset"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        { name: "About", id: "about"},
        { name: "Services", id: "services"},
        { name: "Why MCG", id: "difference"},
        { name: "Industries", id: "industries"},
        { name: "Process", id: "process"},
        { name: "Contact", id: "contact"},
      ]}
      logoSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CJIeKqO7zvo0s4wbiXzT3hoGtU/uploaded-1779127012413-b6g19ocl.png"
      logoAlt="MCG Merchant Services Logo"
      brandName="MCG Merchant Services"
      className="bg-[#020617] px-4 md:px-8"
      logoClassName="h-14 w-auto scale-150 origin-left"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitKpi
      background={{ variant: "radial-gradient"}}
      title="Payment Processing, Reimagined."
      description="Total transparency. No contracts. 12–24 hour funding. Serving businesses across the United States."
      kpis={[
        { value: "15+", label: "Years Experience"},
        { value: "24/7", label: "Expert Support"},
        { value: "100%", label: "PCI Compliant"},
      ]}
      enableKpiAnimation={true}
      buttons={[
        { text: "Get a Free Rate Review", href: "#contact"},
        { text: "Call 516.658.7646", href: "tel:5166587646"},
      ]}
      mediaAnimation="slide-up"
      imageSrc="http://img.b2bpic.net/free-photo/person-paying-with-its-smartphone-wallet-app_23-2149167304.jpg?_wi=1"
      imageAlt="Professional payment processing dashboard"
      marqueeItems={[
        { type: "text", text: "Transparent Pricing"},
        { type: "text", text: "No Long-Term Contracts"},
        { type: "text", text: "Rapid Funding"},
        { type: "text", text: "Dedicated Support"},
        { type: "text", text: "Secure Infrastructure"},
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={false}
      title="A Consultative Approach to Your Payment Ecosystem."
      description={[
        "With over 15 years' experience in the payment processing industry, MCG Merchant Services brings a genuine, consultative approach to your business's payment ecosystem.",        "We're a full-scale merchant solutions company specializing in Credit Card Processing, Business Loans and Lines of Credit."
      ]}
    />
  </div>

  <div id="services" data-section="services">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        { id: "p1", brand: "MCG", name: "Credit Card Processing", price: "Custom", rating: 5, reviewCount: "150+", imageSrc: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=800"},
        { id: "p2", brand: "MCG", name: "Business Loans and Lines of Credit", price: "Custom", rating: 5, reviewCount: "80+", imageSrc: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=800"},
        { id: "p3", brand: "MCG", name: "POS Solutions", price: "Custom", rating: 5, reviewCount: "200+", imageSrc: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=800"},
      ]}
      title="Built for Modern Merchants"
      description="Our core solutions designed to scale with your business."
    />
  </div>

  <div id="difference" data-section="difference">
      <FeatureCardSixteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      negativeCard={{ items: ["Hidden fees", "Complex contracts", "Delayed support", "High rates", "Limited transparency"]}}
      positiveCard={{ items: ["Total Transparency", "12-24h Funding", "Consultative Service", "PCI Compliant", "Low Rates", "24/7 Support"]}}
      title="What Makes Us Different"
      description="We stand behind transparency and speed."
    />
  </div>

  <div id="industries" data-section="industries">
      <MetricCardThree
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      metrics={[
        { id: "m1", icon: Building2, title: "Retail", value: "Retail Solutions"},
        { id: "m2", icon: Utensils, title: "Restaurants", value: "Restaurant Solutions"},
        { id: "m3", icon: Globe, title: "Ecommerce", value: "Ecommerce Solutions"},
      ]}
      title="Industries We Power"
      description="Trusted by businesses across various sectors."
      metricTitleClassName="text-sm md:text-base"
      valueClassName="text-base md:text-lg"
    />
  </div>

  <div id="credibility" data-section="credibility">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "Brookhaven Coalition of Chambers", "Center Moriches Chamber of Commerce", "Regional Business Council", "National Merchant Alliance", "Merchant Services Trust"
      ]}
      title="Trusted Leadership"
      description="Active members of our business community."
    />
  </div>

  <div id="process" data-section="process">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        { id: "s1", title: "Free Statement Analysis", content: "We review your current rates to identify savings."},
        { id: "s2", title: "Custom Solution Design", content: "We tailor a solution that fits your business needs."},
        { id: "s3", title: "Approved & Funded", content: "Get setup and funded within 12-24 hours."},
      ]}
      title="Three Steps to Better Processing"
      description="Simple, fast, and transparent."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={false}
      background={{ variant: "radial-gradient"}}
      tag="GET IN TOUCH"
      title="Request Your Free Rate Review"
      description="Start your journey toward lower costs today."
      imageSrc="http://img.b2bpic.net/free-photo/top-view-desk-concept-with-notepad_23-2148223117.jpg"
      imageAlt="Support team consulting"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoEmphasis
      logoSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CJIeKqO7zvo0s4wbiXzT3hoGtU/uploaded-1779131050506-0utjqe19.png"
      logoText="MCG Merchant Services"
      columns={[
        { items: [{ label: "Privacy Policy", href: "#" }, { label: "Terms of Service", href: "#" }] }
      ]}
      className="bg-[#000612] text-white"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
