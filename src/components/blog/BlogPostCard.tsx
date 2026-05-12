
import { Link } from "react-router-dom";
import { Calendar, Brain, TrendingUp, Users, FileCheck, Stethoscope, Building2, Target } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { BlogPostCardProps } from "@/types/blog";

const BlogPostCard = ({ post }: BlogPostCardProps) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  // Determine icon based on post tags/category
  const getPostIcon = () => {
    const tags = post.tags.map(tag => tag.toLowerCase());
    
    if (tags.some(tag => tag.includes('ai') || tag.includes('technology'))) {
      return <Brain className="w-12 h-12" />;
    } else if (tags.some(tag => tag.includes('trend') || tag.includes('industry'))) {
      return <TrendingUp className="w-12 h-12" />;
    } else if (tags.some(tag => tag.includes('recruit') || tag.includes('hiring'))) {
      return <Users className="w-12 h-12" />;
    } else if (tags.some(tag => tag.includes('license') || tag.includes('verification') || tag.includes('compliance'))) {
      return <FileCheck className="w-12 h-12" />;
    } else if (tags.some(tag => tag.includes('athletic') || tag.includes('physical') || tag.includes('therapist'))) {
      return <Stethoscope className="w-12 h-12" />;
    } else if (tags.some(tag => tag.includes('clinic') || tag.includes('growth') || tag.includes('facility'))) {
      return <Building2 className="w-12 h-12" />;
    } else {
      return <Target className="w-12 h-12" />;
    }
  };

  return (
    <Card className="hover-lift overflow-hidden h-full">
      <div className="aspect-video flex items-center justify-center bg-gradient-to-br from-primary/10 to-secondary/10">
        <div className="text-primary">
          {getPostIcon()}
        </div>
      </div>
      
      <CardContent className="p-6 flex flex-col flex-grow">
        <div className="flex items-center text-sm text-gray-500 mb-3">
          <Calendar className="h-4 w-4 mr-2" />
          {formatDate(post.publishDate)}
        </div>
        
        <h2 className="text-xl font-semibold mb-3 line-clamp-2 hover:text-primary transition-colors">
          <Link to={`/blog/${post.slug}`}>
            {post.title}
          </Link>
        </h2>
        
        <p className="text-gray-600 mb-4 line-clamp-3 flex-grow">
          {post.excerpt}
        </p>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {post.tags.map((tag, index) => (
            <span
              key={index}
              className="bg-primary/10 text-primary px-2 py-1 rounded-full text-xs"
            >
              {tag}
            </span>
          ))}
        </div>
        
        <Link
          to={`/blog/${post.slug}`}
          className="inline-flex items-center text-primary hover:text-primary-dark font-medium mt-auto"
        >
          Read More →
        </Link>
      </CardContent>
    </Card>
  );
};

export default BlogPostCard;
