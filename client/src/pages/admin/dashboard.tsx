import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/use-auth";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import LoadingSpinner from "@/components/ui/loading-spinner";
import { Link } from "wouter";
import type { Blog, Service, Testimonial, Banner } from "@shared/schema";

export default function AdminDashboard() {
  const { user, isLoading: authLoading } = useAuth();

  const { data: blogs } = useQuery<Blog[]>({
    queryKey: ["/api/blogs"],
    enabled: !!user,
  });

  const { data: services } = useQuery<Service[]>({
    queryKey: ["/api/services"],
    enabled: !!user,
  });

  const { data: testimonials } = useQuery<Testimonial[]>({
    queryKey: ["/api/testimonials"],
    enabled: !!user,
  });

  const { data: banners } = useQuery<Banner[]>({
    queryKey: ["/api/banners"],
    enabled: !!user,
  });

  if (authLoading) {
    return <LoadingSpinner />;
  }

  const stats = [
    {
      title: "Total Blogs",
      value: blogs?.length || 0,
      visible: blogs?.filter(blog => blog.isVisible).length || 0,
      icon: "fas fa-blog",
      color: "text-primary",
      bgColor: "bg-primary/10",
      link: "/admin/blogs"
    },
    {
      title: "Services",
      value: services?.length || 0,
      visible: services?.filter(service => service.isVisible).length || 0,
      icon: "fas fa-cogs",
      color: "text-secondary",
      bgColor: "bg-secondary/20",
      link: "/admin/services"
    },
    {
      title: "Testimonials",
      value: testimonials?.length || 0,
      visible: testimonials?.filter(testimonial => testimonial.isVisible).length || 0,
      icon: "fas fa-star",
      color: "text-accent",
      bgColor: "bg-accent/10",
      link: "/admin/testimonials"
    },
    {
      title: "Banners",
      value: banners?.length || 0,
      visible: banners?.filter(banner => banner.isVisible).length || 0,
      icon: "fas fa-image",
      color: "text-primary",
      bgColor: "bg-primary/10",
      link: "/admin/banners"
    }
  ];

  const recentBlogs = blogs?.slice(0, 5) || [];

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="bg-card rounded-lg p-6 border border-border">
        <h1 className="text-2xl font-bold text-card-foreground mb-2" data-testid="dashboard-welcome">
          Welcome back, {user?.username}!
        </h1>
        <p className="text-muted-foreground">
          Manage your Vialtron website content from this dashboard.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <Link key={stat.title} href={stat.link}>
            <Card className="hover:shadow-lg transition-all duration-300 cursor-pointer" data-testid={`dashboard-stat-${stat.title.toLowerCase().replace(/\s+/g, '-')}`}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 ${stat.bgColor} rounded-lg flex items-center justify-center`}>
                    <i className={`${stat.icon} ${stat.color} text-xl`}></i>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-card-foreground">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">
                      {stat.visible} visible
                    </div>
                  </div>
                </div>
                <h3 className="font-semibold text-card-foreground">{stat.title}</h3>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <i className="fas fa-plus text-primary"></i>
              Quick Actions
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Link href="/admin/blogs">
              <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted transition-colors cursor-pointer" data-testid="quick-action-new-blog">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <i className="fas fa-plus text-primary"></i>
                </div>
                <div>
                  <div className="font-medium text-card-foreground">Create New Blog Post</div>
                  <div className="text-sm text-muted-foreground">Add a new article to your blog</div>
                </div>
              </div>
            </Link>

            <Link href="/admin/services">
              <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted transition-colors cursor-pointer" data-testid="quick-action-new-service">
                <div className="w-10 h-10 bg-secondary/20 rounded-lg flex items-center justify-center">
                  <i className="fas fa-plus text-secondary"></i>
                </div>
                <div>
                  <div className="font-medium text-card-foreground">Add New Service</div>
                  <div className="text-sm text-muted-foreground">Create a new service offering</div>
                </div>
              </div>
            </Link>

            <Link href="/admin/testimonials">
              <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted transition-colors cursor-pointer" data-testid="quick-action-new-testimonial">
                <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                  <i className="fas fa-plus text-accent"></i>
                </div>
                <div>
                  <div className="font-medium text-card-foreground">Add Testimonial</div>
                  <div className="text-sm text-muted-foreground">Feature a client review</div>
                </div>
              </div>
            </Link>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <i className="fas fa-clock text-accent"></i>
              Recent Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            {recentBlogs.length > 0 ? (
              <div className="space-y-3">
                {recentBlogs.map((blog) => (
                  <div key={blog.id} className="flex items-center gap-3 p-3 rounded-lg bg-muted" data-testid={`recent-activity-${blog.id}`}>
                    <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                      <i className="fas fa-blog text-primary text-sm"></i>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-card-foreground truncate">{blog.title}</div>
                      <div className="text-sm text-muted-foreground">
                        {new Date(blog.createdAt).toLocaleDateString()}
                      </div>
                    </div>
                    <div className={`px-2 py-1 rounded-full text-xs ${
                      blog.isVisible 
                        ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200" 
                        : "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200"
                    }`}>
                      {blog.isVisible ? "Published" : "Draft"}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="fas fa-history text-muted-foreground text-2xl"></i>
                </div>
                <p className="text-muted-foreground">No recent activity</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
