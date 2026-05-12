
import { Suspense } from 'react';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from '@/contexts/AuthContext';

// Lazy load pages for better performance
import Index from '@/pages/Index';
import Dashboard from '@/pages/Dashboard';
import Candidates from '@/pages/Candidates';
import Jobs from '@/pages/Jobs';
import Interviews from '@/pages/Interviews';
import Pipeline from '@/pages/Pipeline';
import AIMatching from '@/pages/AIMatching';
import AIMatchingResults from '@/pages/AIMatchingResults';
import Integrations from '@/pages/Integrations';
import Settings from '@/pages/Settings';
import CandidateProfile from '@/pages/CandidateProfile';
import NotFound from '@/pages/NotFound';

// Other pages
import About from '@/pages/About';
import Contact from '@/pages/Contact';
import Pricing from '@/pages/Pricing';
import Blog from '@/pages/Blog';
import BlogPost from '@/pages/BlogPost';
import Terms from '@/pages/Terms';
import Privacy from '@/pages/Privacy';

// Healthcare platform pages
import HealthcareRecruitmentPlatform from '@/pages/HealthcareRecruitmentPlatform';
import ForEmployers from '@/pages/ForEmployers';
import RecruitHealthcareProfessionalsUSA from '@/pages/RecruitHealthcareProfessionalsUSA';
import AlliedHealthRecruitmentUSA from '@/pages/AlliedHealthRecruitmentUSA';
import LocumAndTravelHealthcareRecruitment from '@/pages/LocumAndTravelHealthcareRecruitment';
import HowToHireHealthcareProfessionalsUSA from '@/pages/HowToHireHealthcareProfessionalsUSA';
import CompareHealthcareRecruitmentPlatforms from '@/pages/CompareHealthcareRecruitmentPlatforms';
import BookDemo from '@/pages/BookDemo';
import Login from '@/pages/Login';
import Register from '@/pages/Register';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      retry: 1,
    },
  },
});

// Protected route wrapper
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }
  
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  
  return <>{children}</>;
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TooltipProvider>
          <BrowserRouter>
            <div className="min-h-screen bg-background">
              <Suspense fallback={
                <div className="flex items-center justify-center min-h-screen">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                </div>
              }>
                <Routes>
                  {/* Public routes */}
                  <Route path="/" element={<Index />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/register" element={<Register />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/pricing" element={<Pricing />} />
                  <Route path="/blog" element={<Blog />} />
                  <Route path="/blog/:slug" element={<BlogPost />} />
                  <Route path="/terms" element={<Terms />} />
                  <Route path="/privacy" element={<Privacy />} />

                  {/* Healthcare platform routes */}
                  <Route path="/healthcare-recruitment-platform" element={<HealthcareRecruitmentPlatform />} />
                  <Route path="/for-employers" element={<ForEmployers />} />
                  <Route path="/recruit-healthcare-professionals-usa" element={<RecruitHealthcareProfessionalsUSA />} />
                  <Route path="/allied-health-recruitment-usa" element={<AlliedHealthRecruitmentUSA />} />
                  <Route path="/locum-and-travel-healthcare-recruitment" element={<LocumAndTravelHealthcareRecruitment />} />
                  <Route path="/how-to-hire-healthcare-professionals-usa" element={<HowToHireHealthcareProfessionalsUSA />} />
                  <Route path="/compare-healthcare-recruitment-platforms" element={<CompareHealthcareRecruitmentPlatforms />} />
                  <Route path="/book-demo" element={<BookDemo />} />

                  {/* Protected dashboard routes */}
                  <Route path="/dashboard" element={
                    <ProtectedRoute>
                      <Dashboard />
                    </ProtectedRoute>
                  } />
                  <Route path="/candidates" element={
                    <ProtectedRoute>
                      <Candidates />
                    </ProtectedRoute>
                  } />
                  <Route path="/candidates/:id" element={
                    <ProtectedRoute>
                      <CandidateProfile />
                    </ProtectedRoute>
                  } />
                  <Route path="/jobs" element={
                    <ProtectedRoute>
                      <Jobs />
                    </ProtectedRoute>
                  } />
                  <Route path="/interviews" element={
                    <ProtectedRoute>
                      <Interviews />
                    </ProtectedRoute>
                  } />
                  <Route path="/pipeline" element={
                    <ProtectedRoute>
                      <Pipeline />
                    </ProtectedRoute>
                  } />
                  <Route path="/ai-match" element={
                    <ProtectedRoute>
                      <AIMatching />
                    </ProtectedRoute>
                  } />
                  <Route path="/ai-matching-results" element={
                    <ProtectedRoute>
                      <AIMatchingResults />
                    </ProtectedRoute>
                  } />
                  <Route path="/integrations" element={
                    <ProtectedRoute>
                      <Integrations />
                    </ProtectedRoute>
                  } />
                  <Route path="/settings" element={
                    <ProtectedRoute>
                      <Settings />
                    </ProtectedRoute>
                  } />

                  {/* Catch all route */}
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>
              <Toaster />
            </div>
          </BrowserRouter>
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
