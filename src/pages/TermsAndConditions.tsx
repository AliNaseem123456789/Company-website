import { motion } from "framer-motion";
import { FileText } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ParticleField } from "@/components/ParticleField";
import { COMPANY } from "@/lib/company";
import { SEO } from "@/components/SEO";
import { LOCAL_BUSINESS_JSON_LD } from "@/lib/seo";

const TermsAndConditions = () => {
  const effectiveDate = "Feb 24, 2026";

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title={`Terms & Conditions | ${COMPANY.name}`}
        description="Terms & Conditions for using the 3S SMART SOLUTIONS STAR INC website, including limitations of liability and governing law (USA)."
        canonicalPath="/terms-and-conditions"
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
                <FileText size={16} />
                Terms & Conditions
              </div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
                Terms & <span className="gradient-text">Conditions</span>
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
                These Terms & Conditions ("Terms") govern your access to and use of the website
                operated by <strong>{COMPANY.name}</strong> ("Company", "we", "us", or "our"). By
                accessing or using the website, you agree to these Terms.
              </p>

              <h2>Use of the website</h2>
              <ul>
                <li>You agree to use the website only for lawful purposes.</li>
                <li>
                  You agree not to attempt to disrupt or compromise the security, availability, or
                  integrity of the website.
                </li>
                <li>
                  You may not use automated systems to submit forms in a way that interferes with
                  normal operation.
                </li>
              </ul>

              <h2>Career applications</h2>
              <p>
                If you submit a career application, you represent that the information provided is
                accurate and that you have the right to provide any materials submitted (including
                resumes, cover letters, and portfolio content).
              </p>

              <h2>Intellectual property</h2>
              <p>
                The website and its content (including text, design elements, and branding) are
                owned by or licensed to the Company and are protected by applicable intellectual
                property laws. You may not copy, reproduce, or distribute content without prior
                written permission, except as allowed by law.
              </p>

              <h2>Third-party links</h2>
              <p>
                The website may include links to third-party sites. We are not responsible for the
                content, policies, or practices of third-party sites.
              </p>

              <h2>Disclaimer</h2>
              <p>
                The website is provided on an "as is" and "as available" basis. We make no
                warranties of any kind, express or implied, including warranties of
                merchantability, fitness for a particular purpose, and non-infringement.
              </p>

              <h2>Limitation of liability</h2>
              <p>
                To the maximum extent permitted by law, the Company will not be liable for any
                indirect, incidental, special, consequential, or punitive damages, or any loss of
                profits or revenues, whether incurred directly or indirectly, resulting from your
                access to or use of the website.
              </p>

              <h2>Indemnification</h2>
              <p>
                You agree to indemnify and hold harmless the Company from and against any claims,
                liabilities, damages, losses, and expenses arising from your use of the website or
                violation of these Terms.
              </p>

              <h2>Governing law</h2>
              <p>
                These Terms are governed by the laws of the United States, without regard to
                conflict-of-law principles.
              </p>

              <h2>Changes to these Terms</h2>
              <p>
                We may update these Terms from time to time. The updated Terms will be effective
                when posted on this page.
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

export default TermsAndConditions;

