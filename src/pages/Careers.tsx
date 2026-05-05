import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Briefcase, CheckCircle2, Send } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ParticleField } from "@/components/ParticleField";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { COMPANY } from "@/lib/company";
import { SEO } from "@/components/SEO";
import { LOCAL_BUSINESS_JSON_LD, absoluteUrl } from "@/lib/seo";

type PositionId =
  | "intern-developer"
  | "junior-developer"
  | "senior-developer"
  | "network-it-professional";

const positions: Array<{
  id: PositionId;
  title: string;
  overview: string;
  responsibilities: string[];
  requiredSkills: string[];
  benefits: string[];
}> = [
  {
    id: "intern-developer",
    title: "Intern Developer",
    overview:
      "Join our engineering team to gain real-world experience delivering production-quality solutions for enterprise and mid-market clients.",
    responsibilities: [
      "Assist with implementation tasks under senior engineer guidance",
      "Write clean, testable code and participate in code reviews",
      "Help document features, processes, and deployment steps",
      "Support QA by reproducing issues and validating fixes",
    ],
    requiredSkills: [
      "Foundational knowledge of JavaScript/TypeScript",
      "Basic understanding of React and modern web development",
      "Strong communication and willingness to learn",
      "Familiarity with Git and collaborative workflows",
    ],
    benefits: [
      "Mentorship from senior engineers",
      "Hands-on exposure to real client projects",
      "Flexible schedule options",
      "Career growth pathway into junior roles",
    ],
  },
  {
    id: "junior-developer",
    title: "Junior Developer",
    overview:
      "Work with our delivery team to build secure, scalable web applications and internal tools for clients across regulated and high-growth industries.",
    responsibilities: [
      "Implement features from well-defined requirements",
      "Collaborate with designers and engineers to ship reliable releases",
      "Fix bugs, improve performance, and support ongoing enhancements",
      "Contribute to documentation and repeatable delivery standards",
    ],
    requiredSkills: [
      "1+ year experience with JavaScript/TypeScript (or equivalent projects)",
      "React fundamentals and modern tooling (Vite, npm, etc.)",
      "Understanding of REST APIs and basic security practices",
      "Comfort working in a ticket-based delivery environment",
    ],
    benefits: [
      "Structured growth plan and mentorship",
      "Exposure to cloud and DevOps best practices",
      "Competitive compensation",
      "Paid time off and training support",
    ],
  },
  {
    id: "senior-developer",
    title: "Senior Developer",
    overview:
      "Lead delivery across complex engagements, set engineering standards, and partner with stakeholders to build high-impact technology solutions.",
    responsibilities: [
      "Own technical design and implementation for key workstreams",
      "Lead code reviews and maintain engineering quality standards",
      "Drive performance, security, and reliability improvements",
      "Mentor developers and contribute to delivery excellence",
    ],
    requiredSkills: [
      "5+ years software engineering experience",
      "Strong TypeScript/React expertise and modern architecture patterns",
      "Experience with CI/CD, testing strategy, and observability",
      "Ability to translate business requirements into technical solutions",
    ],
    benefits: [
      "Leadership opportunities across enterprise engagements",
      "Training budget for certifications and conferences",
      "Flexible work options where applicable",
      "High-impact, client-facing work",
    ],
  },
  {
    id: "network-it-professional",
    title: "Network & IT Professional",
    overview:
      "Deliver and support enterprise network, security, and IT operations solutions with a focus on reliability, security, and measurable outcomes.",
    responsibilities: [
      "Implement and manage network infrastructure and security controls",
      "Troubleshoot incidents and drive root-cause remediation",
      "Support endpoint management and access controls",
      "Document configurations and operational runbooks",
    ],
    requiredSkills: [
      "Experience with networking fundamentals (routing, switching, VLANs)",
      "Comfort with firewalls/VPNs and security best practices",
      "Hands-on troubleshooting skills and clear documentation habits",
      "Professional communication with clients and internal teams",
    ],
    benefits: [
      "Work across diverse enterprise environments",
      "Clear growth path into security or cloud roles",
      "Competitive compensation",
      "Professional development support",
    ],
  },
];

