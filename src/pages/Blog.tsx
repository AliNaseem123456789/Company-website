import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Calendar, Clock, ArrowRight, Tag, User, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ParticleField } from "@/components/ParticleField";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CTASection } from "@/components/sections/CTASection";
import { blogPosts } from "@/data/blogContent";
import { blogImages } from "@/data/blogImages";
import { SEO } from "@/components/SEO";
import { LOCAL_BUSINESS_JSON_LD } from "@/lib/seo";
import { COMPANY } from "@/lib/company";

const categories = [
  "All",
  "SEO",
  "Web Development",
  "Cybersecurity",
  "DevOps",
  "Cloud & AWS",
  "Networking",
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
      <SEO
        title={`Blog | ${COMPANY.name}`}
        description="Enterprise insights on IT services, cybersecurity, DevOps, cloud, and SEO for New York businesses—practical guides and technical resources."
        canonicalPath="/blog"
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
                  >
                    <Link
                      to={`/blog/${post.slug}`}
                      className="group block h-full rounded-2xl border border-border bg-card overflow-hidden hover:border-primary/30 transition-all duration-300"
                    >
                      {blogImages[post.slug] ? (
                        <img loading="lazy" decoding="async" src={blogImages[post.slug]} alt={post.title} className="h-48 w-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                      ) : (
                        <div className={`h-48 bg-gradient-to-br ${post.image} opacity-80 group-hover:opacity-100 transition-opacity`} />
                      )}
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
                    </Link>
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
                >
                  <Link
                    to={`/blog/${post.slug}`}
                    className="group block h-full rounded-2xl border border-border bg-card overflow-hidden hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300"
                  >
                    {blogImages[post.slug] ? (
                      <img loading="lazy" decoding="async" src={blogImages[post.slug]} alt={post.title} className="h-36 w-full object-cover opacity-70 group-hover:opacity-90 transition-opacity" />
                    ) : (
                      <div className={`h-36 bg-gradient-to-br ${post.image} opacity-70 group-hover:opacity-90 transition-opacity`} />
                    )}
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
                  </Link>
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
