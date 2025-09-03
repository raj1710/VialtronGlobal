import { useQuery } from "@tanstack/react-query";
import SEOHead from "@/components/ui/seo-head";
import TestimonialCard from "@/components/ui/testimonial-card";
import LoadingSpinner from "@/components/ui/loading-spinner";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import type { Testimonial } from "@shared/schema";

export default function Testimonials() {
  const { data: testimonials, isLoading } = useQuery<Testimonial[]>({
    queryKey: ["/api/testimonials"],
  });

  return (
    <>
      <SEOHead
        title="Client Testimonials | Vialtron - Trusted Import-Export Partner"
        description="Read what our clients say about Vialtron's import-export services. Discover success stories from businesses who trust us with their global trade operations."
        keywords="client testimonials, customer reviews, import export success stories, trade solutions reviews"
      />

      {/* Hero Section */}
      <section className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-6" data-testid="testimonials-hero-title">
              What Our Clients Say
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed" data-testid="testimonials-hero-subtitle">
              Don't just take our word for it. Hear from businesses who trust Vialtron 
              with their global trade operations and have experienced our commitment to excellence.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center" data-testid="testimonial-stat-satisfaction">
              <div className="text-4xl lg:text-5xl font-bold mb-2">98%</div>
              <p className="text-primary-foreground/80">Client Satisfaction</p>
            </div>
            <div className="text-center" data-testid="testimonial-stat-retention">
              <div className="text-4xl lg:text-5xl font-bold mb-2">95%</div>
              <p className="text-primary-foreground/80">Client Retention</p>
            </div>
            <div className="text-center" data-testid="testimonial-stat-rating">
              <div className="text-4xl lg:text-5xl font-bold mb-2">4.9</div>
              <p className="text-primary-foreground/80">Average Rating</p>
            </div>
            <div className="text-center" data-testid="testimonial-stat-reviews">
              <div className="text-4xl lg:text-5xl font-bold mb-2">500+</div>
              <p className="text-primary-foreground/80">5-Star Reviews</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {isLoading ? (
            <LoadingSpinner />
          ) : testimonials && testimonials.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {testimonials.map((testimonial) => (
                <TestimonialCard key={testimonial.id} testimonial={testimonial} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="fas fa-star text-muted-foreground text-3xl"></i>
              </div>
              <h3 className="text-2xl font-semibold text-foreground mb-4">No Testimonials Available</h3>
              <p className="text-muted-foreground mb-6">
                We're gathering feedback from our valued clients. Check back soon for their success stories!
              </p>
              <Link href="/contact">
                <Button data-testid="testimonials-empty-contact">Share Your Experience</Button>
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">Trusted by Industry Leaders</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From startups to Fortune 500 companies, businesses worldwide trust Vialtron for their trade operations
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-card rounded-xl p-8 border border-border text-center" data-testid="trust-indicator-startups">
              <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-6">
                <i className="fas fa-rocket text-primary text-2xl"></i>
              </div>
              <h3 className="text-xl font-semibold text-card-foreground mb-4">Growing Startups</h3>
              <p className="text-muted-foreground leading-relaxed">
                Helping emerging businesses navigate international markets with cost-effective solutions and expert guidance.
              </p>
            </div>

            <div className="bg-card rounded-xl p-8 border border-border text-center" data-testid="trust-indicator-enterprises">
              <div className="w-16 h-16 bg-secondary/20 rounded-lg flex items-center justify-center mx-auto mb-6">
                <i className="fas fa-building text-secondary text-2xl"></i>
              </div>
              <h3 className="text-xl font-semibold text-card-foreground mb-4">Enterprise Clients</h3>
              <p className="text-muted-foreground leading-relaxed">
                Supporting large corporations with complex supply chains and high-volume international trade requirements.
              </p>
            </div>

            <div className="bg-card rounded-xl p-8 border border-border text-center" data-testid="trust-indicator-manufacturers">
              <div className="w-16 h-16 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-6">
                <i className="fas fa-industry text-accent text-2xl"></i>
              </div>
              <h3 className="text-xl font-semibold text-card-foreground mb-4">Manufacturers</h3>
              <p className="text-muted-foreground leading-relaxed">
                Streamlining global supply chains for manufacturers across electronics, automotive, and consumer goods sectors.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-accent text-accent-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">Join Our Success Stories</h2>
          <p className="text-xl text-accent-foreground/90 mb-8 leading-relaxed">
            Ready to experience the Vialtron difference? Let us help you streamline your 
            import-export operations and join our growing list of satisfied clients.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button className="bg-background text-foreground hover:bg-background/90 px-8 py-4 rounded-lg font-semibold" data-testid="testimonials-cta-quote">
                Get Your Free Quote
              </Button>
            </Link>
            <Link href="/services">
              <Button 
                variant="outline" 
                className="border-2 border-accent-foreground/20 hover:bg-accent-foreground/10 text-accent-foreground px-8 py-4 rounded-lg font-semibold"
                data-testid="testimonials-cta-services"
              >
                Explore Our Services
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
