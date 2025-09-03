import { useQuery } from "@tanstack/react-query";
import { useRoute } from "wouter";
import SEOHead from "@/components/ui/seo-head";
import LoadingSpinner from "@/components/ui/loading-spinner";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import type { Blog } from "@shared/schema";

export default function BlogDetail() {
  const [, params] = useRoute("/blog/:slug");
  const slug = params?.slug;

  const { data: blog, isLoading, error } = useQuery<Blog>({
    queryKey: ["/api/blogs", slug],
    enabled: !!slug,
  });

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (error || !blog) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
            <i className="fas fa-exclamation-triangle text-muted-foreground text-3xl"></i>
          </div>
          <h1 className="text-2xl font-semibold text-foreground mb-4">Article Not Found</h1>
          <p className="text-muted-foreground mb-6">
            The article you're looking for doesn't exist or has been removed.
          </p>
          <Link href="/blog">
            <Button>Back to Blog</Button>
          </Link>
        </div>
      </div>
    );
  }

  const formatDate = (date: string | Date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const estimatedReadTime = Math.ceil(blog.content.split(' ').length / 200);

  return (
    <>
      <SEOHead
        title={`${blog.title} | Vialtron Blog`}
        description={blog.excerpt || blog.content.substring(0, 160)}
        keywords="trade insights, import export, international trade, shipping, logistics"
        ogImage={blog.imageUrl || undefined}
      />

      {/* Article Header */}
      <article className="py-12 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumbs */}
          <nav className="flex items-center space-x-2 text-sm text-muted-foreground mb-8" data-testid="breadcrumbs">
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <i className="fas fa-chevron-right text-xs"></i>
            <Link href="/blog" className="hover:text-primary transition-colors">Blog</Link>
            <i className="fas fa-chevron-right text-xs"></i>
            <span className="text-foreground">{blog.title}</span>
          </nav>

          {/* Article Meta */}
          <div className="mb-8">
            <h1 className="text-3xl lg:text-4xl font-bold text-foreground mb-4 leading-tight" data-testid="blog-detail-title">
              {blog.title}
            </h1>
            
            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-6" data-testid="blog-detail-meta">
              <div className="flex items-center gap-2">
                <i className="fas fa-calendar"></i>
                <span>{formatDate(blog.createdAt)}</span>
              </div>
              <div className="flex items-center gap-2">
                <i className="fas fa-clock"></i>
                <span>{estimatedReadTime} min read</span>
              </div>
              <div className="flex items-center gap-2">
                <i className="fas fa-user"></i>
                <span>Vialtron Team</span>
              </div>
            </div>

            {blog.imageUrl && (
              <div className="mb-8">
                <img 
                  src={blog.imageUrl} 
                  alt={blog.title}
                  className="w-full h-64 lg:h-96 object-cover rounded-xl shadow-lg"
                  data-testid="blog-detail-image"
                />
              </div>
            )}
          </div>

          {/* Article Content */}
          <div className="prose prose-lg max-w-none mb-12" data-testid="blog-detail-content">
            {blog.content.split('\n\n').map((paragraph, index) => (
              <p key={index} className="text-muted-foreground leading-relaxed mb-6">
                {paragraph}
              </p>
            ))}
          </div>

          {/* Social Sharing */}
          <div className="border-t border-b border-border py-8 mb-12">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-2">Share this article</h3>
                <p className="text-sm text-muted-foreground">Help others stay informed about trade insights</p>
              </div>
              <div className="flex items-center gap-3">
                <Button variant="outline" size="sm" data-testid="share-linkedin">
                  <i className="fab fa-linkedin mr-2"></i>
                  LinkedIn
                </Button>
                <Button variant="outline" size="sm" data-testid="share-twitter">
                  <i className="fab fa-twitter mr-2"></i>
                  Twitter
                </Button>
                <Button variant="outline" size="sm" data-testid="share-email">
                  <i className="fas fa-envelope mr-2"></i>
                  Email
                </Button>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex justify-between items-center">
            <Link href="/blog">
              <Button variant="outline" data-testid="back-to-blog">
                <i className="fas fa-arrow-left mr-2"></i>
                Back to Blog
              </Button>
            </Link>
            <Link href="/contact">
              <Button data-testid="contact-experts">
                Contact Our Experts
                <i className="fas fa-arrow-right ml-2"></i>
              </Button>
            </Link>
          </div>
        </div>
      </article>

      {/* Related Articles */}
      <section className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Related Articles</h2>
            <p className="text-muted-foreground">
              Continue reading about international trade and logistics
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Placeholder for related articles */}
            <div className="bg-card rounded-xl p-6 border border-border text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-blog text-primary text-2xl"></i>
              </div>
              <h3 className="text-lg font-semibold text-card-foreground mb-2">More Articles Coming Soon</h3>
              <p className="text-muted-foreground text-sm mb-4">
                We're working on bringing you more insights and industry updates
              </p>
              <Link href="/blog">
                <Button variant="outline" size="sm">View All Articles</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">Need Expert Guidance?</h2>
          <p className="text-xl text-primary-foreground/90 mb-8 leading-relaxed">
            Our team of trade experts is ready to help you navigate complex regulations 
            and optimize your import-export operations.
          </p>
          <Link href="/contact">
            <Button className="bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-4 rounded-lg font-semibold" data-testid="blog-cta-contact">
              Get Expert Consultation
            </Button>
          </Link>
        </div>
      </section>
    </>
  );
}
