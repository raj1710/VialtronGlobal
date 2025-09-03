import { useState } from "react";
import SEOHead from "@/components/ui/seo-head";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link } from "wouter";

interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

const faqData: FAQItem[] = [
  {
    id: "1",
    question: "What import-export services do you provide?",
    answer: "Vialtron offers comprehensive trade solutions including freight forwarding by sea, air, and land, customs clearance and brokerage, warehousing and distribution, trade consulting, documentation services, and supply chain optimization.",
    category: "services"
  },
  {
    id: "2",
    question: "How do I get a quote for shipping?",
    answer: "You can request a free quote by filling out our contact form, calling us directly, or emailing us with your shipment details including origin, destination, cargo type, dimensions, weight, and preferred shipping method. We typically respond within 2-4 hours.",
    category: "pricing"
  },
  {
    id: "3",
    question: "What documents do I need for import/export?",
    answer: "Required documents vary by country and product type but typically include commercial invoice, packing list, bill of lading or airway bill, certificate of origin, and any required permits or licenses. Our team helps ensure all documentation is complete and compliant.",
    category: "documentation"
  },
  {
    id: "4",
    question: "How long does customs clearance take?",
    answer: "Customs clearance typically takes 1-3 business days for standard shipments. Complex or high-value shipments may require additional time. Our customs brokerage team works to minimize delays and keep you informed throughout the process.",
    category: "customs"
  },
  {
    id: "5",
    question: "Do you provide shipment tracking?",
    answer: "Yes, we provide real-time tracking for all shipments through our online portal. You'll receive regular updates on your shipment's status and location throughout the entire journey from origin to destination.",
    category: "tracking"
  },
  {
    id: "6",
    question: "What are your shipping rates?",
    answer: "Shipping rates depend on various factors including origin, destination, cargo type, weight, dimensions, and service level. We offer competitive rates and transparent pricing with no hidden fees. Contact us for a detailed quote.",
    category: "pricing"
  },
  {
    id: "7",
    question: "Do you handle dangerous goods shipments?",
    answer: "Yes, we are certified to handle dangerous goods (DG) shipments following IATA and IMDG regulations. Our trained staff ensures proper classification, packaging, labeling, and documentation for safe transport of hazardous materials.",
    category: "services"
  },
  {
    id: "8",
    question: "What insurance options are available?",
    answer: "We offer comprehensive cargo insurance options to protect your shipments against loss or damage. Coverage options include full replacement value, declared value, and specialized coverage for high-value or sensitive cargo.",
    category: "insurance"
  },
  {
    id: "9",
    question: "Can you help with trade compliance?",
    answer: "Absolutely. Our trade compliance experts help ensure your shipments meet all regulatory requirements, including restricted party screening, export/import licensing, duty optimization, and adherence to international trade regulations.",
    category: "compliance"
  },
  {
    id: "10",
    question: "What payment methods do you accept?",
    answer: "We accept various payment methods including wire transfers, credit cards, letters of credit, and established credit accounts for qualified customers. Payment terms can be arranged based on your business relationship with us.",
    category: "payment"
  }
];

const categories = [
  { key: "all", label: "All Questions" },
  { key: "services", label: "Services" },
  { key: "pricing", label: "Pricing" },
  { key: "customs", label: "Customs" },
  { key: "documentation", label: "Documentation" },
  { key: "tracking", label: "Tracking" },
  { key: "insurance", label: "Insurance" },
  { key: "compliance", label: "Compliance" },
  { key: "payment", label: "Payment" }
];

