import type { Testimonial } from "@shared/schema";

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export default function TestimonialCard({ testimonial }: TestimonialCardProps) {
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <i
        key={i}
        className={`fas fa-star ${i < rating ? "text-accent" : "text-muted"}`}
      />
    ));
  };

  return (
    <div className="bg-card rounded-xl p-8 border border-border shadow-sm" data-testid={`testimonial-card-${testimonial.id}`}>
      <div className="flex mb-4" data-testid={`testimonial-rating-${testimonial.id}`}>
        {renderStars(testimonial.rating)}
      </div>
      <blockquote className="text-card-foreground leading-relaxed mb-6" data-testid={`testimonial-review-${testimonial.id}`}>
        "{testimonial.review}"
      </blockquote>
      <div className="flex items-center">
        <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4">
          <i className="fas fa-user text-primary"></i>
        </div>
        <div>
          <div className="font-semibold text-card-foreground" data-testid={`testimonial-name-${testimonial.id}`}>
            {testimonial.name}
          </div>
          <div className="text-sm text-muted-foreground" data-testid={`testimonial-position-${testimonial.id}`}>
            {testimonial.position}
            {testimonial.company && `, ${testimonial.company}`}
          </div>
        </div>
      </div>
    </div>
  );
}
