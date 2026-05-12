
import SEOHead from "@/components/SEOHead";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BreadcrumbNav from "@/components/BreadcrumbNav";
import BlogPostCard from "@/components/blog/BlogPostCard";
import { Card, CardContent } from "@/components/ui/card";
import { getOrganizationSchema } from "@/utils/structuredData";
import { getAllBlogPosts } from "@/data/blogPosts";
import { useState } from "react";

const Blog = () => {
  const blogPosts = getAllBlogPosts();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  
  const structuredData = [
    getOrganizationSchema(),
    {
      "@context": "https://schema.org",
      "@type": "Blog",
      "name": "TalentCure Healthcare Hiring Blog",
      "description": "Insights for smarter healthcare hiring. Expert tips on recruiting nurses, doctors, and healthcare professionals.",
      "url": "https://www.talentcure.com/blog",
      "publisher": {
        "@type": "Organization",
        "name": "TalentCure"
      },
      "blogPost": blogPosts.map(post => ({
        "@type": "BlogPosting",
        "headline": post.title,
        "description": post.excerpt,
        "url": `https://www.talentcure.com/blog/${post.slug}`,
        "datePublished": post.publishDate,
        "author": {
          "@type": "Organization",
          "name": "TalentCure"
        }
      }))
    }
  ];

  const categories = [
    "Hiring Tips",
    "Cost Saving", 
    "Clinic Growth",
    "Healthcare Recruiting",
    "Industry Trends",
    "Staffing Strategies"
  ];

  const popularTags = ["Nurse Hiring", "AI Recruiting", "Healthcare Trends", "Physician Recruitment", "Staff Retention"];

  // Filter posts by selected category
  const filteredPosts = selectedCategory 
    ? blogPosts.filter(post => post.tags.includes(selectedCategory))
    : blogPosts;

  const handleCategoryClick = (category: string) => {
    setSelectedCategory(selectedCategory === category ? null : category);
  };

  return (
    <div className="min-h-screen bg-white">
      <SEOHead
        title="Insights for Smarter Healthcare Hiring | TalentCure Blog"
        description="Get expert insights on healthcare hiring, recruitment strategies, and staffing solutions. Learn how to hire nurses, doctors, and healthcare professionals more effectively."
        keywords="healthcare hiring insights, medical recruitment blog, nurse hiring tips, healthcare staffing strategies, clinic hiring advice"
        canonicalUrl="https://www.talentcure.com/blog"
        structuredData={structuredData}
      />
      
      <Header />
      <BreadcrumbNav items={[{ name: "Blog" }]} />
      
      <main>
        {/* Hero Section */}
        <section className="py-16 bg-gradient-to-br from-primary/5 to-secondary/5">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Insights for Smarter Healthcare Hiring
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                Expert strategies, practical tips, and industry insights to help healthcare facilities hire better, faster, and more cost-effectively.
              </p>
            </div>
          </div>
        </section>

        {/* Blog Posts Grid */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Content */}
                <div className="lg:col-span-2">
                  <div className="flex items-center justify-between mb-8">
                    <h2 className="text-2xl font-bold">
                      {selectedCategory ? `${selectedCategory} Articles` : "Latest Articles"}
                    </h2>
                    {selectedCategory && (
                      <button
                        onClick={() => setSelectedCategory(null)}
                        className="text-primary hover:text-primary-dark text-sm font-medium"
                      >
                        Clear Filter
                      </button>
                    )}
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {filteredPosts.map((post) => (
                      <BlogPostCard key={post.id} post={post} />
                    ))}
                  </div>
                  {filteredPosts.length === 0 && (
                    <div className="text-center py-12">
                      <p className="text-gray-600">No articles found for this category.</p>
                    </div>
                  )}
                </div>

                {/* Sidebar */}
                <div className="lg:col-span-1">
                  <Card className="mb-8">
                    <CardContent className="p-6">
                      <h3 className="text-lg font-semibold mb-4">Categories</h3>
                      <div className="space-y-2">
                        {categories.map((category, index) => (
                          <button
                            key={index}
                            onClick={() => handleCategoryClick(category)}
                            className={`w-full text-left px-3 py-2 rounded transition-colors ${
                              selectedCategory === category
                                ? 'bg-primary text-white'
                                : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                            }`}
                          >
                            {category}
                          </button>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <h3 className="text-lg font-semibold mb-4">Popular Topics</h3>
                      <div className="flex flex-wrap gap-2">
                        {popularTags.map((tag, index) => (
                          <span
                            key={index}
                            className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Blog;
