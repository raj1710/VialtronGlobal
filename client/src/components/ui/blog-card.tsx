import { Link } from "wouter";
import type { Blog } from "@shared/schema";

interface BlogCardProps {
  blog: Blog;
}

export default function BlogCard({ blog }: BlogCardProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <article className="bg-card rounded-xl overflow-hidden border border-border shadow-sm hover:shadow-lg transition-all duration-300" data-testid={`blog-card-${blog.id}`}>
      <img 
        src={blog.imageUrl || "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&h=400"} 
        alt={blog.title} 
        className="w-full h-48 object-cover"
        data-testid={`blog-image-${blog.id}`}
      />
      <div className="p-6">
        <div className="text-sm text-accent font-medium mb-2" data-testid={`blog-date-${blog.id}`}>
          {formatDate(blog.createdAt)}
        </div>
        <h3 className="text-xl font-semibold text-card-foreground mb-3 leading-tight" data-testid={`blog-title-${blog.id}`}>
          {blog.title}
        </h3>
        <p className="text-muted-foreground mb-4 leading-relaxed" data-testid={`blog-excerpt-${blog.id}`}>
          {blog.excerpt || blog.content.substring(0, 150) + "..."}
        </p>
        <Link href={`/blog/${blog.slug}`} className="text-primary font-medium hover:text-primary/80 transition-colors" data-testid={`blog-link-${blog.id}`}>
          Read More <i className="fas fa-arrow-right ml-1"></i>
        </Link>
      </div>
    </article>
  );
}
