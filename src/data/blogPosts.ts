
import { BlogPost } from "@/types/blog";
import { aiAndTechnologyPosts } from "./blog/aiAndTechnology";
import { recruitmentStrategiesPosts } from "./blog/recruitmentStrategies";
import { industryTrendsPosts } from "./blog/industryTrends";
import { licensedResumeVerificationPost } from "./blog/licensedResumeVerification";
import { cnaAndMedicalAssistantGuidePost } from "./blog/cnaAndMedicalAssistantGuide";
import { athleticTrainersVsPhysicalTherapistsPost } from "./blog/athleticTrainersVsPhysicalTherapists";

export const blogPosts: BlogPost[] = [
  athleticTrainersVsPhysicalTherapistsPost,
  cnaAndMedicalAssistantGuidePost,
  licensedResumeVerificationPost,
  ...aiAndTechnologyPosts,
  ...recruitmentStrategiesPosts,
  ...industryTrendsPosts
];

export const getAllBlogPosts = (): BlogPost[] => {
  return blogPosts.sort((a, b) => new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime());
};

export const getBlogPostBySlug = (slug: string): BlogPost | undefined => {
  return blogPosts.find(post => post.slug === slug);
};
