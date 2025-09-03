import { 
  users, banners, services, blogs, testimonials,
  type User, type InsertUser,
  type Banner, type InsertBanner,
  type Service, type InsertService, 
  type Blog, type InsertBlog,
  type Testimonial, type InsertTestimonial
} from "@shared/schema";
import { db } from "./db";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Banner methods
  getBanners(visibleOnly?: boolean): Promise<Banner[]>;
  createBanner(banner: InsertBanner): Promise<Banner>;
  updateBanner(id: string, banner: Partial<InsertBanner>): Promise<Banner | undefined>;
  deleteBanner(id: string): Promise<boolean>;

  // Service methods
  getServices(visibleOnly?: boolean): Promise<Service[]>;
  createService(service: InsertService): Promise<Service>;
  updateService(id: string, service: Partial<InsertService>): Promise<Service | undefined>;
  deleteService(id: string): Promise<boolean>;

  // Blog methods
  getBlogs(visibleOnly?: boolean): Promise<Blog[]>;
  getBlogBySlug(slug: string): Promise<Blog | undefined>;
  createBlog(blog: InsertBlog): Promise<Blog>;
  updateBlog(id: string, blog: Partial<InsertBlog>): Promise<Blog | undefined>;
  deleteBlog(id: string): Promise<boolean>;

  // Testimonial methods
  getTestimonials(visibleOnly?: boolean): Promise<Testimonial[]>;
  createTestimonial(testimonial: InsertTestimonial): Promise<Testimonial>;
  updateTestimonial(id: string, testimonial: Partial<InsertTestimonial>): Promise<Testimonial | undefined>;
  deleteTestimonial(id: string): Promise<boolean>;
}

export class DatabaseStorage implements IStorage {
  // User methods
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  // Banner methods
  async getBanners(visibleOnly = false): Promise<Banner[]> {
    const query = db.select().from(banners);
    if (visibleOnly) {
      query.where(eq(banners.isVisible, true));
    }
    return await query.orderBy(desc(banners.createdAt));
  }

  async createBanner(banner: InsertBanner): Promise<Banner> {
    const [newBanner] = await db
      .insert(banners)
      .values({
        ...banner,
        updatedAt: new Date(),
      })
      .returning();
    return newBanner;
  }

  async updateBanner(id: string, banner: Partial<InsertBanner>): Promise<Banner | undefined> {
    const [updatedBanner] = await db
      .update(banners)
      .set({
        ...banner,
        updatedAt: new Date(),
      })
      .where(eq(banners.id, id))
      .returning();
    return updatedBanner || undefined;
  }

  async deleteBanner(id: string): Promise<boolean> {
    const result = await db.delete(banners).where(eq(banners.id, id));
    return (result.rowCount ?? 0) > 0;
  }

  // Service methods
  async getServices(visibleOnly = false): Promise<Service[]> {
    const query = db.select().from(services);
    if (visibleOnly) {
      query.where(eq(services.isVisible, true));
    }
    return await query.orderBy(desc(services.createdAt));
  }

  async createService(service: InsertService): Promise<Service> {
    const [newService] = await db
      .insert(services)
      .values({
        ...service,
        updatedAt: new Date(),
      })
      .returning();
    return newService;
  }

  async updateService(id: string, service: Partial<InsertService>): Promise<Service | undefined> {
    const [updatedService] = await db
      .update(services)
      .set({
        ...service,
        updatedAt: new Date(),
      })
      .where(eq(services.id, id))
      .returning();
    return updatedService || undefined;
  }

  async deleteService(id: string): Promise<boolean> {
    const result = await db.delete(services).where(eq(services.id, id));
    return (result.rowCount ?? 0) > 0;
  }

  // Blog methods
  async getBlogs(visibleOnly = false): Promise<Blog[]> {
    const query = db.select().from(blogs);
    if (visibleOnly) {
      query.where(eq(blogs.isVisible, true));
    }
    return await query.orderBy(desc(blogs.createdAt));
  }

  async getBlogBySlug(slug: string): Promise<Blog | undefined> {
    const [blog] = await db.select().from(blogs).where(eq(blogs.slug, slug));
    return blog || undefined;
  }

  async createBlog(blog: InsertBlog): Promise<Blog> {
    const [newBlog] = await db
      .insert(blogs)
      .values({
        ...blog,
        updatedAt: new Date(),
      })
      .returning();
    return newBlog;
  }

  async updateBlog(id: string, blog: Partial<InsertBlog>): Promise<Blog | undefined> {
    const [updatedBlog] = await db
      .update(blogs)
      .set({
        ...blog,
        updatedAt: new Date(),
      })
      .where(eq(blogs.id, id))
      .returning();
    return updatedBlog || undefined;
  }

  async deleteBlog(id: string): Promise<boolean> {
    const result = await db.delete(blogs).where(eq(blogs.id, id));
    return (result.rowCount ?? 0) > 0;
  }

  // Testimonial methods
  async getTestimonials(visibleOnly = false): Promise<Testimonial[]> {
    const query = db.select().from(testimonials);
    if (visibleOnly) {
      query.where(eq(testimonials.isVisible, true));
    }
    return await query.orderBy(desc(testimonials.createdAt));
  }

  async createTestimonial(testimonial: InsertTestimonial): Promise<Testimonial> {
    const [newTestimonial] = await db
      .insert(testimonials)
      .values({
        ...testimonial,
        updatedAt: new Date(),
      })
      .returning();
    return newTestimonial;
  }

  async updateTestimonial(id: string, testimonial: Partial<InsertTestimonial>): Promise<Testimonial | undefined> {
    const [updatedTestimonial] = await db
      .update(testimonials)
      .set({
        ...testimonial,
        updatedAt: new Date(),
      })
      .where(eq(testimonials.id, id))
      .returning();
    return updatedTestimonial || undefined;
  }

  async deleteTestimonial(id: string): Promise<boolean> {
    const result = await db.delete(testimonials).where(eq(testimonials.id, id));
    return (result.rowCount ?? 0) > 0;
  }
}

export const storage = new DatabaseStorage();