export default function FAQ() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedItems, setExpandedItems] = useState<string[]>([]);

  const filteredFAQs = faqData.filter(faq => {
    const matchesCategory = selectedCategory === "all" || faq.category === selectedCategory;
    const matchesSearch = faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const toggleExpanded = (id: string) => {
    setExpandedItems(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  return (
    <>
      <SEOHead
        title="Frequently Asked Questions | Vialtron Import-Export Services"
        description="Find answers to common questions about Vialtron's import-export services, shipping rates, customs clearance, documentation, and trade compliance."
        keywords="import export FAQ, shipping questions, customs clearance help, trade documentation, freight forwarding answers"
      />

      {/* Hero Section */}
      <section className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-6" data-testid="faq-hero-title">
              Frequently Asked Questions
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed" data-testid="faq-hero-subtitle">
              Find quick answers to common questions about our import-export services, 
              shipping processes, and trade solutions.
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-8">
            <div className="relative">
              <Input
                type="text"
                placeholder="Search for answers..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 py-4 text-lg"
                data-testid="faq-search-input"
              />
              <i className="fas fa-search absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground"></i>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Category Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-card rounded-xl p-6 border border-border sticky top-8">
                <h3 className="text-lg font-semibold text-card-foreground mb-4">Categories</h3>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <button
                      key={category.key}
                      onClick={() => setSelectedCategory(category.key)}
                      className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                        selectedCategory === category.key
                          ? "bg-primary text-primary-foreground"
                          : "text-muted-foreground hover:text-foreground hover:bg-muted"
                      }`}
                      data-testid={`faq-category-${category.key}`}
                    >
                      {category.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* FAQ Items */}
            <div className="lg:col-span-3">
              {filteredFAQs.length > 0 ? (
                <div className="space-y-4">
                  {filteredFAQs.map((faq) => (
                    <div key={faq.id} className="bg-card rounded-xl border border-border overflow-hidden" data-testid={`faq-item-${faq.id}`}>
                      <button
                        onClick={() => toggleExpanded(faq.id)}
                        className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-muted transition-colors"
                        data-testid={`faq-question-${faq.id}`}
                      >
                        <h4 className="text-lg font-semibold text-card-foreground pr-4">
                          {faq.question}
                        </h4>
                        <i className={`fas fa-chevron-${expandedItems.includes(faq.id) ? 'up' : 'down'} text-muted-foreground`}></i>
                      </button>
                      
                      {expandedItems.includes(faq.id) && (
                        <div className="px-6 pb-4 border-t border-border" data-testid={`faq-answer-${faq.id}`}>
                          <p className="text-muted-foreground leading-relaxed pt-4">
                            {faq.answer}
                          </p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
                    <i className="fas fa-search text-muted-foreground text-3xl"></i>
                  </div>
                  <h3 className="text-2xl font-semibold text-foreground mb-4">No Results Found</h3>
                  <p className="text-muted-foreground mb-6">
                    Try adjusting your search terms or browse different categories.
                  </p>
                  <Button onClick={() => { setSearchQuery(""); setSelectedCategory("all"); }} data-testid="faq-clear-filters">
                    Clear Filters
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-muted">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">Still Have Questions?</h2>
          <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
            Can't find the answer you're looking for? Our expert team is here to help 
            with any specific questions about your import-export needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button className="px-8 py-4 rounded-lg font-semibold" data-testid="faq-contact-us">
                Contact Our Experts
              </Button>
            </Link>
            <Button variant="outline" className="px-8 py-4 rounded-lg font-semibold" data-testid="faq-call-us">
              <i className="fas fa-phone mr-2"></i>
              Call +1 (555) 123-4567
            </Button>
          </div>
        </div>
      </section>

      {/* Popular Resources */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">Popular Resources</h2>
            <p className="text-lg text-muted-foreground">
              Additional resources to help with your import-export operations
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-card rounded-xl p-6 border border-border text-center hover:shadow-lg transition-all duration-300" data-testid="resource-guides">
              <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-book text-primary text-2xl"></i>
              </div>
              <h3 className="text-lg font-semibold text-card-foreground mb-2">Trade Guides</h3>
              <p className="text-muted-foreground mb-4">Comprehensive guides on import-export procedures and regulations</p>
              <Button variant="outline" size="sm">Download Guides</Button>
            </div>

            <div className="bg-card rounded-xl p-6 border border-border text-center hover:shadow-lg transition-all duration-300" data-testid="resource-calculator">
              <div className="w-16 h-16 bg-secondary/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-calculator text-secondary text-2xl"></i>
              </div>
              <h3 className="text-lg font-semibold text-card-foreground mb-2">Duty Calculator</h3>
              <p className="text-muted-foreground mb-4">Estimate customs duties and taxes for your shipments</p>
              <Button variant="outline" size="sm">Use Calculator</Button>
            </div>

            <div className="bg-card rounded-xl p-6 border border-border text-center hover:shadow-lg transition-all duration-300" data-testid="resource-blog">
              <div className="w-16 h-16 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-newspaper text-accent text-2xl"></i>
              </div>
              <h3 className="text-lg font-semibold text-card-foreground mb-2">Industry Insights</h3>
              <p className="text-muted-foreground mb-4">Latest news and insights from the world of international trade</p>
              <Link href="/blog">
                <Button variant="outline" size="sm">Read Blog</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
