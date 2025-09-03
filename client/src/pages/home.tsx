import { useQuery } from "@tanstack/react-query";
import SEOHead from "@/components/ui/seo-head";
import HeroSection from "@/components/ui/hero-section";
import ServiceCard from "@/components/ui/service-card";
import BlogCard from "@/components/ui/blog-card";
import TestimonialCard from "@/components/ui/testimonial-card";
import LoadingSpinner from "@/components/ui/loading-spinner";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import type { Banner, Service, Blog, Testimonial } from "@shared/schema";

export default function Home() {
  const { data: banners, isLoading: bannersLoading } = useQuery<Banner[]>({
    queryKey: ["/api/banners"],
  });

  const { data: services, isLoading: servicesLoading } = useQuery<Service[]>({
    queryKey: ["/api/services"],
  });

  const { data: blogs, isLoading: blogsLoading } = useQuery<Blog[]>({
    queryKey: ["/api/blogs"],
  });

  const { data: testimonials, isLoading: testimonialsLoading } = useQuery<Testimonial[]>({
    queryKey: ["/api/testimonials"],
  });

  const activeBanner = banners?.find(banner => banner.isVisible);
  const featuredServices = services?.slice(0, 4) || [];
  const latestBlogs = blogs?.slice(0, 3) || [];
  const featuredTestimonials = testimonials?.slice(0, 3) || [];

  return (
    <>
      <SEOHead
        title="Vialtron - Built on Trust. Powered by Trade. | Import-Export Solutions"
        description="Vialtron provides reliable import-export solutions including freight forwarding, customs clearance, warehousing, and shipping services. Built on trust, powered by trade."
        keywords="import export, freight forwarding, customs clearance, warehousing, shipping, trade solutions"
      />

      {/* Hero Section */}
      {bannersLoading ? (
        <LoadingSpinner />
      ) : (
        <HeroSection banner={activeBanner} />
      )}

      {/* Trust Indicators */}
      <section className="bg-muted py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <p className="text-muted-foreground font-medium">Trusted by 500+ businesses worldwide</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center opacity-60">
            {["ISO 9001", "FIATA", "WCA", "IATA", "AEO", "C-TPAT"].map((cert) => (
              <div key={cert} className="flex justify-center" data-testid={`certification-${cert.toLowerCase().replace(/\s+/g, '-')}`}>
                <div className="w-24 h-16 bg-card rounded-lg flex items-center justify-center shadow-sm border border-border">
                  <span className="text-muted-foreground font-semibold text-sm">{cert}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">Our Core Services</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive import-export solutions designed to streamline your global trade operations
            </p>
          </div>

          {servicesLoading ? (
            <LoadingSpinner />
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {featuredServices.map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center" data-testid="stat-clients">
              <div className="text-4xl lg:text-5xl font-bold mb-2">500+</div>
              <p className="text-primary-foreground/80">Active Clients</p>
            </div>
            <div className="text-center" data-testid="stat-countries">
              <div className="text-4xl lg:text-5xl font-bold mb-2">50+</div>
              <p className="text-primary-foreground/80">Countries</p>
            </div>
            <div className="text-center" data-testid="stat-shipments">
              <div className="text-4xl lg:text-5xl font-bold mb-2">10K+</div>
              <p className="text-primary-foreground/80">Shipments</p>
            </div>
            <div className="text-center" data-testid="stat-experience">
              <div className="text-4xl lg:text-5xl font-bold mb-2">15+</div>
              <p className="text-primary-foreground/80">Years Experience</p>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Blog Posts */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">Latest Insights</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Stay updated with the latest trade regulations, market insights, and industry news
            </p>
          </div>

          {blogsLoading ? (
            <LoadingSpinner />
          ) : (
            <>
              <div className="grid md:grid-cols-3 gap-8">
                {latestBlogs.map((blog) => (
                  <BlogCard key={blog.id} blog={blog} />
                ))}
              </div>

              <div className="text-center mt-12">
                <Link href="/blog">
                  <Button variant="secondary" className="px-8 py-3" data-testid="view-all-articles">
                    View All Articles
                  </Button>
                </Link>
              </div>
            </>
          )}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">What Our Clients Say</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Don't just take our word for it. Hear from businesses who trust Vialtron with their global trade
            </p>
          </div>

          {testimonialsLoading ? (
            <LoadingSpinner />
          ) : (
            <>
              <div className="grid md:grid-cols-3 gap-8">
                {featuredTestimonials.map((testimonial) => (
                  <TestimonialCard key={testimonial.id} testimonial={testimonial} />
                ))}
              </div>

              <div className="text-center mt-12">
                <Link href="/testimonials">
                  <Button className="px-8 py-3" data-testid="view-all-testimonials">
                    View All Testimonials
                  </Button>
                </Link>
              </div>
            </>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-accent text-accent-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">Ready to Streamline Your Global Trade?</h2>
          <p className="text-xl text-accent-foreground/90 mb-8 leading-relaxed">
            Get a customized quote for your import-export needs and discover how Vialtron can optimize your supply chain operations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button className="bg-background text-foreground hover:bg-background/90 px-8 py-4 rounded-lg font-semibold" data-testid="cta-quote">
                Get Free Quote
              </Button>
            </Link>
            <Link href="/contact">
              <Button 
                variant="outline" 
                className="border-2 border-accent-foreground/20 hover:bg-accent-foreground/10 text-accent-foreground px-8 py-4 rounded-lg font-semibold"
                data-testid="cta-consultation"
              >
                Schedule Consultation
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Tools */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Quick Tools & Resources</h2>
            <p className="text-muted-foreground">Essential tools to help with your import-export operations</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-card rounded-lg p-6 border border-border text-center hover:shadow-lg transition-all duration-300" data-testid="tool-duty-calculator">
              <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-calculator text-primary text-2xl"></i>
              </div>
              <h3 className="text-lg font-semibold text-card-foreground mb-2">Duty Calculator</h3>
              <p className="text-muted-foreground mb-4">Estimate customs duties and taxes for your shipments</p>
              <Button className="px-6 py-2">Calculate Now</Button>
            </div>

            <div className="bg-card rounded-lg p-6 border border-border text-center hover:shadow-lg transition-all duration-300" data-testid="tool-track-shipment">
              <div className="w-16 h-16 bg-secondary/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-search text-secondary text-2xl"></i>
              </div>
              <h3 className="text-lg font-semibold text-card-foreground mb-2">Track Shipment</h3>
              <p className="text-muted-foreground mb-4">Real-time tracking for all your shipments</p>
              <Button variant="secondary" className="px-6 py-2">Track Now</Button>
            </div>

            <div className="bg-card rounded-lg p-6 border border-border text-center hover:shadow-lg transition-all duration-300" data-testid="tool-resources">
              <div className="w-16 h-16 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-download text-accent text-2xl"></i>
              </div>
              <h3 className="text-lg font-semibold text-card-foreground mb-2">Trade Resources</h3>
              <p className="text-muted-foreground mb-4">Download guides, forms, and documentation templates</p>
              <Button className="bg-accent hover:bg-accent/90 text-accent-foreground px-6 py-2">Browse Resources</Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
