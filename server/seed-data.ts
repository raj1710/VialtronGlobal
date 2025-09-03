import { db } from "./db";
import { users, banners, services, blogs, testimonials } from "@shared/schema";
import bcrypt from "bcrypt";

export async function seedDatabase() {
  try {
    console.log("Starting database seeding...");

    // Seed admin user if not exists
    const existingUser = await db.select().from(users).limit(1);
    if (existingUser.length === 0) {
      const hashedPassword = await bcrypt.hash("admin123", 10);
      await db.insert(users).values({
        username: "admin",
        password: hashedPassword,
      });
      console.log("✓ Admin user created (admin/admin123)");
    }

    // Seed banners
    const existingBanners = await db.select().from(banners).limit(1);
    if (existingBanners.length === 0) {
      await db.insert(banners).values([
        {
          title: "Global Trade.\nSeamless Solutions.",
          subtitle: "From customs clearance to freight forwarding, Vialtron delivers end-to-end import-export solutions that keep your business moving forward.",
          imageUrl: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1920&h=1080",
          isVisible: true,
        },
      ]);
      console.log("✓ Banners seeded");
    }

    // Seed services
    const existingServices = await db.select().from(services).limit(1);
    if (existingServices.length === 0) {
      await db.insert(services).values([
        {
          title: "Freight Forwarding",
          description: "Comprehensive freight forwarding services by sea, air, and land with real-time tracking and competitive rates.",
          iconClass: "fas fa-truck",
          isVisible: true,
        },
        {
          title: "Customs Clearance",
          description: "Expert customs brokerage services ensuring compliance and swift clearance for all your shipments.",
          iconClass: "fas fa-file-invoice",
          isVisible: true,
        },
        {
          title: "Warehousing & Storage",
          description: "Secure warehousing and distribution services with inventory management and order fulfillment.",
          iconClass: "fas fa-warehouse",
          isVisible: true,
        },
        {
          title: "Trade Solutions",
          description: "End-to-end trade solutions including documentation, compliance, and supply chain optimization.",
          iconClass: "fas fa-globe",
          isVisible: true,
        },
        {
          title: "Ocean Freight",
          description: "Cost-effective ocean freight solutions for large volume shipments with global port coverage.",
          iconClass: "fas fa-ship",
          isVisible: true,
        },
        {
          title: "Air Freight",
          description: "Fast and reliable air freight services for time-sensitive shipments with express delivery options.",
          iconClass: "fas fa-plane",
          isVisible: true,
        },
        {
          title: "Supply Chain Consulting",
          description: "Strategic supply chain consulting to optimize your logistics operations and reduce costs.",
          iconClass: "fas fa-chart-line",
          isVisible: true,
        },
        {
          title: "Trade Compliance",
          description: "Comprehensive trade compliance services ensuring adherence to international regulations and standards.",
          iconClass: "fas fa-shield-alt",
          isVisible: true,
        },
      ]);
      console.log("✓ Services seeded");
    }

    // Seed testimonials
    const existingTestimonials = await db.select().from(testimonials).limit(1);
    if (existingTestimonials.length === 0) {
      await db.insert(testimonials).values([
        {
          name: "Sarah Chen",
          position: "Supply Chain Director",
          company: "TechFlow Inc.",
          review: "Vialtron has been instrumental in streamlining our import operations. Their customs clearance expertise saved us weeks of delays and thousands in potential penalties.",
          rating: 5,
          isVisible: true,
        },
        {
          name: "Michael Rodriguez",
          position: "Operations Manager",
          company: "GlobalTrade Solutions",
          review: "Outstanding service and transparency. Vialtron's team goes above and beyond to ensure our shipments arrive on time and within budget. Their real-time tracking system is exceptional.",
          rating: 5,
          isVisible: true,
        },
        {
          name: "Lisa Thompson",
          position: "CEO",
          company: "Pacific Imports",
          review: "Professional, reliable, and cost-effective. Vialtron has become our go-to partner for all international shipping needs. Their expertise in trade compliance is unmatched.",
          rating: 5,
          isVisible: true,
        },
        {
          name: "David Kim",
          position: "Logistics Manager",
          company: "Innovative Electronics",
          review: "Working with Vialtron transformed our supply chain efficiency. Their warehousing solutions and inventory management have reduced our operational costs by 30%.",
          rating: 5,
          isVisible: true,
        },
        {
          name: "Maria Garcia",
          position: "International Trade Specialist",
          company: "Apex Manufacturing",
          review: "Vialtron's customs brokerage services are top-notch. They handle complex documentation with ease and always keep us informed throughout the clearance process.",
          rating: 5,
          isVisible: true,
        },
        {
          name: "James Wilson",
          position: "Procurement Director",
          company: "Strategic Industries",
          review: "The freight forwarding services provided by Vialtron are exceptional. Their global network ensures our products reach markets worldwide efficiently and securely.",
          rating: 5,
          isVisible: true,
        },
      ]);
      console.log("✓ Testimonials seeded");
    }

    // Seed blogs
    const existingBlogs = await db.select().from(blogs).limit(1);
    if (existingBlogs.length === 0) {
      await db.insert(blogs).values([
        {
          title: "New EU Import Regulations: What Importers Need to Know",
          slug: "eu-import-regulations-2024",
          content: `The European Union has introduced comprehensive new import regulations that will take effect in April 2024. These changes represent the most significant update to EU trade policy in over a decade and will impact businesses across all sectors.

**Key Changes Include:**

**Enhanced Documentation Requirements**
All imports will now require additional digital documentation, including detailed supply chain information and environmental impact assessments. This move is part of the EU's broader Green Deal initiative.

**New Duty Structures**
The updated regulations introduce tiered duty rates based on the environmental footprint of goods and their country of origin. Products from countries with strong environmental standards may qualify for reduced rates.

**Digital-First Approach**
Paper-based processes are being phased out in favor of digital submissions. All documentation must be submitted through the new EU Trade Portal, which will be operational by March 2024.

**Compliance Deadlines**
- February 2024: Registration in the new EU Trade Portal required
- March 2024: Staff training on new procedures must be completed  
- April 2024: Full implementation begins

**How Vialtron Can Help**
Our team of trade specialists has been working closely with EU authorities to understand these changes. We're already updating our systems and training our staff to ensure seamless transitions for our clients.

Contact us today to discuss how these changes might affect your business and to develop a compliance strategy that keeps your operations running smoothly.`,
          excerpt: "The European Union has introduced new import regulations effective April 2024. Here's what businesses need to prepare for...",
          imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&h=400",
          isVisible: true,
        },
        {
          title: "Optimizing Warehouse Operations for Faster Distribution",
          slug: "warehouse-optimization-guide",
          content: `Modern warehousing is evolving rapidly, driven by e-commerce growth and customer expectations for faster delivery. Optimizing your warehouse operations can significantly improve distribution efficiency while reducing costs.

**Key Optimization Strategies:**

**Layout and Design**
- Implement ABC analysis to position fast-moving items near shipping areas
- Use vertical space efficiently with proper racking systems
- Create clear pathways for smooth traffic flow
- Designate specific areas for receiving, storage, picking, and shipping

**Technology Integration**
Warehouse Management Systems (WMS) can automate many processes and provide real-time visibility into inventory levels and locations. Key features include:
- Automated inventory tracking
- Optimized picking routes
- Real-time stock level monitoring
- Integration with shipping systems

**Staff Training and Procedures**
Well-trained staff are essential for efficient operations. Focus on:
- Standard operating procedures for all processes
- Safety training to prevent accidents and delays
- Cross-training to ensure flexibility during peak periods
- Performance metrics and continuous improvement

**Inventory Management**
- Implement just-in-time inventory principles
- Use demand forecasting to optimize stock levels
- Regular cycle counting to maintain accuracy
- Clear labeling and organization systems

**Measuring Success**
Track key performance indicators such as:
- Order fulfillment time
- Inventory accuracy rates
- Cost per shipment
- Space utilization rates

At Vialtron, our warehousing solutions incorporate these best practices to ensure your products are stored securely and shipped efficiently. Our state-of-the-art facilities use the latest technology to optimize every aspect of the warehousing process.`,
          excerpt: "Learn how modern warehousing technologies and best practices can significantly improve your distribution efficiency...",
          imageUrl: "https://images.unsplash.com/photo-1494412651409-8963ce7935a7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&h=400",
          isVisible: true,
        },
        {
          title: "Air Freight vs. Sea Freight: Choosing the Right Option",
          slug: "air-freight-vs-sea-freight",
          content: `When it comes to international shipping, choosing between air freight and sea freight can significantly impact your costs, delivery times, and overall supply chain efficiency. Understanding the advantages and limitations of each option is crucial for making informed decisions.

**Air Freight: Speed and Reliability**

**Advantages:**
- Fastest shipping option (1-7 days for most destinations)
- High security and reduced risk of damage
- Reliable scheduling with minimal weather delays
- Excellent for high-value or time-sensitive goods
- Lower insurance costs due to reduced transit time

**Disadvantages:**
- Higher cost per kilogram
- Weight and size restrictions
- Limited capacity for oversized items
- Environmental impact concerns

**Sea Freight: Economy and Capacity**

**Advantages:**
- Most cost-effective for large volumes
- Can handle oversized and heavy cargo
- Lower environmental impact per unit shipped
- Suitable for non-urgent shipments
- No weight restrictions for container shipping

**Disadvantages:**
- Longer transit times (15-45 days)
- Weather-dependent scheduling
- Port congestion can cause delays
- Higher risk of damage due to longer handling

**Making the Right Choice**

Consider these factors when deciding:

**Time Sensitivity**
If your products are needed urgently or have short shelf lives, air freight is typically the better choice despite higher costs.

**Value-to-Weight Ratio**
High-value, lightweight items often justify air freight costs. For heavy, low-value goods, sea freight is usually more economical.

**Seasonality**
During peak seasons, air freight capacity becomes limited and expensive. Planning ahead allows you to use sea freight for non-urgent items.

**Destination**
Some locations have limited air freight capacity or infrequent sailings, which may influence your choice.

**Hybrid Solutions**
Many businesses use a combination of both modes, shipping urgent items by air and regular inventory by sea.

Vialtron's logistics experts can help you analyze your shipping needs and develop an optimal strategy that balances cost, speed, and reliability. Contact us to discuss your specific requirements.`,
          excerpt: "Compare costs, transit times, and benefits of different shipping methods to make informed decisions for your cargo...",
          imageUrl: "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&h=400",
          isVisible: true,
        },
        {
          title: "Understanding Customs Documentation: A Complete Guide",
          slug: "customs-documentation-guide",
          content: `Proper customs documentation is essential for smooth international trade operations. Incomplete or incorrect paperwork is one of the leading causes of shipment delays and additional costs.

**Essential Documents for Import/Export:**

**Commercial Invoice**
The most important document, containing:
- Detailed description of goods
- Quantity and unit prices
- Total value of shipment
- Terms of sale (Incoterms)
- Shipper and consignee information

**Packing List**
Provides detailed information about the contents of each package, including:
- Weight and dimensions of each item
- Package markings and numbers
- Method of packing
- Total gross and net weights

**Bill of Lading/Airway Bill**
Serves as a receipt for goods and contract of carriage:
- Ocean freight: Bill of Lading (B/L)
- Air freight: Air Waybill (AWB)
- Contains routing information and shipping terms

**Certificate of Origin**
Certifies the country where goods were manufactured:
- Required for preferential duty rates
- Must be issued by authorized chamber of commerce
- Some countries require specific formats

**Additional Documents by Product Type:**

**Food and Agricultural Products**
- Phytosanitary certificates
- Health certificates
- FDA registration numbers

**Pharmaceuticals and Medical Devices**
- FDA approvals
- Good Manufacturing Practice certificates
- Import licenses

**Electronics and Telecommunications**
- FCC certifications
- CE marking documentation
- RoHS compliance certificates

**Common Documentation Mistakes:**

1. **Inconsistent Information**: Ensure all documents contain matching details
2. **Incorrect Classifications**: Use proper Harmonized System (HS) codes
3. **Missing Signatures**: All required signatures must be original
4. **Outdated Certificates**: Check expiration dates on all certificates
5. **Incomplete Descriptions**: Provide detailed product descriptions

**Digital Documentation Trends**

The industry is moving toward digital documentation:
- Electronic bills of lading gaining acceptance
- Blockchain for document verification
- Digital signatures becoming standard
- Cloud-based document management systems

**Best Practices:**

- Maintain document templates for consistency
- Establish relationships with reliable freight forwarders
- Stay updated on changing regulations
- Keep digital copies of all documents
- Review documents before shipment departure

Vialtron's customs brokerage team ensures all your documentation is complete and compliant. We stay current with changing regulations and can help you navigate complex documentation requirements for any destination.`,
          excerpt: "A comprehensive guide to essential customs documents and best practices for smooth international shipping...",
          imageUrl: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&h=400",
          isVisible: true,
        },
        {
          title: "Supply Chain Resilience: Lessons from Global Disruptions",
          slug: "supply-chain-resilience-2024",
          content: `Recent global events have highlighted the importance of building resilient supply chains. Companies that thrived during disruptions shared common characteristics in their supply chain strategies.

**Key Components of Resilient Supply Chains:**

**Diversification Strategy**
- Multiple suppliers for critical components
- Geographic distribution of suppliers
- Alternative transportation routes
- Flexible manufacturing locations

**Visibility and Monitoring**
Real-time visibility into your supply chain enables quick responses to disruptions:
- End-to-end tracking systems
- Supplier performance monitoring
- Risk assessment tools
- Early warning systems

**Inventory Optimization**
Balancing cost efficiency with risk mitigation:
- Strategic safety stock for critical items
- Regional distribution centers
- Vendor-managed inventory programs
- Just-in-case vs. just-in-time approaches

**Supplier Relationship Management**
Strong partnerships are crucial during crises:
- Regular communication channels
- Collaborative planning processes
- Shared risk assessment
- Long-term contracts with flexibility clauses

**Technology Integration**
Modern technology enables better supply chain management:
- AI-powered demand forecasting
- IoT sensors for real-time monitoring
- Blockchain for transparency
- Cloud-based collaboration platforms

**Risk Assessment and Planning**
Proactive risk management prevents many disruptions:
- Regular risk assessments
- Scenario planning exercises
- Business continuity plans
- Insurance and financial hedging

**Building Flexibility**
Adaptable supply chains recover faster:
- Modular supply chain design
- Cross-trained workforce
- Flexible contracts and agreements
- Rapid scaling capabilities

**Sustainability Considerations**
Environmental and social sustainability strengthen long-term resilience:
- Sustainable sourcing practices
- Carbon footprint reduction
- Social responsibility in supplier selection
- Circular economy principles

**Implementation Roadmap:**

**Phase 1: Assessment (Months 1-2)**
- Map current supply chain
- Identify vulnerabilities
- Assess supplier capabilities

**Phase 2: Strategy Development (Months 3-4)**
- Define resilience objectives
- Develop diversification plans
- Select technology solutions

**Phase 3: Implementation (Months 5-12)**
- Onboard new suppliers
- Deploy monitoring systems
- Train staff on new processes

**Phase 4: Continuous Improvement (Ongoing)**
- Regular performance reviews
- Update risk assessments
- Refine strategies based on learnings

Vialtron helps businesses build resilient supply chains through our comprehensive logistics solutions and global network of partners. Our expertise in risk management and supply chain optimization can help your business thrive in uncertain times.`,
          excerpt: "Learn how to build resilient supply chains that can withstand global disruptions and maintain operational continuity...",
          imageUrl: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&h=400",
          isVisible: true,
        },
      ]);
      console.log("✓ Blogs seeded");
    }

    console.log("Database seeding completed successfully!");
  } catch (error) {
    console.error("Error seeding database:", error);
    throw error;
  }
}
