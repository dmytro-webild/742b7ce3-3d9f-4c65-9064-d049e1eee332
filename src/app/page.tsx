"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureCardSixteen from '@/components/sections/feature/FeatureCardSixteen';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import HeroSplitKpi from '@/components/sections/hero/HeroSplitKpi';
import MetricCardThree from '@/components/sections/metrics/MetricCardThree';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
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
        {
          name: "About",
          id: "about",
        },
        {
          name: "Services",
          id: "services",
        },
        {
          name: "Why MCG",
          id: "difference",
        },
        {
          name: "Industries",
          id: "industries",
        },
        {
          name: "Process",
          id: "process",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      logoSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CJIeKqO7zvo0s4wbiXzT3hoGtU/uploaded-1779127012413-b6g19ocl.png"
      logoAlt="MCG Merchant Services Logo"
      brandName="MCG Merchant Services"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitKpi
      background={{
        variant: "radial-gradient",
      }}
      title="Payment Processing, Reimagined."
      description="Total transparency. No contracts. 12–24 hour funding. Serving businesses across the United States."
      kpis={[
        {
          value: "15+",
          label: "Years Experience",
        },
        {
          value: "24/7",
          label: "Expert Support",
        },
        {
          value: "100%",
          label: "PCI Compliant",
        },
      ]}
      enableKpiAnimation={true}
      buttons={[
        {
          text: "Get a Free Rate Review",
          href: "#contact",
        },
        {
          text: "Call 516.658.7646",
          href: "tel:5166587646",
        },
      ]}
      mediaAnimation="slide-up"
      imageSrc="http://img.b2bpic.net/free-photo/person-paying-with-its-smartphone-wallet-app_23-2149167304.jpg?_wi=1"
      imageAlt="Professional payment processing dashboard"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/portrait-handsome-businessman-wearing-glasses_329181-677.jpg",
          alt: "Client 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/business-lady-looking-copyspace-with-interest_1262-2957.jpg",
          alt: "Client 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/experienced-senior-female-executive-eyeglasses_1262-5027.jpg",
          alt: "Client 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/closeup-smiling-beautiful-adult-businesswoman_1262-1760.jpg",
          alt: "Client 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-outdoor-businessman_23-2148763884.jpg",
          alt: "Client 5",
        },
      ]}
      marqueeItems={[
        {
          type: "text",
          text: "Transparent Pricing",
        },
        {
          type: "text",
          text: "No Long-Term Contracts",
        },
        {
          type: "text",
          text: "Rapid Funding",
        },
        {
          type: "text",
          text: "Dedicated Support",
        },
        {
          type: "text",
          text: "Secure Infrastructure",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={false}
      title="A Consultative Approach to Your Payment Ecosystem."
      description={[
        "With over 15 years' experience in the payment processing industry, MCG Merchant Services brings a genuine, consultative approach to your business's payment ecosystem.",
        "We're a full-scale merchant solutions company specializing in Credit Card Processing, Small Business Loans & Lines of Credit.",
      ]}
    />
  </div>

  <div id="services" data-section="services">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          name: "Credit Card Processing",
          price: "Flagship",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CJIeKqO7zvo0s4wbiXzT3hoGtU/uploaded-1779127012413-b6g19ocl.png?_wi=1",
        },
        {
          id: "p2",
          name: "Business Loans",
          price: "Custom",
          imageSrc: "http://img.b2bpic.net/free-photo/person-paying-with-its-smartphone-wallet-app_23-2149167304.jpg?_wi=2",
        },
        {
          id: "p3",
          name: "POS Solutions",
          price: "Modern",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-handsome-businessman-wearing-glasses_329181-677.jpg",
        },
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
      negativeCard={{
        items: [
          "Hidden fees",
          "Complex contracts",
          "Delayed support",
          "High rates",
          "Limited transparency",
        ],
      }}
      positiveCard={{
        items: [
          "Total Transparency",
          "12-24h Funding",
          "Consultative Service",
          "PCI Compliant",
          "Low Rates",
          "24/7 Support",
        ],
      }}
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
        {
          id: "m1",
          icon: Building2,
          title: "Retail",
          value: "Serving",
        },
        {
          id: "m2",
          icon: Utensils,
          title: "Restaurants",
          value: "Serving",
        },
        {
          id: "m3",
          icon: Globe,
          title: "Ecommerce",
          value: "Serving",
        },
      ]}
      title="Industries We Power"
      description="Trusted by businesses across various sectors."
    />
  </div>

  <div id="credibility" data-section="credibility">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "Brookhaven Coalition of Chambers",
        "Center Moriches Chamber of Commerce",
        "Regional Business Council",
        "National Merchant Alliance",
        "Merchant Services Trust",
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
        {
          id: "s1",
          title: "Free Statement Analysis",
          content: "We review your current rates to identify savings.",
        },
        {
          id: "s2",
          title: "Custom Solution Design",
          content: "We tailor a solution that fits your business needs.",
        },
        {
          id: "s3",
          title: "Approved & Funded",
          content: "Get setup and funded within 12-24 hours.",
        },
      ]}
      title="Three Steps to Better Processing"
      description="Simple, fast, and transparent."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={false}
      background={{
        variant: "radial-gradient",
      }}
      tag="GET IN TOUCH"
      title="Request Your Free Rate Review"
      description="Start your journey toward lower costs today."
      imageSrc="http://img.b2bpic.net/free-photo/top-view-desk-concept-with-notepad_23-2148223117.jpg"
      imageAlt="Support team consulting"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterMedia
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3CJIeKqO7zvo0s4wbiXzT3hoGtU/uploaded-1779127012413-b6g19ocl.png?_wi=2"
      logoText="MCG Merchant Services"
      columns={[
        {
          title: "Resources",
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms of Service",
              href: "#",
            },
          ],
        },
        {
          title: "Contact",
          items: [
            {
              label: "516.658.7646",
              href: "tel:5166587646",
            },
            {
              label: "info@mcgmerchantservices.com",
              href: "mailto:info@mcgmerchantservices.com",
            },
          ],
        },
      ]}
      copyrightText="© 2025 | MCG Merchant Services Inc. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