const Careers = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formValues, setFormValues] = useState({
    fullName: "",
    email: "",
    phone: "",
    position: "junior-developer" as PositionId,
    yearsExperience: "",
    linkedin: "",
    portfolio: "",
    coverLetter: "",
    website: "",
  });
  const [resumeFile, setResumeFile] = useState<File | null>(null);

  const acceptedResumeTypes = useMemo(
    () =>
      [
        "application/pdf",
        "application/msword",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      ] as const,
    []
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (!resumeFile) {
      toast.error("Please upload your resume (PDF/DOC/DOCX).");
      return;
    }

    const name = resumeFile.name.toLowerCase();
    const hasAllowedExtension =
      name.endsWith(".pdf") || name.endsWith(".doc") || name.endsWith(".docx");

    if (
      !acceptedResumeTypes.includes(resumeFile.type as (typeof acceptedResumeTypes)[number]) &&
      !hasAllowedExtension
    ) {
      toast.error("Resume must be a PDF, DOC, or DOCX file.");
      return;
    }

    setIsSubmitting(true);

    try {
      const payload = new FormData();
      payload.append("fullName", formValues.fullName);
      payload.append("email", formValues.email);
      payload.append("phone", formValues.phone);
      payload.append("position", formValues.position);
      payload.append("yearsExperience", formValues.yearsExperience);
      payload.append("linkedin", formValues.linkedin);
      payload.append("portfolio", formValues.portfolio);
      payload.append("coverLetter", formValues.coverLetter);
      payload.append("website", formValues.website);
      payload.append("resume", resumeFile);

      const res = await fetch("/api/careers/apply", {
        method: "POST",
        body: payload,
      });

      const data = (await res.json().catch(() => null)) as
        | { ok: true; message?: string }
        | { ok: false; error?: string }
        | null;

      if (!res.ok || !data || ("ok" in data && data.ok === false)) {
        const message = data && "error" in data && data.error ? data.error : "Submission failed. Please try again.";
        throw new Error(message);
      }

      toast.success(data.message ?? "Application received. We’ll reach out soon.");
      setFormValues({
        fullName: "",
        email: "",
        phone: "",
        position: "junior-developer",
        yearsExperience: "",
        linkedin: "",
        portfolio: "",
        coverLetter: "",
        website: "",
      });
      setResumeFile(null);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Submission failed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const jobPostingsJsonLd = positions.map((pos) => ({
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: pos.title,
    description: `${pos.overview}\n\nResponsibilities:\n- ${pos.responsibilities.join(
      "\n- "
    )}\n\nRequired Skills:\n- ${pos.requiredSkills.join("\n- ")}\n\nBenefits:\n- ${pos.benefits.join(
      "\n- "
    )}`,
    hiringOrganization: {
      "@type": "Organization",
      name: COMPANY.name,
      sameAs: COMPANY.website,
    },
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressLocality: "New York",
        postalCode: "11753",
        addressCountry: "USA",
      },
    },
    employmentType: "FULL_TIME",
    identifier: {
      "@type": "PropertyValue",
      name: COMPANY.name,
      value: pos.id,
    },
    url: absoluteUrl("/careers"),
  }));

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title={`Careers | ${COMPANY.name}`}
        description="Explore careers at 3S SMART SOLUTIONS STAR INC. Apply for developer and IT roles and submit your resume securely through our application form."
        canonicalPath="/careers"
        jsonLd={[LOCAL_BUSINESS_JSON_LD, ...jobPostingsJsonLd]}
      />
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative pt-32 pb-20 overflow-hidden">
          <div className="hero-glow" />
          <ParticleField variant="matrix" />
          <div className="container-tight relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center max-w-4xl mx-auto"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
                <Briefcase size={16} />
                Careers
              </div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
                Join Our <span className="gradient-text">Team</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
                Build your career delivering secure, scalable technology solutions with{" "}
                {COMPANY.name}.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Why Work With Us */}
        <section className="section-padding">
          <div className="container-tight">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <span className="text-primary font-semibold text-sm tracking-wider uppercase mb-4 block">
                  Why Work With Us
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold mb-6">
                  A team built for <span className="gradient-text">excellence</span>
                </h2>
                <p className="text-muted-foreground text-lg mb-8">
                  We operate like a high-performance consulting team: clear standards, strong
                  mentorship, and ownership over outcomes. You’ll work on real engagements that
                  improve security, reliability, and measurable business performance.
                </p>
                <div className="space-y-3">
                  {[
                    "Enterprise delivery standards and best practices",
                    "Mentorship, code reviews, and professional development",
                    "Security-first mindset across every engagement",
                    "Clear expectations, clear feedback, and continuous improvement",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                      <span className="text-foreground">{item}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Application Form */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="p-8 rounded-2xl bg-card border border-border"
              >
                <h3 className="text-2xl font-bold mb-6">Career Application</h3>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <input
                    value={formValues.website}
                    onChange={(e) => setFormValues({ ...formValues, website: e.target.value })}
                    className="hidden"
                    tabIndex={-1}
                    aria-hidden="true"
                    autoComplete="off"
                    name="website"
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium mb-2">Full Name *</label>
                      <Input
                        required
                        className="h-12"
                        value={formValues.fullName}
                        onChange={(e) => setFormValues({ ...formValues, fullName: e.target.value })}
                        placeholder="Your full name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Email *</label>
                      <Input
                        required
                        type="email"
                        className="h-12"
                        value={formValues.email}
                        onChange={(e) => setFormValues({ ...formValues, email: e.target.value })}
                        placeholder="you@domain.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium mb-2">Phone *</label>
                      <Input
                        required
                        type="tel"
                        className="h-12"
                        value={formValues.phone}
                        onChange={(e) => setFormValues({ ...formValues, phone: e.target.value })}
                        placeholder={COMPANY.phoneDisplay}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Position *</label>
                      <select
                        required
                        value={formValues.position}
                        onChange={(e) =>
                          setFormValues({ ...formValues, position: e.target.value as PositionId })
                        }
                        className="w-full h-12 rounded-lg border border-input bg-background px-4 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                      >
                        <option value="intern-developer">Intern Developer</option>
                        <option value="junior-developer">Junior Developer</option>
                        <option value="senior-developer">Senior Developer</option>
                        <option value="network-it-professional">Network & IT Professional</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium mb-2">Years of Experience</label>
                      <Input
                        className="h-12"
                        value={formValues.yearsExperience}
                        onChange={(e) =>
                          setFormValues({ ...formValues, yearsExperience: e.target.value })
                        }
                        placeholder="e.g., 3"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">LinkedIn</label>
                      <Input
                        className="h-12"
                        value={formValues.linkedin}
                        onChange={(e) => setFormValues({ ...formValues, linkedin: e.target.value })}
                        placeholder="https://linkedin.com/in/..."
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Portfolio</label>
                    <Input
                      className="h-12"
                      value={formValues.portfolio}
                      onChange={(e) => setFormValues({ ...formValues, portfolio: e.target.value })}
                      placeholder="https://..."
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Cover Letter *</label>
                    <Textarea
                      required
                      rows={6}
                      value={formValues.coverLetter}
                      onChange={(e) =>
                        setFormValues({ ...formValues, coverLetter: e.target.value })
                      }
                      placeholder="Tell us why you're a strong fit for this role..."
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Resume Upload *</label>
                    <Input
                      required
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={(e) => setResumeFile(e.target.files?.[0] ?? null)}
                    />
                    <p className="mt-2 text-xs text-muted-foreground">
                      Accepted formats: PDF, DOC, DOCX
                    </p>
                  </div>

                  <Button
                    type="submit"
                    variant="gradient"
                    size="lg"
                    className="w-full"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      "Submitting..."
                    ) : (
                      <>
                        Submit Application
                        <Send size={18} />
                      </>
                    )}
                  </Button>
                </form>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Open Positions */}
        <section className="section-padding bg-secondary/30">
          <div className="container-tight">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center max-w-3xl mx-auto mb-16"
            >
              <span className="text-primary font-semibold text-sm tracking-wider uppercase mb-4 block">
                Open Positions
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
                Roles built for <span className="gradient-text">impact</span>
              </h2>
              <p className="text-lg text-muted-foreground">
                Explore opportunities across engineering and IT delivery. Apply using the form
                above.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {positions.map((pos, index) => (
                <motion.div
                  key={pos.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  className="p-8 rounded-2xl bg-card border border-border"
                >
                  <h3 className="text-2xl font-bold mb-3">{pos.title}</h3>
                  <p className="text-muted-foreground mb-6">{pos.overview}</p>

                  <div className="space-y-6">
                    <div>
                      <div className="font-semibold mb-2">Responsibilities</div>
                      <ul className="space-y-2">
                        {pos.responsibilities.map((item) => (
                          <li key={item} className="flex items-start gap-3">
                            <div className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0" />
                            <span className="text-sm text-muted-foreground">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <div className="font-semibold mb-2">Required Skills</div>
                      <ul className="space-y-2">
                        {pos.requiredSkills.map((item) => (
                          <li key={item} className="flex items-start gap-3">
                            <div className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0" />
                            <span className="text-sm text-muted-foreground">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <div className="font-semibold mb-2">Benefits</div>
                      <ul className="space-y-2">
                        {pos.benefits.map((item) => (
                          <li key={item} className="flex items-start gap-3">
                            <div className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0" />
                            <span className="text-sm text-muted-foreground">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Careers;

