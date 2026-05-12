
export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  coverImage?: string;
  excerpt: string;
  content: string;
  publishDate: string;
  tags: string[];
  metaTitle: string;
  metaDescription: string;
}

export interface BlogPostCardProps {
  post: BlogPost;
}
