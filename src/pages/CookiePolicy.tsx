import { motion } from "framer-motion";
import { Cookie } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ParticleField } from "@/components/ParticleField";
import { COMPANY } from "@/lib/company";
import { SEO } from "@/components/SEO";
import { LOCAL_BUSINESS_JSON_LD } from "@/lib/seo";

const CookiePolicy = () => {
  const effectiveDate = "Feb 24, 2026";

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title={`Cookie Policy | ${COMPANY.name}`}
        description="Cookie Policy for 3S SMART SOLUTIONS STAR INC explaining cookie usage, preferences, security controls, and how to manage cookies."
        canonicalPath="/cookie-policy"
        jsonLd={LOCAL_BUSINESS_JSON_LD}
      />
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative pt-32 pb-20 overflow-hidden">
          <div className="hero-glow" />
          <ParticleField variant="data" />
          <div className="container-tight relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center max-w-4xl mx-auto"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
                <Cookie size={16} />
                Cookie Policy
              </div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
                Cookie <span className="gradient-text">Policy</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
                Effective date: {effectiveDate}
              </p>
            </motion.div>
          </div>
        </section>

        {/* Content */}
        <section className="pb-20">
          <div className="container-tight">
            <div
              className="max-w-4xl mx-auto prose prose-invert prose-lg
                prose-headings:font-bold prose-headings:text-foreground
                prose-h2:text-2xl prose-h2:mt-12 prose-h2:mb-4
                prose-h3:text-xl prose-h3:mt-8 prose-h3:mb-3
                prose-p:text-muted-foreground prose-p:leading-relaxed
                prose-li:text-muted-foreground
                prose-strong:text-foreground
                prose-a:text-primary prose-a:no-underline hover:prose-a:underline
                "
            >
              <p>
                This Cookie Policy explains how <strong>{COMPANY.name}</strong> uses cookies and
                similar technologies on our website.
              </p>

              <h2>What are cookies?</h2>
              <p>
                Cookies are small text files placed on your device by a website. They help the
                website function properly, improve performance, and provide analytics insights.
              </p>

              <h2>How we use cookies</h2>
              <ul>
                <li>
                  <strong>Essential cookies</strong>: required for core functionality and security.
                </li>
                <li>
                  <strong>Performance cookies</strong>: help us understand traffic and improve
                  website performance (where enabled).
                </li>
                <li>
                  <strong>Preference cookies</strong>: store your settings to improve user
                  experience.
                </li>
              </ul>

              <h2>Managing cookies</h2>
              <p>
                You can control cookies through your browser settings. Disabling cookies may impact
                certain features of the website.
              </p>

              <h2>Security and fraud prevention</h2>
              <p>
                We may use technical controls to help prevent spam and abuse of forms. These
                controls are designed to protect the website and users from malicious activity.
              </p>

              <h2>Contact</h2>
              <p>
                <strong>{COMPANY.name}</strong>
                <br />
                {COMPANY.addressLine}
                <br />
                Phone: {COMPANY.phoneDisplay}
                <br />
                Email: <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default CookiePolicy;

