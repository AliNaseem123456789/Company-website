import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Calendar, Clock, ArrowRight, Tag, User, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CTASection } from "@/components/sections/CTASection";

const categories = [
  "All",
  "SEO",
  "Web Development",
  "Cybersecurity",
  "DevOps",
  "Cloud & AWS",
  "Networking",
];

const blogPosts = [
  {
    slug: "top-seo-strategies-2025",
    title: "Top SEO Strategies for New York Businesses in 2025",
    excerpt:
      "Discover the latest search engine optimization techniques that are helping NYC businesses dominate local and national search rankings.",
    category: "SEO",
    author: "Marketing Team",
    date: "Jan 28, 2025",
    readTime: "8 min read",
    image: "from-[#0072C6] to-[#0A68B5]",
    featured: true,
  },
  {
    slug: "react-vs-nextjs-enterprise",
    title: "React vs Next.js: Choosing the Right Framework for Enterprise Apps",
    excerpt:
      "A comprehensive comparison of React and Next.js for building scalable enterprise web applications with performance benchmarks.",
    category: "Web Development",
    author: "Engineering Team",
    date: "Jan 20, 2025",
    readTime: "12 min read",
    image: "from-[#013A67] to-[#0072C6]",
    featured: true,
  },
  {
    slug: "zero-trust-security-model",
    title: "Implementing Zero Trust Security for Small Businesses",
    excerpt:
      "Learn how to protect your business with a zero trust architecture — even on a limited budget. Practical steps for SMBs.",
    category: "Cybersecurity",
    author: "Security Team",
    date: "Jan 15, 2025",
    readTime: "10 min read",
    image: "from-[#0A68B5] to-[#013A67]",
    featured: false,
  },
  {
    slug: "cicd-pipeline-best-practices",
    title: "CI/CD Pipeline Best Practices for Faster, Safer Deployments",
    excerpt:
      "Streamline your release process with modern CI/CD patterns including GitOps, canary deployments, and automated rollbacks.",
    category: "DevOps",
    author: "DevOps Team",
    date: "Jan 10, 2025",
    readTime: "9 min read",
    image: "from-[#0072C6] to-[#013A67]",
    featured: false,
  },
  {
    slug: "aws-certification-guide-2025",
    title: "The Complete AWS Certification Roadmap for 2025",
    excerpt:
      "From Cloud Practitioner to Solutions Architect Professional — plan your AWS certification journey with our step-by-step guide.",
    category: "Cloud & AWS",
    author: "Training Team",
    date: "Jan 5, 2025",
    readTime: "15 min read",
    image: "from-[#013A67] to-[#0A68B5]",
    featured: false,
  },
  {
    slug: "network-performance-optimization",
    title: "5 Network Performance Fixes That Reduce Latency by 60%",
    excerpt:
      "Real-world network optimization strategies used by our engineers to dramatically improve enterprise connectivity and uptime.",
    category: "Networking",
    author: "Infrastructure Team",
    date: "Dec 28, 2024",
    readTime: "7 min read",
    image: "from-[#0A68B5] to-[#0072C6]",
    featured: false,
  },
  {
    slug: "local-seo-google-business",
    title: "Local SEO: How to Rank #1 on Google Maps in NYC",
    excerpt:
      "Step-by-step guide to optimizing your Google Business Profile and local citations to attract more customers in New York City.",
    category: "SEO",
    author: "Marketing Team",
    date: "Dec 20, 2024",
    readTime: "6 min read",
    image: "from-[#0072C6] to-[#0A68B5]",
    featured: false,
  },
  {
    slug: "kubernetes-vs-docker-swarm",
    title: "Kubernetes vs Docker Swarm: Which Container Orchestration to Choose?",
    excerpt:
      "An in-depth technical comparison to help you pick the right orchestration tool for your microservices architecture.",
    category: "DevOps",
    author: "Engineering Team",
    date: "Dec 15, 2024",
    readTime: "11 min read",
    image: "from-[#0072C6] to-[#013A67]",
    featured: false,
  },
  {
    slug: "website-speed-optimization",
    title: "Website Speed Optimization: Core Web Vitals Checklist",
    excerpt:
      "Improve your Core Web Vitals scores with this actionable checklist covering LCP, FID, and CLS optimization techniques.",
    category: "Web Development",
    author: "Engineering Team",
    date: "Dec 10, 2024",
    readTime: "8 min read",
    image: "from-[#013A67] to-[#0072C6]",
    featured: false,
  },
];

const Blog = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredPosts =
    activeCategory === "All"
      ? blogPosts
      : blogPosts.filter((post) => post.category === activeCategory);

  const featuredPosts = blogPosts.filter((post) => post.featured);
  const showFeatured = activeCategory === "All";

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative pt-32 pb-20 overflow-hidden">
          <div className="hero-glow" />
          <div className="container-tight relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center max-w-4xl mx-auto"
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
                <Zap size={16} />
                Insights & Resources
              </span>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
                Blog &{" "}
                <span className="gradient-text">Tech Insights</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
                Expert articles on SEO, web development, cybersecurity, DevOps,
                and cloud technologies to help your business stay ahead.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Categories */}
        <section className="pb-12">
          <div className="container-tight">
            <div className="flex flex-wrap gap-3 justify-center">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                    activeCategory === cat
                      ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                      : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Posts */}
        {showFeatured && (
          <section className="pb-20">
            <div className="container-tight">
              <h2 className="text-2xl font-bold mb-8">Featured Articles</h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {featuredPosts.map((post, index) => (
                  <motion.article
                    key={post.slug}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="group relative rounded-2xl border border-border bg-card overflow-hidden hover:border-primary/30 transition-all duration-300"
                  >
                    <div
                      className={`h-48 bg-gradient-to-br ${post.image} opacity-80 group-hover:opacity-100 transition-opacity`}
                    />
                    <div className="p-6">
                      <Badge variant="secondary" className="mb-3">
                        <Tag size={12} className="mr-1" />
                        {post.category}
                      </Badge>
                      <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                        {post.title}
                      </h3>
                      <p className="text-muted-foreground mb-4 line-clamp-2">
                        {post.excerpt}
                      </p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <User size={14} />
                            {post.author}
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar size={14} />
                            {post.date}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock size={14} />
                            {post.readTime}
                          </span>
                        </div>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* All Posts Grid */}
        <section className="section-padding">
          <div className="container-tight">
            {showFeatured && (
              <h2 className="text-2xl font-bold mb-8">All Articles</h2>
            )}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts.map((post, index) => (
                <motion.article
                  key={post.slug}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="group rounded-2xl border border-border bg-card overflow-hidden hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300"
                >
                  <div
                    className={`h-36 bg-gradient-to-br ${post.image} opacity-70 group-hover:opacity-90 transition-opacity`}
                  />
                  <div className="p-5">
                    <Badge variant="secondary" className="mb-3 text-xs">
                      <Tag size={10} className="mr-1" />
                      {post.category}
                    </Badge>
                    <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Calendar size={12} />
                        {post.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock size={12} />
                        {post.readTime}
                      </span>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>

            {filteredPosts.length === 0 && (
              <div className="text-center py-20">
                <p className="text-muted-foreground text-lg">
                  No articles found in this category yet.
                </p>
              </div>
            )}
          </div>
        </section>

        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default Blog;
