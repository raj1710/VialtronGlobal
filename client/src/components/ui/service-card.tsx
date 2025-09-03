import { Link } from "wouter";
import type { Service } from "@shared/schema";

interface ServiceCardProps {
  service: Service;
}

export default function ServiceCard({ service }: ServiceCardProps) {
  return (
    <div className="service-card bg-card rounded-xl p-8 border border-border shadow-sm hover:shadow-lg transition-all duration-300" data-testid={`service-card-${service.id}`}>
      <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
        <i className={`${service.iconClass} text-primary text-2xl`}></i>
      </div>
      <h3 className="text-xl font-semibold text-card-foreground mb-4" data-testid={`service-title-${service.id}`}>
        {service.title}
      </h3>
      <p className="text-muted-foreground leading-relaxed mb-6" data-testid={`service-description-${service.id}`}>
        {service.description}
      </p>
      <Link href="/services" className="text-primary font-medium hover:text-primary/80 transition-colors" data-testid={`service-link-${service.id}`}>
        Learn More <i className="fas fa-arrow-right ml-1"></i>
      </Link>
    </div>
  );
}
