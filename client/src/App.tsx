import { Switch, Route, Redirect } from "wouter";
import { useEffect } from "react";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useAuth } from "@/hooks/use-auth";
import { initGA } from "./lib/analytics";
import { useAnalytics } from "./hooks/use-analytics";
import Navbar from "@/components/ui/navbar";
import Footer from "@/components/ui/footer";
import { Button } from "@/components/ui/button";

// Public Pages
import Home from "@/pages/home";
import About from "@/pages/about";
import Services from "@/pages/services";
import Blog from "@/pages/blog";
import BlogDetail from "@/pages/blog-detail";
import Testimonials from "@/pages/testimonials";
import Contact from "@/pages/contact";
import FAQ from "@/pages/faq";
import NotFound from "@/pages/not-found";

// Admin Pages
import AdminLogin from "@/pages/admin/login";
import AdminDashboard from "@/pages/admin/dashboard";
import AdminBlogs from "@/pages/admin/blogs";
import AdminServices from "@/pages/admin/services";
import AdminTestimonials from "@/pages/admin/testimonials";
import AdminBanners from "@/pages/admin/banners";

// Admin Layout Component
function AdminLayout({ children }: { children: React.ReactNode }) {
  const { user, logout, isLoggingOut } = useAuth();

  return (
    <div className="min-h-screen bg-background">
      {/* Admin Header */}
      <header className="bg-primary text-primary-foreground border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary-foreground/10 rounded-lg flex items-center justify-center">
                <i className="fas fa-shipping-fast text-primary-foreground"></i>
              </div>
              <div>
                <h1 className="text-lg font-bold">Vialtron Admin</h1>
                <p className="text-xs text-primary-foreground/80">Content Management</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm">Welcome, {user?.username}</span>
              <Button
                variant="outline"
                size="sm"
                onClick={logout}
                disabled={isLoggingOut}
                className="border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10"
              >
                {isLoggingOut ? "Logging out..." : "Logout"}
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Admin Sidebar */}
        <aside className="w-64 bg-card border-r border-border min-h-[calc(100vh-73px)]">
          <nav className="p-4 space-y-2">
            <a
              href="/admin/dashboard"
              className="flex items-center space-x-3 px-4 py-3 rounded-lg text-foreground hover:bg-muted transition-colors"
            >
              <i className="fas fa-tachometer-alt w-5"></i>
              <span>Dashboard</span>
            </a>
            <a
              href="/admin/banners"
              className="flex items-center space-x-3 px-4 py-3 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            >
              <i className="fas fa-image w-5"></i>
              <span>Banners</span>
            </a>
            <a
              href="/admin/services"
              className="flex items-center space-x-3 px-4 py-3 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            >
              <i className="fas fa-cogs w-5"></i>
              <span>Services</span>
            </a>
            <a
              href="/admin/blogs"
              className="flex items-center space-x-3 px-4 py-3 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            >
              <i className="fas fa-blog w-5"></i>
              <span>Blogs</span>
            </a>
            <a
              href="/admin/testimonials"
              className="flex items-center space-x-3 px-4 py-3 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            >
              <i className="fas fa-star w-5"></i>
              <span>Testimonials</span>
            </a>
          </nav>
        </aside>

        {/* Admin Content */}
        <main className="flex-1 p-8">
          {children}
        </main>
      </div>
    </div>
  );
}

// Protected Route Component
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Redirect to="/admin/login" />;
  }

  return <AdminLayout>{children}</AdminLayout>;
}

// Public Layout Component
function PublicLayout({ children }: { children: React.ReactNode }) {
  // Track page views when routes change
  useAnalytics();

  return (
    <>
      <Navbar />
      <main>
        {children}
      </main>
      <Footer />
    </>
  );
}

function Router() {
  return (
    <Switch>
      {/* Public Routes */}
      <Route path="/">
        <PublicLayout>
          <Home />
        </PublicLayout>
      </Route>
      <Route path="/about">
        <PublicLayout>
          <About />
        </PublicLayout>
      </Route>
      <Route path="/services">
        <PublicLayout>
          <Services />
        </PublicLayout>
      </Route>
      <Route path="/blog">
        <PublicLayout>
          <Blog />
        </PublicLayout>
      </Route>
      <Route path="/blog/:slug">
        <PublicLayout>
          <BlogDetail />
        </PublicLayout>
      </Route>
      <Route path="/testimonials">
        <PublicLayout>
          <Testimonials />
        </PublicLayout>
      </Route>
      <Route path="/contact">
        <PublicLayout>
          <Contact />
        </PublicLayout>
      </Route>
      <Route path="/faq">
        <PublicLayout>
          <FAQ />
        </PublicLayout>
      </Route>

      {/* Admin Routes */}
      <Route path="/admin/login" component={AdminLogin} />
      <Route path="/admin/dashboard">
        <ProtectedRoute>
          <AdminDashboard />
        </ProtectedRoute>
      </Route>
      <Route path="/admin/blogs">
        <ProtectedRoute>
          <AdminBlogs />
        </ProtectedRoute>
      </Route>
      <Route path="/admin/services">
        <ProtectedRoute>
          <AdminServices />
        </ProtectedRoute>
      </Route>
      <Route path="/admin/testimonials">
        <ProtectedRoute>
          <AdminTestimonials />
        </ProtectedRoute>
      </Route>
      <Route path="/admin/banners">
        <ProtectedRoute>
          <AdminBanners />
        </ProtectedRoute>
      </Route>

      {/* 404 Fallback */}
      <Route>
        <PublicLayout>
          <NotFound />
        </PublicLayout>
      </Route>
    </Switch>
  );
}

function App() {
  // Initialize Google Analytics when app loads
  useEffect(() => {
    if (!import.meta.env.VITE_GA_MEASUREMENT_ID) {
      console.warn('Missing required Google Analytics key: VITE_GA_MEASUREMENT_ID');
    } else {
      initGA();
    }
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
