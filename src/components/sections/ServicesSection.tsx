import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { 
  Search, 
  Code2, 
  Network, 
  Shield, 
  Cloud, 
  GraduationCap,
  ArrowRight 
} from "lucide-react";

const services = [
  {
    icon: Network,
    title: "Network Infrastructure Solutions",
    description: "Enterprise-grade network infrastructure design, implementation, and management for optimal connectivity and performance.",
    href: "/services#network",
    gradient: "from-[#0A68B5] to-[#013A67]",
  },
  {
    icon: Shield,
    title: "Firewall & Cybersecurity",
    description: "Protect your business with advanced firewall solutions, threat detection, and comprehensive security audits.",
    href: "/services#security",
    gradient: "from-[#013A67] to-[#0A68B5]",
  },
  {
    icon: Cloud,
    title: "DevOps Automation",
    description: "Streamline your development workflow with CI/CD pipelines, infrastructure as code, and cloud architecture on AWS.",
    href: "/services#devops",
    gradient: "from-[#0072C6] to-[#013A67]",
  },
  {
    icon: Code2,
    title: "Web Application Development",
    description: "Custom websites and web applications built with cutting-edge technologies. Scalable, secure, and designed for performance.",
    href: "/services#web",
    gradient: "from-[#013A67] to-[#0072C6]",
  },
  {
    icon: Search,
    title: "SEO Services",
    description: "Dominate search rankings and drive qualified traffic with data-driven SEO strategies and comprehensive digital marketing campaigns.",
    href: "/services#seo",
    gradient: "from-[#0072C6] to-[#0A68B5]",
  },
  {
    icon: GraduationCap,
    title: "AWS Cloud Training",
    description: "Industry-recognized certification programs and hands-on training for AWS, DevOps, and cloud technologies.",
    href: "/training",
    gradient: "from-[#0A68B5] to-[#0072C6]",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export function ServicesSection() {
  return (
    <section className="section-padding relative overflow-hidden">
      <div className="container-tight">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-primary font-semibold text-sm tracking-wider uppercase mb-4 block">
            Our Services
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
            Comprehensive Tech Solutions for{" "}
            <span className="gradient-text">Modern Businesses</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            From strategy to execution, we provide end-to-end technology services 
            that help businesses thrive in the digital age.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service) => (
            <motion.div key={service.title} variants={itemVariants}>
              <Link
                to={service.href}
                className="group block h-full p-8 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1"
              >
                {/* Icon */}
                <div
                  className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}
                >
                  <service.icon className="w-7 h-7 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  {service.description}
                </p>

                {/* Link */}
                <div className="flex items-center gap-2 text-primary font-medium text-sm">
                  Learn more
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
