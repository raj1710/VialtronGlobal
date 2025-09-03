import SEOHead from "@/components/ui/seo-head";

export default function About() {
  return (
    <>
      <SEOHead
        title="About Vialtron - Your Trusted Import-Export Partner"
        description="Learn about Vialtron's 15+ years of experience in international trade, our mission to simplify global commerce, and our commitment to excellence."
        keywords="about vialtron, import export company, international trade, global commerce, trade solutions"
      />

      {/* Hero Section */}
      <section className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-6" data-testid="about-hero-title">
              Built on Trust. Powered by Trade.
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed" data-testid="about-hero-subtitle">
              For over 15 years, Vialtron has been at the forefront of international trade, 
              connecting businesses across continents and facilitating seamless global commerce.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6" data-testid="our-story-title">
                Our Story
              </h2>
              <div className="space-y-6 text-muted-foreground leading-relaxed" data-testid="our-story-content">
                <p>
                  Founded in 2009, Vialtron emerged from a simple vision: to make international trade 
                  accessible, reliable, and efficient for businesses of all sizes. What started as a 
                  small freight forwarding operation has grown into a comprehensive trade solutions provider 
                  serving over 500 active clients across 50+ countries.
                </p>
                <p>
                  Our journey has been marked by continuous innovation, strategic partnerships, and an 
                  unwavering commitment to our clients' success. We've weathered economic uncertainties, 
                  adapted to changing trade regulations, and embraced technological advances to remain 
                  at the cutting edge of the industry.
                </p>
                <p>
                  Today, Vialtron stands as a testament to the power of trust, expertise, and 
                  dedication in building lasting business relationships that span the globe.
                </p>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&h=800" 
                alt="Team meeting discussing international trade" 
                className="rounded-2xl shadow-lg w-full h-auto"
                data-testid="our-story-image"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">Our Foundation</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Mission */}
            <div className="bg-card rounded-xl p-8 border border-border" data-testid="mission-card">
              <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                <i className="fas fa-compass text-primary text-2xl"></i>
              </div>
              <h3 className="text-2xl font-semibold text-card-foreground mb-4">Our Mission</h3>
              <p className="text-muted-foreground leading-relaxed">
                To empower businesses worldwide by providing innovative, reliable, and cost-effective 
                import-export solutions that eliminate barriers to global trade and drive sustainable growth.
              </p>
            </div>

            {/* Vision */}
            <div className="bg-card rounded-xl p-8 border border-border" data-testid="vision-card">
              <div className="w-16 h-16 bg-secondary/20 rounded-lg flex items-center justify-center mb-6">
                <i className="fas fa-eye text-secondary text-2xl"></i>
              </div>
              <h3 className="text-2xl font-semibold text-card-foreground mb-4">Our Vision</h3>
              <p className="text-muted-foreground leading-relaxed">
                To be the world's most trusted and innovative trade solutions provider, connecting 
                markets and cultures while fostering prosperity through seamless international commerce.
              </p>
            </div>

            {/* Values */}
            <div className="bg-card rounded-xl p-8 border border-border" data-testid="values-card">
              <div className="w-16 h-16 bg-accent/10 rounded-lg flex items-center justify-center mb-6">
                <i className="fas fa-heart text-accent text-2xl"></i>
              </div>
              <h3 className="text-2xl font-semibold text-card-foreground mb-4">Our Values</h3>
              <ul className="text-muted-foreground leading-relaxed space-y-2">
                <li>• <strong>Trust:</strong> The foundation of every relationship</li>
                <li>• <strong>Excellence:</strong> Exceeding expectations consistently</li>
                <li>• <strong>Innovation:</strong> Embracing change and technology</li>
                <li>• <strong>Integrity:</strong> Honest and transparent practices</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">Leadership Team</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Meet the experienced professionals who guide Vialtron's strategic vision and daily operations
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-card rounded-xl p-8 border border-border text-center" data-testid="leader-ceo">
              <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="fas fa-user text-primary text-3xl"></i>
              </div>
              <h3 className="text-xl font-semibold text-card-foreground mb-2">Sarah Johnson</h3>
              <p className="text-accent font-medium mb-4">Chief Executive Officer</p>
              <p className="text-muted-foreground text-sm leading-relaxed">
                15+ years in international trade with expertise in strategic planning and 
                business development across emerging markets.
              </p>
            </div>

            <div className="bg-card rounded-xl p-8 border border-border text-center" data-testid="leader-coo">
              <div className="w-24 h-24 bg-secondary/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="fas fa-user text-secondary text-3xl"></i>
              </div>
              <h3 className="text-xl font-semibold text-card-foreground mb-2">Michael Chen</h3>
              <p className="text-accent font-medium mb-4">Chief Operations Officer</p>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Expert in logistics optimization and supply chain management with a 
                track record of operational excellence.
              </p>
            </div>

            <div className="bg-card rounded-xl p-8 border border-border text-center" data-testid="leader-cto">
              <div className="w-24 h-24 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="fas fa-user text-accent text-3xl"></i>
              </div>
              <h3 className="text-xl font-semibold text-card-foreground mb-2">Elena Rodriguez</h3>
              <p className="text-accent font-medium mb-4">Chief Technology Officer</p>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Technology innovator focused on digital transformation and 
                automation in international trade processes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications & Partnerships */}
      <section className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">Certifications & Partnerships</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our commitment to excellence is recognized by leading industry organizations
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center">
            {["ISO 9001", "FIATA", "WCA", "IATA", "AEO", "C-TPAT"].map((cert) => (
              <div key={cert} className="flex flex-col items-center" data-testid={`certification-detail-${cert.toLowerCase().replace(/\s+/g, '-')}`}>
                <div className="w-32 h-24 bg-card rounded-lg flex items-center justify-center shadow-sm border border-border mb-4">
                  <span className="text-muted-foreground font-semibold text-lg">{cert}</span>
                </div>
                <p className="text-sm text-muted-foreground text-center">
                  {cert === "ISO 9001" && "Quality Management"}
                  {cert === "FIATA" && "Freight Forwarders"}
                  {cert === "WCA" && "Worldwide Network"}
                  {cert === "IATA" && "Air Transport"}
                  {cert === "AEO" && "Authorized Operator"}
                  {cert === "C-TPAT" && "Security Partnership"}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">Why Choose Vialtron</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover what sets us apart in the world of international trade
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center" data-testid="advantage-experience">
              <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-medal text-primary text-2xl"></i>
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">15+ Years Experience</h3>
              <p className="text-muted-foreground text-sm">
                Proven track record in navigating complex international trade regulations
              </p>
            </div>

            <div className="text-center" data-testid="advantage-network">
              <div className="w-16 h-16 bg-secondary/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-globe text-secondary text-2xl"></i>
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Global Network</h3>
              <p className="text-muted-foreground text-sm">
                Strategic partnerships in 50+ countries ensuring worldwide coverage
              </p>
            </div>

            <div className="text-center" data-testid="advantage-technology">
              <div className="w-16 h-16 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-rocket text-accent text-2xl"></i>
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Advanced Technology</h3>
              <p className="text-muted-foreground text-sm">
                Cutting-edge systems for tracking, compliance, and process automation
              </p>
            </div>

            <div className="text-center" data-testid="advantage-support">
              <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-headset text-primary text-2xl"></i>
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">24/7 Support</h3>
              <p className="text-muted-foreground text-sm">
                Dedicated support team available around the clock for all your needs
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
