import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Calendar, Clock, User, Tag, Share2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CTASection } from "@/components/sections/CTASection";
import { blogPosts } from "@/data/blogContent";
import { blogImages } from "@/data/blogImages";
import { SEO } from "@/components/SEO";
import { LOCAL_BUSINESS_JSON_LD, absoluteUrl } from "@/lib/seo";
import { COMPANY } from "@/lib/company";


const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="pt-32 pb-20">
          <div className="container-tight text-center">
            <h1 className="text-4xl font-bold mb-4">Article Not Found</h1>
            <p className="text-muted-foreground mb-8">
              The blog post you're looking for doesn't exist.
            </p>
            <Button asChild>
              <Link to="/blog">
                <ArrowLeft size={16} className="mr-2" />
                Back to Blog
              </Link>
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const relatedPosts = blogPosts
    .filter((p) => p.category === post.category && p.slug !== post.slug)
    .slice(0, 3);

  const canonicalPath = `/blog/${post.slug}`;
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.metaDescription,
    author: { "@type": "Organization", name: COMPANY.name },
    publisher: { "@type": "Organization", name: COMPANY.name },
    datePublished: post.date,
    mainEntityOfPage: absoluteUrl(canonicalPath),
  };

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title={`${post.title} | ${COMPANY.name}`}
        description={post.metaDescription}
        canonicalPath={canonicalPath}
        ogType="article"
        jsonLd={[LOCAL_BUSINESS_JSON_LD, articleJsonLd]}
      />
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative pt-32 pb-16 overflow-hidden">
          <div className="hero-glow" />
          <div className="container-tight relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="max-w-4xl mx-auto"
            >
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-8"
              >
                <ArrowLeft size={16} />
                Back to Blog
              </Link>

              <Badge variant="secondary" className="mb-4">
                <Tag size={12} className="mr-1" />
                {post.category}
              </Badge>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 leading-tight">
                {post.title}
              </h1>

              <p className="text-lg text-muted-foreground mb-8">
                {post.excerpt}
              </p>

              <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground border-b border-border pb-8">
                <span className="flex items-center gap-2">
                  <User size={16} />
                  {post.author}
                </span>
                <span className="flex items-center gap-2">
                  <Calendar size={16} />
                  {post.date}
                </span>
                <span className="flex items-center gap-2">
                  <Clock size={16} />
                  {post.readTime}
                </span>
              </div>

              {blogImages[post.slug] && (
                <img 
                  loading="lazy"
                  decoding="async"
                  src={blogImages[post.slug]} 
                  alt={post.title} 
                  className="w-full max-h-[400px] object-cover rounded-2xl mt-8"
                />
              )}
            </motion.div>
          </div>
        </section>

        {/* Article Content */}
        <section className="pb-20">
          <div className="container-tight">
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="max-w-4xl mx-auto prose prose-invert prose-lg 
                prose-headings:font-bold prose-headings:text-foreground
                prose-h2:text-2xl prose-h2:mt-12 prose-h2:mb-4
                prose-h3:text-xl prose-h3:mt-8 prose-h3:mb-3
                prose-p:text-muted-foreground prose-p:leading-relaxed
                prose-a:text-primary prose-a:no-underline hover:prose-a:underline
                prose-strong:text-foreground
                prose-li:text-muted-foreground
                prose-table:text-sm
                prose-th:text-foreground prose-th:font-semibold prose-th:bg-secondary/50 prose-th:px-4 prose-th:py-2
                prose-td:px-4 prose-td:py-2 prose-td:text-muted-foreground prose-td:border-border
                prose-hr:border-border
                prose-code:text-primary prose-code:bg-secondary/50 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-sm
                prose-pre:bg-secondary/30 prose-pre:border prose-pre:border-border prose-pre:rounded-xl
                prose-blockquote:border-primary prose-blockquote:text-muted-foreground
                max-w-none"
              dangerouslySetInnerHTML={{ __html: formatMarkdown(post.content) }}
            />
          </div>
        </section>

        {/* Keywords/Tags */}
        <section className="pb-12">
          <div className="container-tight">
            <div className="max-w-4xl mx-auto">
              <div className="flex flex-wrap gap-2 border-t border-border pt-8">
                {post.keywords.map((keyword) => (
                  <Badge key={keyword} variant="outline" className="text-xs">
                    {keyword}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Related Posts */}
        {relatedPosts.length > 0 && (
          <section className="section-padding border-t border-border">
            <div className="container-tight">
              <h2 className="text-2xl font-bold mb-8">Related Articles</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedPosts.map((rp) => (
                  <Link
                    key={rp.slug}
                    to={`/blog/${rp.slug}`}
                    className="group rounded-2xl border border-border bg-card overflow-hidden hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300"
                  >
                    {blogImages[rp.slug] ? (
                      <img loading="lazy" decoding="async" src={blogImages[rp.slug]} alt={rp.title} className="h-32 w-full object-cover opacity-70 group-hover:opacity-90 transition-opacity" />
                    ) : (
                      <div className={`h-32 bg-gradient-to-br ${rp.image} opacity-70 group-hover:opacity-90 transition-opacity`} />
                    )}
                    <div className="p-5">
                      <Badge variant="secondary" className="mb-3 text-xs">
                        {rp.category}
                      </Badge>
                      <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors line-clamp-2">
                        {rp.title}
                      </h3>
                      <p className="text-muted-foreground text-sm line-clamp-2">
                        {rp.excerpt}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

function formatMarkdown(content: string): string {
  let html = content.trim();

  // Code blocks (``` ... ```)
  html = html.replace(/```(\w*)\n([\s\S]*?)```/g, (_, lang, code) => {
    return `<pre><code class="language-${lang}">${code
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")}</code></pre>`;
  });

  // Inline code
  html = html.replace(
    /`([^`]+)`/g,
    "<code>$1</code>"
  );

  // Tables
  html = html.replace(
    /^\|(.+)\|\s*\n\|[-| :]+\|\s*\n((?:\|.+\|\s*\n?)*)/gm,
    (match, headerRow, bodyRows) => {
      const headers = headerRow
        .split("|")
        .map((h: string) => h.trim())
        .filter(Boolean);
      const rows = bodyRows
        .trim()
        .split("\n")
        .map((row: string) =>
          row
            .split("|")
            .map((c: string) => c.trim())
            .filter(Boolean)
        );

      let table = '<div class="overflow-x-auto my-6"><table><thead><tr>';
      headers.forEach((h: string) => {
        table += `<th>${formatInline(h)}</th>`;
      });
      table += "</tr></thead><tbody>";
      rows.forEach((row: string[]) => {
        table += "<tr>";
        row.forEach((cell: string) => {
          table += `<td>${formatInline(cell)}</td>`;
        });
        table += "</tr>";
      });
      table += "</tbody></table></div>";
      return table;
    }
  );

  // Headings
  html = html.replace(/^### (.+)$/gm, "<h3>$1</h3>");
  html = html.replace(/^## (.+)$/gm, "<h2>$1</h2>");
  html = html.replace(/^# (.+)$/gm, "<h1>$1</h1>");

  // Horizontal rules
  html = html.replace(/^---$/gm, "<hr />");

  // Unordered lists (handle checkbox lists too)
  html = html.replace(/^- \[ \] (.+)$/gm, '<li class="flex items-start gap-2"><span class="mt-1.5 w-4 h-4 border border-border rounded shrink-0"></span><span>$1</span></li>');
  html = html.replace(/^- \[x\] (.+)$/gm, '<li class="flex items-start gap-2"><span class="mt-1.5 w-4 h-4 bg-primary rounded shrink-0"></span><span>$1</span></li>');
  html = html.replace(/^- (.+)$/gm, "<li>$1</li>");

  // Ordered lists
  html = html.replace(/^\d+\. (.+)$/gm, "<li>$1</li>");

  // Wrap consecutive <li> in <ul>
  html = html.replace(/((?:<li[^>]*>.*<\/li>\s*)+)/g, "<ul>$1</ul>");

  // Paragraphs
  const lines = html.split("\n\n");
  html = lines
    .map((block) => {
      const trimmed = block.trim();
      if (!trimmed) return "";
      if (
        trimmed.startsWith("<h") ||
        trimmed.startsWith("<ul") ||
        trimmed.startsWith("<ol") ||
        trimmed.startsWith("<table") ||
        trimmed.startsWith("<div") ||
        trimmed.startsWith("<pre") ||
        trimmed.startsWith("<hr") ||
        trimmed.startsWith("<blockquote")
      ) {
        return trimmed;
      }
      return `<p>${trimmed}</p>`;
    })
    .join("\n\n");

  // Inline formatting
  html = formatInline(html);

  return html;
}

function formatInline(text: string): string {
  // Bold
  text = text.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  // Italic
  text = text.replace(/\*(.+?)\*/g, "<em>$1</em>");
  // Links
  text = text.replace(
    /\[([^\]]+)\]\(([^)]+)\)/g,
    '<a href="$2">$1</a>'
  );
  return text;
}

export default BlogPost;
