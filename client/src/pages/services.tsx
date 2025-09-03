import { useQuery } from "@tanstack/react-query";
import SEOHead from "@/components/ui/seo-head";
import LoadingSpinner from "@/components/ui/loading-spinner";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import type { Service } from "@shared/schema";

export default function Services() {
  const { data: services, isLoading } = useQuery<Service[]>({
    queryKey: ["/api/services"],
  });

  return (
    <>
      <SEOHead
        title="Import-Export Services | Vialtron - Comprehensive Trade Solutions"
        description="Explore Vialtron's comprehensive import-export services including freight forwarding, customs clearance, warehousing, and trade consulting solutions."
        keywords="freight forwarding, customs clearance, warehousing, trade consulting, shipping services, logistics solutions"
      />

      {/* Hero Section */}
      <section className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-6" data-testid="services-hero-title">
              Comprehensive Trade Solutions
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed" data-testid="services-hero-subtitle">
              From freight forwarding to customs clearance, our end-to-end services 
              are designed to streamline your global trade operations and maximize efficiency.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {isLoading ? (
            <LoadingSpinner />
          ) : services && services.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service) => (
                <div key={service.id} className="bg-card rounded-xl p-8 border border-border shadow-sm hover:shadow-lg transition-all duration-300" data-testid={`service-detail-${service.id}`}>
                  <div className="w-20 h-20 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                    <i className={`${service.iconClass} text-primary text-3xl`}></i>
                  </div>
                  <h3 className="text-2xl font-semibold text-card-foreground mb-4" data-testid={`service-detail-title-${service.id}`}>
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed mb-6" data-testid={`service-detail-description-${service.id}`}>
                    {service.description}
                  </p>
                  <Link href="/contact">
                    <Button className="w-full" data-testid={`service-detail-cta-${service.id}`}>
                      Get Quote
                    </Button>
                  </Link>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="fas fa-cogs text-muted-foreground text-3xl"></i>
              </div>
              <h3 className="text-2xl font-semibold text-foreground mb-4">No Services Available</h3>
              <p className="text-muted-foreground">
                Our services are currently being updated. Please check back soon or contact us directly.
              </p>
              <Link href="/contact" className="mt-6 inline-block">
                <Button>Contact Us</Button>
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">Our Process</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A streamlined approach to handling your import-export needs with transparency at every step
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center" data-testid="process-step-1">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 text-primary-foreground font-bold text-xl">
                1
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Consultation</h3>
              <p className="text-muted-foreground text-sm">
                We assess your specific requirements and provide customized solutions
              </p>
            </div>

            <div className="text-center" data-testid="process-step-2">
              <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4 text-secondary-foreground font-bold text-xl">
                2
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Planning</h3>
              <p className="text-muted-foreground text-sm">
                Detailed planning and documentation to ensure smooth operations
              </p>
            </div>

            <div className="text-center" data-testid="process-step-3">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4 text-accent-foreground font-bold text-xl">
                3
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Execution</h3>
              <p className="text-muted-foreground text-sm">
                Professional handling of all logistics and compliance requirements
              </p>
            </div>

            <div className="text-center" data-testid="process-step-4">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 text-primary-foreground font-bold text-xl">
                4
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Delivery</h3>
              <p className="text-muted-foreground text-sm">
                Timely delivery with real-time tracking and status updates
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Industries We Serve */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">Industries We Serve</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Specialized solutions tailored for diverse industry requirements
            </p>
          </div>

          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[
              { name: "Electronics", icon: "fas fa-microchip" },
              { name: "Automotive", icon: "fas fa-car" },
              { name: "Pharmaceuticals", icon: "fas fa-pills" },
              { name: "Textiles", icon: "fas fa-tshirt" },
              { name: "Food & Beverage", icon: "fas fa-apple-alt" },
              { name: "Machinery", icon: "fas fa-cogs" },
              { name: "Chemicals", icon: "fas fa-flask" },
              { name: "Consumer Goods", icon: "fas fa-shopping-bag" },
            ].map((industry, index) => (
              <div key={industry.name} className="bg-card rounded-lg p-6 border border-border text-center hover:shadow-lg transition-all duration-300" data-testid={`industry-${index}`}>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <i className={`${industry.icon} text-primary text-xl`}></i>
                </div>
                <h3 className="text-sm font-medium text-card-foreground">{industry.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-xl text-primary-foreground/90 mb-8 leading-relaxed">
            Let us help you navigate the complexities of international trade with our expert services.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button className="bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-4 rounded-lg font-semibold" data-testid="services-cta-quote">
                Request Quote
              </Button>
            </Link>
            <Link href="/contact">
              <Button 
                variant="outline" 
                className="bg-primary-foreground/10 hover:bg-primary-foreground/20 text-primary-foreground border-2 border-primary-foreground/20 px-8 py-4 rounded-lg font-semibold"
                data-testid="services-cta-contact"
              >
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
