import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { 
  Target, 
  Eye, 
  Users, 
  Award,
  ArrowRight,
  MapPin,
  Calendar,
  Lightbulb,
  Heart
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ParticleField } from "@/components/ParticleField";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CTASection } from "@/components/sections/CTASection";
import { COMPANY } from "@/lib/company";
import { SEO } from "@/components/SEO";
import { LOCAL_BUSINESS_JSON_LD } from "@/lib/seo";

const values = [
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "We stay at the forefront of technology, continuously exploring new solutions to solve complex problems.",
  },
  {
    icon: Users,
    title: "Client-Centric",
    description: "Your success is our success. We build lasting partnerships and deliver solutions tailored to your needs.",
  },
  {
    icon: Award,
    title: "Excellence",
    description: "We hold ourselves to the highest standards, delivering quality that exceeds expectations every time.",
  },
  {
    icon: Heart,
    title: "Integrity",
    description: "Transparency and honesty guide everything we do. We build trust through reliable, ethical practices.",
  },
];

const milestones = [
  { year: "2019", event: "Founded in New York" },
  { year: "2020", event: "Expanded to 50+ clients" },
  { year: "2021", event: "Launched AWS Training Program" },
  { year: "2022", event: "Reached 200+ successful projects" },
  { year: "2023", event: "Opened enterprise solutions division" },
  { year: "2024", event: "500+ projects delivered" },
];

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEO
        title={`About | ${COMPANY.name}`}
        description="Learn about 3S SMART SOLUTIONS STAR INC—our mission, values, and enterprise approach to IT services, cybersecurity, and cloud solutions in New York."
        canonicalPath="/about"
        jsonLd={LOCAL_BUSINESS_JSON_LD}
      />
      <Navbar />
      <main>
        {/* Hero Section */}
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
                <MapPin size={16} />
                New York 11753
                <span className="w-1 h-1 rounded-full bg-primary" />
                <Calendar size={16} />
                Est. 2019
              </div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
                We're Building the Future of{" "}
                <span className="gradient-text">Technology</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
                A New York-based technology company dedicated to helping businesses 
                thrive through innovative digital solutions.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Story Section */}
        <section className="section-padding">
          <div className="container-tight">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <span className="text-primary font-semibold text-sm tracking-wider uppercase mb-4 block">
                  Our Story
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold mb-6">
                  From Startup to Industry Leader
                </h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    Founded in 2019 in New York, {COMPANY.name} began with a simple mission: to
                    make premium technology solutions accessible to businesses of all sizes.
                  </p>
                  <p>
                    What started as a small team of passionate technologists has grown 
                    into a full-service technology company serving clients across 
                    industries—from ambitious startups to Fortune 500 enterprises.
                  </p>
                  <p>
                    Today, we're proud to have delivered over 500 successful projects, 
                    helping our clients achieve their digital transformation goals and 
                    stay ahead in an ever-evolving technological landscape.
                  </p>
                </div>
                <Button variant="gradient" size="lg" className="mt-8" asChild>
                  <Link to="/contact">
                    Work With Us
                    <ArrowRight size={18} />
                  </Link>
                </Button>
              </motion.div>

              {/* Timeline */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="relative"
              >
                <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary to-accent" />
                <div className="space-y-8">
                  {milestones.map((milestone, index) => (
                    <motion.div
                      key={milestone.year}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="flex items-center gap-6 pl-12 relative"
                    >
                      <div className="absolute left-0 w-8 h-8 rounded-full bg-background border-2 border-primary flex items-center justify-center">
                        <div className="w-3 h-3 rounded-full bg-primary" />
                      </div>
                      <div className="flex-1 p-4 rounded-xl bg-card border border-border">
                        <div className="text-primary font-bold">{milestone.year}</div>
                        <div className="text-foreground">{milestone.event}</div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="section-padding bg-secondary/30">
          <div className="container-tight">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="p-8 rounded-2xl bg-card border border-border"
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-6">
                  <Target className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
                <p className="text-muted-foreground">
                  To empower businesses with innovative technology solutions that 
                  drive growth, enhance security, and deliver measurable results. 
                  We're committed to making enterprise-grade technology accessible 
                  to organizations of all sizes.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="p-8 rounded-2xl bg-card border border-border"
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-accent to-primary flex items-center justify-center mb-6">
                  <Eye className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
                <p className="text-muted-foreground">
                  To be the most trusted technology partner for businesses seeking 
                  digital excellence. We envision a world where every organization 
                  has access to the tools and expertise needed to compete and 
                  succeed in the digital economy.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="section-padding">
          <div className="container-tight">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center max-w-3xl mx-auto mb-16"
            >
              <span className="text-primary font-semibold text-sm tracking-wider uppercase mb-4 block">
                Our Values
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
                What <span className="gradient-text">Drives Us</span>
              </h2>
              <p className="text-lg text-muted-foreground">
                Our core values shape everything we do, from how we build products 
                to how we serve our clients.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="text-center p-6"
                >
                  <div className="w-16 h-16 mx-auto rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                    <value.icon size={32} />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                  <p className="text-muted-foreground text-sm">
                    {value.description}
                  </p>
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

export default About;
