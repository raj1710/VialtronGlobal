import { useQuery } from "@tanstack/react-query";
import SEOHead from "@/components/ui/seo-head";
import BlogCard from "@/components/ui/blog-card";
import LoadingSpinner from "@/components/ui/loading-spinner";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import type { Blog } from "@shared/schema";

export default function BlogPage() {
  const { data: blogs, isLoading } = useQuery<Blog[]>({
    queryKey: ["/api/blogs"],
  });

  return (
    <>
      <SEOHead
        title="Trade Insights & Industry News | Vialtron Blog"
        description="Stay updated with the latest trade regulations, market insights, shipping trends, and import-export industry news from Vialtron's expert team."
        keywords="trade news, import export insights, shipping trends, customs regulations, international trade blog"
      />

      {/* Hero Section */}
      <section className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-6" data-testid="blog-hero-title">
              Trade Insights & Industry News
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed" data-testid="blog-hero-subtitle">
              Stay ahead of the curve with expert insights on international trade, 
              regulatory updates, and industry best practices.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-12 bg-background border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            <Button variant="outline" size="sm" data-testid="category-all">All Articles</Button>
            <Button variant="ghost" size="sm" data-testid="category-regulations">Regulations</Button>
            <Button variant="ghost" size="sm" data-testid="category-logistics">Logistics</Button>
            <Button variant="ghost" size="sm" data-testid="category-technology">Technology</Button>
            <Button variant="ghost" size="sm" data-testid="category-market-insights">Market Insights</Button>
            <Button variant="ghost" size="sm" data-testid="category-case-studies">Case Studies</Button>
          </div>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {isLoading ? (
            <LoadingSpinner />
          ) : blogs && blogs.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogs.map((blog) => (
                <BlogCard key={blog.id} blog={blog} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="fas fa-blog text-muted-foreground text-3xl"></i>
              </div>
              <h3 className="text-2xl font-semibold text-foreground mb-4">No Articles Available</h3>
              <p className="text-muted-foreground mb-6">
                We're working on publishing insightful content. Please check back soon!
              </p>
              <Link href="/contact">
                <Button data-testid="blog-empty-contact">Contact Us for Updates</Button>
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">Stay Informed</h2>
          <p className="text-xl text-primary-foreground/90 mb-8 leading-relaxed">
            Subscribe to our newsletter for the latest trade insights, regulatory updates, 
            and industry trends delivered straight to your inbox.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg text-foreground"
              data-testid="newsletter-email-input"
            />
            <Button className="bg-accent hover:bg-accent/90 text-accent-foreground px-6 py-3" data-testid="newsletter-subscribe">
              Subscribe
            </Button>
          </div>
          <p className="text-sm text-primary-foreground/70 mt-4">
            No spam, unsubscribe at any time.
          </p>
        </div>
      </section>

      {/* Recent Topics */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">Popular Topics</h2>
            <p className="text-lg text-muted-foreground">
              Explore the most discussed topics in international trade
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-card rounded-lg p-6 border border-border hover:shadow-lg transition-all duration-300" data-testid="topic-regulations">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <i className="fas fa-gavel text-primary text-xl"></i>
              </div>
              <h3 className="text-lg font-semibold text-card-foreground mb-2">Trade Regulations</h3>
              <p className="text-muted-foreground text-sm mb-4">
                Latest updates on customs regulations, tariffs, and compliance requirements
              </p>
              <Button variant="ghost" size="sm" className="p-0 h-auto text-primary">
                Explore Articles <i className="fas fa-arrow-right ml-1"></i>
              </Button>
            </div>

            <div className="bg-card rounded-lg p-6 border border-border hover:shadow-lg transition-all duration-300" data-testid="topic-logistics">
              <div className="w-12 h-12 bg-secondary/20 rounded-lg flex items-center justify-center mb-4">
                <i className="fas fa-shipping-fast text-secondary text-xl"></i>
              </div>
              <h3 className="text-lg font-semibold text-card-foreground mb-2">Shipping & Logistics</h3>
              <p className="text-muted-foreground text-sm mb-4">
                Best practices for efficient shipping, warehousing, and supply chain management
              </p>
              <Button variant="ghost" size="sm" className="p-0 h-auto text-primary">
                Explore Articles <i className="fas fa-arrow-right ml-1"></i>
              </Button>
            </div>

            <div className="bg-card rounded-lg p-6 border border-border hover:shadow-lg transition-all duration-300" data-testid="topic-technology">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                <i className="fas fa-microchip text-accent text-xl"></i>
              </div>
              <h3 className="text-lg font-semibold text-card-foreground mb-2">Trade Technology</h3>
              <p className="text-muted-foreground text-sm mb-4">
                How technology is transforming international trade and logistics operations
              </p>
              <Button variant="ghost" size="sm" className="p-0 h-auto text-primary">
                Explore Articles <i className="fas fa-arrow-right ml-1"></i>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
