import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import cookieParser from "cookie-parser";
import { insertUserSchema, insertBannerSchema, insertServiceSchema, insertBlogSchema, insertTestimonialSchema } from "@shared/schema";

const JWT_SECRET = process.env.JWT_SECRET || "vialtron-secret-key";

// Middleware to verify JWT token
const authenticateToken = async (req: any, res: any, next: any) => {
  const token = req.cookies?.token;

  if (!token) {
    return res.status(401).json({ message: "Access token required" });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET) as { userId: string };
    req.userId = decoded.userId;
    next();
  } catch (error) {
    return res.status(403).json({ message: "Invalid or expired token" });
  }
};

export async function registerRoutes(app: Express): Promise<Server> {
  // Enable cookie parsing
  app.use(cookieParser());

  // Auth Routes
  app.post("/api/auth/login", async (req, res) => {
    try {
      const { username, password } = req.body;
      
      if (!username || !password) {
        return res.status(400).json({ message: "Username and password are required" });
      }

      const user = await storage.getUserByUsername(username);
      if (!user) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      const isValidPassword = await bcrypt.compare(password, user.password);
      if (!isValidPassword) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: "24h" });
      
      res.cookie("token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 24 * 60 * 60 * 1000, // 24 hours
      });

      res.json({ message: "Login successful", user: { id: user.id, username: user.username } });
    } catch (error) {
      console.error("Login error:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.post("/api/auth/logout", (req, res) => {
    res.clearCookie("token");
    res.json({ message: "Logout successful" });
  });

  app.get("/api/auth/me", authenticateToken, async (req: any, res) => {
    try {
      const user = await storage.getUser(req.userId);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      res.json({ user: { id: user.id, username: user.username } });
    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Banner Routes
  app.get("/api/banners", async (req, res) => {
    try {
      const isAdmin = req.cookies?.token && jwt.verify(req.cookies.token, JWT_SECRET);
      const banners = await storage.getBanners(!isAdmin);
      res.json(banners);
    } catch (error) {
      console.error("Get banners error:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.post("/api/banners", authenticateToken, async (req, res) => {
    try {
      const validatedData = insertBannerSchema.parse(req.body);
      const banner = await storage.createBanner(validatedData);
      res.status(201).json(banner);
    } catch (error) {
      console.error("Create banner error:", error);
      res.status(400).json({ message: "Invalid banner data" });
    }
  });

  app.put("/api/banners/:id", authenticateToken, async (req, res) => {
    try {
      const { id } = req.params;
      const validatedData = insertBannerSchema.partial().parse(req.body);
      const banner = await storage.updateBanner(id, validatedData);
      if (!banner) {
        return res.status(404).json({ message: "Banner not found" });
      }
      res.json(banner);
    } catch (error) {
      console.error("Update banner error:", error);
      res.status(400).json({ message: "Invalid banner data" });
    }
  });

  app.delete("/api/banners/:id", authenticateToken, async (req, res) => {
    try {
      const { id } = req.params;
      const deleted = await storage.deleteBanner(id);
      if (!deleted) {
        return res.status(404).json({ message: "Banner not found" });
      }
      res.json({ message: "Banner deleted successfully" });
    } catch (error) {
      console.error("Delete banner error:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Service Routes
  app.get("/api/services", async (req, res) => {
    try {
      const isAdmin = req.cookies?.token && jwt.verify(req.cookies.token, JWT_SECRET);
      const services = await storage.getServices(!isAdmin);
      res.json(services);
    } catch (error) {
      console.error("Get services error:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.post("/api/services", authenticateToken, async (req, res) => {
    try {
      const validatedData = insertServiceSchema.parse(req.body);
      const service = await storage.createService(validatedData);
      res.status(201).json(service);
    } catch (error) {
      console.error("Create service error:", error);
      res.status(400).json({ message: "Invalid service data" });
    }
  });

  app.put("/api/services/:id", authenticateToken, async (req, res) => {
    try {
      const { id } = req.params;
      const validatedData = insertServiceSchema.partial().parse(req.body);
      const service = await storage.updateService(id, validatedData);
      if (!service) {
        return res.status(404).json({ message: "Service not found" });
      }
      res.json(service);
    } catch (error) {
      console.error("Update service error:", error);
      res.status(400).json({ message: "Invalid service data" });
    }
  });

  app.delete("/api/services/:id", authenticateToken, async (req, res) => {
    try {
      const { id } = req.params;
      const deleted = await storage.deleteService(id);
      if (!deleted) {
        return res.status(404).json({ message: "Service not found" });
      }
      res.json({ message: "Service deleted successfully" });
    } catch (error) {
      console.error("Delete service error:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Blog Routes
  app.get("/api/blogs", async (req, res) => {
    try {
      const isAdmin = req.cookies?.token && jwt.verify(req.cookies.token, JWT_SECRET);
      const blogs = await storage.getBlogs(!isAdmin);
      res.json(blogs);
    } catch (error) {
      console.error("Get blogs error:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.get("/api/blogs/:slug", async (req, res) => {
    try {
      const { slug } = req.params;
      const blog = await storage.getBlogBySlug(slug);
      if (!blog) {
        return res.status(404).json({ message: "Blog not found" });
      }
      res.json(blog);
    } catch (error) {
      console.error("Get blog by slug error:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.post("/api/blogs", authenticateToken, async (req, res) => {
    try {
      const validatedData = insertBlogSchema.parse(req.body);
      const blog = await storage.createBlog(validatedData);
      res.status(201).json(blog);
    } catch (error) {
      console.error("Create blog error:", error);
      res.status(400).json({ message: "Invalid blog data" });
    }
  });

  app.put("/api/blogs/:id", authenticateToken, async (req, res) => {
    try {
      const { id } = req.params;
      const validatedData = insertBlogSchema.partial().parse(req.body);
      const blog = await storage.updateBlog(id, validatedData);
      if (!blog) {
        return res.status(404).json({ message: "Blog not found" });
      }
      res.json(blog);
    } catch (error) {
      console.error("Update blog error:", error);
      res.status(400).json({ message: "Invalid blog data" });
    }
  });

  app.delete("/api/blogs/:id", authenticateToken, async (req, res) => {
    try {
      const { id } = req.params;
      const deleted = await storage.deleteBlog(id);
      if (!deleted) {
        return res.status(404).json({ message: "Blog not found" });
      }
      res.json({ message: "Blog deleted successfully" });
    } catch (error) {
      console.error("Delete blog error:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Testimonial Routes
  app.get("/api/testimonials", async (req, res) => {
    try {
      const isAdmin = req.cookies?.token && jwt.verify(req.cookies.token, JWT_SECRET);
      const testimonials = await storage.getTestimonials(!isAdmin);
      res.json(testimonials);
    } catch (error) {
      console.error("Get testimonials error:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.post("/api/testimonials", authenticateToken, async (req, res) => {
    try {
      const validatedData = insertTestimonialSchema.parse(req.body);
      const testimonial = await storage.createTestimonial(validatedData);
      res.status(201).json(testimonial);
    } catch (error) {
      console.error("Create testimonial error:", error);
      res.status(400).json({ message: "Invalid testimonial data" });
    }
  });

  app.put("/api/testimonials/:id", authenticateToken, async (req, res) => {
    try {
      const { id } = req.params;
      const validatedData = insertTestimonialSchema.partial().parse(req.body);
      const testimonial = await storage.updateTestimonial(id, validatedData);
      if (!testimonial) {
        return res.status(404).json({ message: "Testimonial not found" });
      }
      res.json(testimonial);
    } catch (error) {
      console.error("Update testimonial error:", error);
      res.status(400).json({ message: "Invalid testimonial data" });
    }
  });

  app.delete("/api/testimonials/:id", authenticateToken, async (req, res) => {
    try {
      const { id } = req.params;
      const deleted = await storage.deleteTestimonial(id);
      if (!deleted) {
        return res.status(404).json({ message: "Testimonial not found" });
      }
      res.json({ message: "Testimonial deleted successfully" });
    } catch (error) {
      console.error("Delete testimonial error:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Contact form submission
  app.post("/api/contact", async (req, res) => {
    try {
      const { firstName, lastName, email, company, service, message } = req.body;
      
      if (!firstName || !lastName || !email || !message) {
        return res.status(400).json({ message: "Required fields missing" });
      }

      // Here you would typically save to database or send email
      // For now, just return success
      console.log("Contact form submission:", { firstName, lastName, email, company, service, message });
      
      res.json({ message: "Contact form submitted successfully" });
    } catch (error) {
      console.error("Contact form error:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Seed admin user if none exists
  const seedAdminUser = async () => {
    try {
      const existingUser = await storage.getUserByUsername("admin");
      if (!existingUser) {
        const hashedPassword = await bcrypt.hash("admin123", 10);
        await storage.createUser({
          username: "admin",
          password: hashedPassword,
        });
        console.log("Admin user created: admin/admin123");
      }
    } catch (error) {
      console.error("Error seeding admin user:", error);
    }
  };

  seedAdminUser();

  const httpServer = createServer(app);
  return httpServer;
}
