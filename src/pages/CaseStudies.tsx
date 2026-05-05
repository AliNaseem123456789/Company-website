import { motion } from "framer-motion";
import { Building2, CheckCircle2, LineChart } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ParticleField } from "@/components/ParticleField";
import { SEO } from "@/components/SEO";
import { LOCAL_BUSINESS_JSON_LD } from "@/lib/seo";
import { COMPANY } from "@/lib/company";

const caseStudies = [
  {
    title: "Modernizing Secure Network Operations for a Financial Services Firm",
    industry: "Financial Services",
    challenge:
      "A multi-site firm faced recurring VPN instability, inconsistent firewall policy enforcement, and limited visibility into network performance—creating risk and slowing daily operations.",
    strategy: [
      "Standardized network segmentation with VLANs and least-privilege routing",
      "Implemented centralized firewall policy management and change control",
      "Deployed monitoring with alerting for latency, packet loss, and service health",
      "Introduced incident runbooks and post-incident root-cause reviews",
    ],
    technologies: ["Fortinet", "VLANs", "Site-to-Site VPN", "SNMP/NetFlow", "SIEM-ready logging"],
    results: [
      "Reduced VPN-related incidents by 72%",
      "Improved average branch-to-HQ latency by 38%",
      "Achieved consistent policy enforcement across all locations",
    ],
    impact:
      "Operations stabilized across business-critical systems, enabling uninterrupted client servicing and stronger compliance posture with auditable controls.",
  },
  {
    title: "Scaling a SaaS Platform with DevOps Automation and Observability",
    industry: "B2B SaaS",
    challenge:
      "A fast-growing product team struggled with slow, error-prone releases and limited production visibility. Deployments required manual steps and rollbacks were disruptive.",
    strategy: [
      "Designed a CI/CD pipeline with gated quality checks and environment parity",
      "Containerized services and introduced repeatable infrastructure provisioning",
      "Implemented centralized logging and actionable service-level alerting",
      "Established release playbooks and automated rollback procedures",
    ],
    technologies: ["AWS", "Docker", "GitHub Actions", "Terraform", "CloudWatch"],
    results: [
      "Cut deployment time by 81%",
      "Reduced change failure rate by 46%",
      "Improved incident detection time from hours to minutes",
    ],
    impact:
      "The engineering team shipped more frequently with lower risk, improving customer satisfaction and freeing capacity for roadmap delivery.",
  },
  {
    title: "Enterprise SEO and Performance Optimization for a Regional Services Brand",
    industry: "Professional Services",
    challenge:
      "The client’s site underperformed in organic search due to technical SEO gaps, slow page loads, and inconsistent metadata—limiting inbound lead generation.",
    strategy: [
      "Executed a technical SEO audit across indexing, metadata, and crawlability",
      "Improved Core Web Vitals by optimizing images and reducing render-blocking assets",
      "Implemented structured data and a clean internal linking strategy",
      "Aligned content architecture with high-intent keywords for New York searches",
    ],
    technologies: ["Technical SEO", "Schema.org JSON-LD", "Lighthouse", "Vite build optimization"],
    results: [
      "Improved Lighthouse SEO score to 95+",
      "Increased organic traffic by 210% in 90 days",
      "Raised qualified inbound leads by 64%",
    ],
    impact:
      "The brand improved visibility for high-intent searches and created a sustainable inbound pipeline driven by performance, structured data, and content strategy.",
  },
];

const CaseStudies = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEO
        title={`Case Studies | ${COMPANY.name}`}
        description="Enterprise case studies showcasing measurable improvements in security, reliability, DevOps delivery, and performance for New York organizations."
        canonicalPath="/case-studies"
        jsonLd={LOCAL_BUSINESS_JSON_LD}
      />
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative pt-32 pb-20 overflow-hidden">
          <div className="hero-glow" />
          <ParticleField variant="network" />
          <div className="container-tight relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center max-w-4xl mx-auto"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
                <Building2 size={16} />
                Case Studies
              </div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
                Enterprise results, <span className="gradient-text">measurable impact</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
                A selection of engagements demonstrating how we improve security, reliability, and
                performance for organizations across industries.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Case Studies */}
        <section className="section-padding">
          <div className="container-tight">
            <div className="grid grid-cols-1 gap-8">
              {caseStudies.map((cs, index) => (
                <motion.article
                  key={cs.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  className="p-8 rounded-2xl bg-card border border-border"
                >
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
                    <div>
                      <div className="text-primary text-sm font-semibold mb-2">{cs.industry}</div>
                      <h2 className="text-2xl sm:text-3xl font-bold mb-3">{cs.title}</h2>
                      <p className="text-muted-foreground">{cs.challenge}</p>
                    </div>
                    <div className="shrink-0 flex items-center gap-2 px-4 py-2 rounded-full bg-secondary text-secondary-foreground text-sm font-medium">
                      <LineChart size={16} />
                      Business Impact
                    </div>
                  </div>

                  <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div>
                      <h3 className="font-semibold mb-3">Solution Strategy</h3>
                      <ul className="space-y-2">
                        {cs.strategy.map((item) => (
                          <li key={item} className="flex items-start gap-3">
                            <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                            <span className="text-sm text-muted-foreground">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 className="font-semibold mb-3">Technologies Used</h3>
                      <div className="flex flex-wrap gap-2">
                        {cs.technologies.map((t) => (
                          <span
                            key={t}
                            className="px-3 py-1 rounded-full bg-secondary/50 text-sm text-muted-foreground"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h3 className="font-semibold mb-3">Measurable Results</h3>
                      <ul className="space-y-2">
                        {cs.results.map((item) => (
                          <li key={item} className="flex items-start gap-3">
                            <div className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0" />
                            <span className="text-sm text-muted-foreground">{item}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-4 text-sm text-muted-foreground">{cs.impact}</div>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default CaseStudies;

