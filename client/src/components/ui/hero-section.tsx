import { Button } from "./button";
import { Link } from "wouter";
import type { Banner } from "@shared/schema";

interface HeroSectionProps {
  banner?: Banner;
}

export default function HeroSection({ banner }: HeroSectionProps) {
  const defaultTitle = "Global Trade.\nSeamless Solutions.";
  const defaultSubtitle = "From customs clearance to freight forwarding, Vialtron delivers end-to-end import-export solutions that keep your business moving forward.";

  return (
    <section className="hero-gradient text-primary-foreground py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl lg:text-6xl font-bold leading-tight mb-6" data-testid="hero-title">
              {banner?.title ? (
                <>
                  {banner.title.split('\n').map((line, index) => (
                    <span key={index}>
                      {line}
                      {index === 0 && <br />}
                      {index === 1 && <span className="text-secondary/90">{line}</span>}
                    </span>
                  ))}
                </>
              ) : (
                <>
                  Global Trade.<br />
                  <span className="text-secondary/90">Seamless Solutions.</span>
                </>
              )}
            </h1>
            <p className="text-xl text-primary-foreground/90 mb-8 leading-relaxed" data-testid="hero-subtitle">
              {banner?.subtitle || defaultSubtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/contact">
                <Button className="bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-4 rounded-lg font-semibold" data-testid="hero-cta-quote">
                  Get Free Quote
                </Button>
              </Link>
              <Link href="/services">
                <Button 
                  variant="outline" 
                  className="bg-primary-foreground/10 hover:bg-primary-foreground/20 text-primary-foreground border-2 border-primary-foreground/20 px-8 py-4 rounded-lg font-semibold"
                  data-testid="hero-cta-services"
                >
                  Our Services
                </Button>
              </Link>
            </div>
          </div>
          <div className="relative">
            <img 
              src={banner?.imageUrl || "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1920&h=1080"} 
              alt="Modern container ship at port during sunset" 
              className="rounded-2xl shadow-2xl w-full h-auto"
              data-testid="hero-image"
            />
            <div className="absolute inset-0 bg-primary/20 rounded-2xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
