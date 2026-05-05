import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { 
  GraduationCap,
  Cloud,
  Code,
  Server,
  Award,
  Users,
  Clock,
  CheckCircle2,
  ArrowRight,
  Star,
  Briefcase
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ParticleField } from "@/components/ParticleField";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CTASection } from "@/components/sections/CTASection";
import { COMPANY } from "@/lib/company";
import { SEO } from "@/components/SEO";
import { LOCAL_BUSINESS_JSON_LD } from "@/lib/seo";

const courses = [
  {
    title: "AWS Solutions Architect",
    level: "Associate",
    duration: "8 weeks",
    description: "Master AWS cloud architecture and prepare for the AWS Solutions Architect certification.",
    topics: ["EC2 & Compute", "VPC & Networking", "S3 & Storage", "IAM & Security", "Database Services", "Serverless"],
    icon: Cloud,
    gradient: "from-[#0072C6] to-[#0A68B5]",
  },
  {
    title: "DevOps Engineering",
    level: "Professional",
    duration: "12 weeks",
    description: "Learn CI/CD, infrastructure as code, and modern DevOps practices used by top tech companies.",
    topics: ["CI/CD Pipelines", "Docker & Kubernetes", "Terraform", "Jenkins", "Monitoring", "GitOps"],
    icon: Code,
    gradient: "from-[#013A67] to-[#0072C6]",
  },
  {
    title: "AWS Cloud Practitioner",
    level: "Foundational",
    duration: "4 weeks",
    description: "Perfect for beginners. Get a comprehensive introduction to AWS cloud fundamentals.",
    topics: ["Cloud Concepts", "AWS Services", "Security", "Pricing", "Support", "Best Practices"],
    icon: Server,
    gradient: "from-[#0A68B5] to-[#013A67]",
  },
];

const benefits = [
  {
    icon: Award,
    title: "Industry Certifications",
    description: "Prepare for AWS and DevOps certifications with our expert-led curriculum.",
  },
  {
    icon: Users,
    title: "Hands-on Labs",
    description: "Practice with real AWS environments and industry-standard tools.",
  },
  {
    icon: Briefcase,
    title: "Career Support",
    description: "Resume reviews, interview prep, and job placement assistance.",
  },
  {
    icon: Clock,
    title: "Flexible Learning",
    description: "Self-paced online learning with live instructor support sessions.",
  },
];

const stats = [
  { value: "1,500+", label: "Students Trained" },
  { value: "95%", label: "Pass Rate" },
  { value: "40%", label: "Avg. Salary Increase" },
  { value: "200+", label: "Partner Companies" },
];

const Training = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEO
        title={`Cloud Training | ${COMPANY.name}`}
        description="AWS and cloud training programs designed to accelerate careers—hands-on labs, certification prep, and practical DevOps skills in New York."
        canonicalPath="/training"
        jsonLd={LOCAL_BUSINESS_JSON_LD}
      />
      <Navbar />
      <main>
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 overflow-hidden">
          <div className="hero-glow" />
          <ParticleField variant="cloud" />
          <div className="container-tight relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center max-w-4xl mx-auto"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
                <GraduationCap size={16} />
                AWS & Cloud Training
              </div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
                Launch Your <span className="gradient-text">Cloud Career</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
                Industry-recognized AWS certifications and DevOps training programs 
                designed to accelerate your career in cloud technology.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button variant="hero" asChild>
                  <Link to="/contact">
                    Enroll Now
                    <ArrowRight size={18} />
                  </Link>
                </Button>
                <Button variant="hero-outline" asChild>
                  <a href="#courses">
                    View Courses
                  </a>
                </Button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-16 bg-secondary/30">
          <div className="container-tight">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">
                    {stat.value}
                  </div>
                  <div className="text-muted-foreground">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Courses */}
        <section id="courses" className="section-padding">
          <div className="container-tight">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center max-w-3xl mx-auto mb-16"
            >
              <span className="text-primary font-semibold text-sm tracking-wider uppercase mb-4 block">
                Our Programs
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
                Choose Your <span className="gradient-text">Learning Path</span>
              </h2>
              <p className="text-lg text-muted-foreground">
                From beginner to advanced, our programs are designed to take you 
                from where you are to where you want to be.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {courses.map((course, index) => (
                <motion.div
                  key={course.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="p-8 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 flex flex-col"
                >
                  <div
                    className={`w-14 h-14 rounded-xl bg-gradient-to-br ${course.gradient} flex items-center justify-center mb-6`}
                  >
                    <course.icon className="w-7 h-7 text-white" />
                  </div>

                  <div className="flex items-center gap-2 mb-4">
                    <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
                      {course.level}
                    </span>
                    <span className="text-sm text-muted-foreground flex items-center gap-1">
                      <Clock size={14} />
                      {course.duration}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold mb-3">{course.title}</h3>
                  <p className="text-muted-foreground text-sm mb-6">
                    {course.description}
                  </p>

                  <div className="flex-1">
                    <p className="text-sm font-semibold mb-3">What you'll learn:</p>
                    <div className="grid grid-cols-2 gap-2">
                      {course.topics.map((topic) => (
                        <div
                          key={topic}
                          className="flex items-center gap-2 text-sm text-muted-foreground"
                        >
                          <CheckCircle2 size={14} className="text-primary shrink-0" />
                          {topic}
                        </div>
                      ))}
                    </div>
                  </div>

                  <Button variant="gradient" className="w-full mt-8" asChild>
                    <Link to="/contact">
                      Enroll Now
                      <ArrowRight size={16} />
                    </Link>
                  </Button>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits */}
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
                Why Choose Us
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
                The {COMPANY.name} <span className="gradient-text">Advantage</span>
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="p-6 rounded-2xl bg-card border border-border text-center"
                >
                  <div className="w-14 h-14 mx-auto rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                    <benefit.icon size={28} />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{benefit.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    {benefit.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonial */}
        <section className="section-padding">
          <div className="container-tight">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="max-w-3xl mx-auto text-center"
            >
              <div className="flex justify-center gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={24} className="fill-primary text-primary" />
                ))}
              </div>
              <blockquote className="text-2xl md:text-3xl font-medium mb-8">
                "The AWS training at {COMPANY.name} completely transformed my career. I went 
                from a junior developer to a Cloud Architect role with a 60% salary increase."
              </blockquote>
              <div className="flex items-center justify-center gap-4">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-semibold text-lg">
                  J
                </div>
                <div className="text-left">
                  <div className="font-semibold">James Wilson</div>
                  <div className="text-sm text-muted-foreground">
                    Cloud Architect at Amazon
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default Training;
