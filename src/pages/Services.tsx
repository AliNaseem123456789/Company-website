import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { 
  Search, 
  Code2, 
  Network, 
  Shield, 
  Cloud, 
  GraduationCap,
  ArrowRight,
  CheckCircle2,
  Zap
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ParticleField } from "@/components/ParticleField";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CTASection } from "@/components/sections/CTASection";
import { SEO } from "@/components/SEO";
import { LOCAL_BUSINESS_JSON_LD } from "@/lib/seo";
import { COMPANY } from "@/lib/company";

const services = [
  {
    id: "network",
    icon: Network,
    title: "Network Infrastructure Solutions",
    subtitle: "Enterprise Connectivity",
    description: "Enterprise-grade network infrastructure design, implementation, and management for optimal connectivity and business continuity.",
    gradient: "from-[#0A68B5] to-[#013A67]",
    features: [
      "Network Design & Architecture",
      "Infrastructure Setup",
      "Wireless Solutions",
      "VPN Configuration",
      "Network Monitoring",
      "24/7 Support",
    ],
    benefits: [
      "99.9% uptime guarantee",
      "Reduced latency",
      "Improved security",
      "Cost optimization",
    ],
  },
  {
    id: "security",
    icon: Shield,
    title: "Firewall & Cybersecurity Services",
    subtitle: "Protect Your Business",
    description: "Comprehensive security solutions including advanced firewall implementation, threat detection, and security audits.",
    gradient: "from-[#013A67] to-[#0A68B5]",
    features: [
      "Firewall Configuration",
      "Penetration Testing",
      "Security Audits",
      "Incident Response",
      "Compliance Consulting",
      "Employee Training",
    ],
    benefits: [
      "Protection against cyber threats",
      "Regulatory compliance",
      "Data breach prevention",
      "Peace of mind",
    ],
  },
  {
    id: "devops",
    icon: Cloud,
    title: "DevOps Automation",
    subtitle: "Streamline Development",
    description: "Modernize your development workflow with CI/CD pipelines, infrastructure as code, and cloud-native architecture.",
    gradient: "from-[#0072C6] to-[#013A67]",
    features: [
      "CI/CD Pipeline Setup",
      "Infrastructure as Code",
      "Container Orchestration",
      "Cloud Migration",
      "Monitoring & Logging",
      "Cost Optimization",
    ],
    benefits: [
      "80% faster deployments",
      "Reduced operational costs",
      "Improved reliability",
      "Scalable infrastructure",
    ],
  },
  {
    id: "web",
    icon: Code2,
    title: "Web Application Development",
    subtitle: "Modern Digital Experiences",
    description: "Custom websites and web applications built with cutting-edge technologies. Scalable, secure, and designed for optimal performance.",
    gradient: "from-[#013A67] to-[#0072C6]",
    features: [
      "Custom Web Applications",
      "E-commerce Solutions",
      "Progressive Web Apps (PWA)",
      "API Development",
      "CMS Implementation",
      "Performance Optimization",
    ],
    benefits: [
      "Faster load times & better UX",
      "Mobile-first responsive design",
      "Scalable architecture",
      "SEO-friendly structure",
    ],
  },
  {
    id: "seo",
    icon: Search,
    title: "SEO Services",
    subtitle: "Dominate Search Rankings",
    description: "Data-driven SEO strategies and comprehensive digital marketing campaigns that deliver measurable results and qualified leads.",
    gradient: "from-[#0072C6] to-[#0A68B5]",
    features: [
      "Technical SEO Audits",
      "Content Strategy & Creation",
      "Local SEO Optimization",
      "PPC & Paid Advertising",
      "Social Media Marketing",
      "Analytics & Reporting",
    ],
    benefits: [
      "Increase organic traffic by up to 300%",
      "Higher conversion rates",
      "Improved brand visibility",
      "Sustainable long-term growth",
    ],
  },
  {
    id: "training",
    icon: GraduationCap,
    title: "AWS Cloud Training",
    subtitle: "Level Up Your Skills",
    description: "Industry-recognized certification programs and hands-on training for AWS, DevOps, and cloud technologies.",
    gradient: "from-[#0A68B5] to-[#0072C6]",
    features: [
      "AWS Certification Prep",
      "DevOps Training",
      "Hands-on Labs",
      "Corporate Training",
      "Career Guidance",
      "Placement Support",
    ],
    benefits: [
      "Industry-recognized certifications",
      "Practical skills development",
      "Career advancement",
      "Competitive salary increase",
    ],
  },
];

const Services = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEO
        title={`IT Services New York | ${COMPANY.name}`}
        description="Professional IT services in New York: network solutions, cybersecurity, DevOps, web development, SEO, and cloud training for businesses."
        canonicalPath="/services"
        jsonLd={[
          LOCAL_BUSINESS_JSON_LD,
          {
            "@context": "https://schema.org",
            "@type": "Service",
            serviceType: "IT Services",
            provider: { "@type": "LocalBusiness", name: COMPANY.name, url: COMPANY.website },
            areaServed: "New York",
          },
        ]}
      />
      <Navbar />
      <main>
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 overflow-hidden">
          <div className="hero-glow" />
          <ParticleField variant="shield" />
          <div className="container-tight relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center max-w-4xl mx-auto"
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
                <Zap size={16} />
                Comprehensive Solutions
              </span>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
                Technology Services That{" "}
                <span className="gradient-text">Drive Results</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
                From SEO to cybersecurity, we provide end-to-end technology solutions 
                tailored to your business needs.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Services Detail */}
        <section className="section-padding">
          <div className="container-tight">
            <div className="space-y-32">
              {services.map((service, index) => (
                <motion.div
                  key={service.id}
                  id={service.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                    index % 2 === 1 ? "lg:flex-row-reverse" : ""
                  }`}
                >
                  {/* Content */}
                  <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                    <div
                      className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-6 shadow-lg`}
                    >
                      <service.icon className="w-8 h-8 text-white" />
                    </div>
                    <span className="text-primary font-semibold text-sm tracking-wider uppercase">
                      {service.subtitle}
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-bold mt-2 mb-4">
                      {service.title}
                    </h2>
                    <p className="text-muted-foreground text-lg mb-8">
                      {service.description}
                    </p>

                    {/* Benefits */}
                    <div className="space-y-3 mb-8">
                      {service.benefits.map((benefit) => (
                        <div key={benefit} className="flex items-center gap-3">
                          <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                          <span className="text-foreground">{benefit}</span>
                        </div>
                      ))}
                    </div>

                    <Button variant="gradient" size="lg" asChild>
                      <Link to="/contact">
                        Get Started
                        <ArrowRight size={18} />
                      </Link>
                    </Button>
                  </div>

                  {/* Features Card */}
                  <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                    <div className="p-8 rounded-2xl bg-card border border-border">
                      <h3 className="text-xl font-semibold mb-6">
                        What's Included
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {service.features.map((feature) => (
                          <div
                            key={feature}
                            className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50"
                          >
                            <div className="w-2 h-2 rounded-full bg-primary" />
                            <span className="text-sm text-foreground">
                              {feature}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default Services;
