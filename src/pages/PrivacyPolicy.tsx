import { motion } from "framer-motion";
import { Shield } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ParticleField } from "@/components/ParticleField";
import { COMPANY } from "@/lib/company";
import { SEO } from "@/components/SEO";
import { LOCAL_BUSINESS_JSON_LD } from "@/lib/seo";

const PrivacyPolicy = () => {
  const effectiveDate = "Feb 24, 2026";

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title={`Privacy Policy | ${COMPANY.name}`}
        description="Privacy Policy for 3S SMART SOLUTIONS STAR INC covering data collection, resume handling, cookies usage, and security measures."
        canonicalPath="/privacy-policy"
        jsonLd={LOCAL_BUSINESS_JSON_LD}
      />
      <Navbar />
      <main>
        {/* Hero */}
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
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
                <Shield size={16} />
                Privacy Policy
              </div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
                Privacy <span className="gradient-text">Policy</span>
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
                This Privacy Policy describes how <strong>{COMPANY.name}</strong> ("Company",
                "we", "us", or "our") collects, uses, discloses, and protects information when you
                use our website and services.
              </p>

              <h2>Information we collect</h2>
              <h3>Information you provide</h3>
              <ul>
                <li>
                  <strong>Contact requests</strong>: name, email, phone number, company, and
                  message content.
                </li>
                <li>
                  <strong>Career applications</strong>: name, email, phone number, position,
                  years of experience, LinkedIn/portfolio links, cover letter, and resume file.
                </li>
              </ul>

              <h3>Information collected automatically</h3>
              <ul>
                <li>
                  <strong>Device and usage data</strong>: IP address, browser type, pages
                  visited, referring pages, and timestamps.
                </li>
                <li>
                  <strong>Cookies and similar technologies</strong>: used to support core site
                  functionality, security, and analytics (where enabled).
                </li>
              </ul>

              <h2>How we use information</h2>
              <ul>
                <li>Provide and operate the website.</li>
                <li>Respond to inquiries and deliver requested information.</li>
                <li>Process career applications and communicate with applicants.</li>
                <li>Maintain security, prevent fraud, and reduce spam submissions.</li>
                <li>Improve site performance and user experience.</li>
              </ul>

              <h2>Career application data handling</h2>
              <p>
                Resume and application details are used solely for recruiting and evaluation
                purposes. We take reasonable administrative, technical, and organizational measures
                to protect applicant information.
              </p>

              <h2>Sharing and disclosure</h2>
              <p>
                We do not sell personal information. We may share information with service
                providers that help us operate the site or communicate with you (for example, email
                delivery). These providers are authorized to use information only as necessary to
                provide services to us.
              </p>

              <h2>Security</h2>
              <p>
                We implement reasonable safeguards designed to protect information from
                unauthorized access, alteration, disclosure, or destruction. No method of
                transmission or storage is completely secure.
              </p>

              <h2>Data retention</h2>
              <p>
                We retain information only as long as needed to fulfill the purposes described in
                this policy, comply with legal obligations, resolve disputes, and enforce our
                agreements.
              </p>

              <h2>Your choices</h2>
              <ul>
                <li>You may request updates or corrections to your information.</li>
                <li>You may request deletion of certain information, subject to legal requirements.</li>
              </ul>

              <h2>Governing law</h2>
              <p>
                This policy is governed by the laws of the United States, without regard to
                conflict-of-law principles.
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

export default PrivacyPolicy;

