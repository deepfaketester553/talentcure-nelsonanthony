
import { useParams, Link } from "react-router-dom";
import SEOHead from "@/components/SEOHead";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BreadcrumbNav from "@/components/BreadcrumbNav";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar } from "lucide-react";
import { getBlogPostBySlug } from "@/data/blogPosts";
import { getOrganizationSchema } from "@/utils/structuredData";

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? getBlogPostBySlug(slug) : undefined;

  if (!post) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <div className="container mx-auto px-4 py-16 text-center">
          <h1 className="text-4xl font-bold mb-4">Post Not Found</h1>
          <p className="text-gray-600 mb-8">The blog post you're looking for doesn't exist.</p>
          <Link to="/blog">
            <Button>Back to Blog</Button>
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const structuredData = [
    getOrganizationSchema(),
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "headline": post.title,
      "description": post.excerpt,
      "image": post.coverImage,
      "author": {
        "@type": "Organization",
        "name": "TalentCure"
      },
      "publisher": {
        "@type": "Organization",
        "name": "TalentCure",
        "logo": {
          "@type": "ImageObject",
          "url": "https://www.talentcure.com/assets/logo.png"
        }
      },
      "datePublished": post.publishDate,
      "dateModified": post.publishDate,
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": `https://www.talentcure.com/blog/${post.slug}`
      }
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <SEOHead
        title={post.metaTitle}
        description={post.metaDescription}
        keywords={post.tags.join(', ')}
        canonicalUrl={`https://www.talentcure.com/blog/${post.slug}`}
        ogImage={post.coverImage}
        structuredData={structuredData}
      />
      
      <Header />
      <BreadcrumbNav 
        items={[
          { name: "Blog", href: "/blog" },
          { name: post.title }
        ]} 
      />
      
      <main>
        <article className="py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              {/* Article Header */}
              <header className="mb-8">
                <div className="flex items-center text-sm text-gray-500 mb-4">
                  <Calendar className="h-4 w-4 mr-2" />
                  {formatDate(post.publishDate)}
                </div>
                
                <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                  {post.title}
                </h1>
                
                <p className="text-xl text-gray-600 leading-relaxed mb-6">
                  {post.excerpt}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-8">
                  {post.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </header>

              {/* Cover Image - Removed */}

              {/* Article Content */}
              <div 
                className="prose prose-lg max-w-none mb-12 prose-headings:font-bold prose-h2:text-3xl prose-h2:mt-12 prose-h2:mb-6 prose-h3:text-2xl prose-h3:mt-8 prose-h3:mb-4 prose-h4:text-xl prose-h4:mt-6 prose-h4:mb-3 prose-p:mb-6 prose-p:text-lg prose-p:leading-relaxed prose-ul:my-6 prose-ul:space-y-3 prose-li:text-lg prose-strong:text-gray-900 prose-strong:font-semibold prose-img:rounded-lg prose-img:my-8"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />

              {/* CTA Section */}
              <Card className="bg-gradient-to-br from-primary/5 to-secondary/5 border-primary/20">
                <CardContent className="p-8 text-center">
                  <h3 className="text-2xl font-bold mb-4">
                    Ready to Transform Your Healthcare Hiring?
                  </h3>
                  <p className="text-gray-600 mb-6">
                    Join hundreds of healthcare facilities that have revolutionized their hiring process with TalentCure's AI-powered platform.
                  </p>
                  <Link to="/book-demo">
                    <Button size="lg" className="bg-gradient-healthcare hover:opacity-90">
                      Book a Demo with TalentCure
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>
          </div>
        </article>
      </main>
      
      <Footer />
    </div>
  );
};

export default BlogPost;
