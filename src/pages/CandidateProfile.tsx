
import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { 
  Mail, 
  Phone, 
  MapPin, 
  GraduationCap, 
  Calendar, 
  Building, 
  Globe,
  ArrowLeft,
  User
} from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { Link } from 'react-router-dom';
import { Candidate } from '@/hooks/useCandidates';
import { CandidateStatus } from '@/types/candidateStatus';

const CandidateProfile = () => {
  const { id } = useParams();

  const { data: candidate, isLoading, error } = useQuery({
    queryKey: ['candidate', id],
    queryFn: async (): Promise<Candidate | null> => {
      if (!id) return null;
      
      const { data, error } = await supabase
        .from('candidates')
        .select('*')
        .eq('id', id)
        .single();

      if (error) throw error;
      
      // Ensure status is properly typed
      return {
        ...data,
        status: (data.status as CandidateStatus) || 'active'
      } as Candidate;
    },
    enabled: !!id,
  });

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-gray-200 rounded w-1/4"></div>
            <div className="h-64 bg-gray-200 rounded"></div>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  if (error || !candidate) {
    return (
      <DashboardLayout>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Card>
            <CardContent className="text-center py-12">
              <User className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Candidate Not Found</h3>
              <p className="text-gray-600 mb-4">The candidate you're looking for doesn't exist or has been removed.</p>
              <Link to="/candidates">
                <Button variant="outline">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Candidates
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </DashboardLayout>
    );
  }

  const getInitials = (firstName: string, lastName: string) => {
    return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
  };

  return (
    <DashboardLayout>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <Link to="/candidates">
            <Button variant="ghost" className="mb-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Candidates
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Profile Card */}
          <div className="lg:col-span-2">
            <Card className="card-isometric">
              <CardHeader className="pb-6">
                <div className="flex items-start gap-6">
                  <Avatar className="h-20 w-20 border-4 border-healthcare-accent/20 ring-4 ring-healthcare-accent/10">
                    <AvatarFallback className="bg-gradient-to-br from-healthcare-accent/20 to-healthcare-support/20 text-healthcare-primary text-xl font-bold">
                      {getInitials(candidate.first_name, candidate.last_name)}
                    </AvatarFallback>
                  </Avatar>
                  
                  <div className="flex-1">
                    <CardTitle className="text-3xl text-healthcare-primary mb-2">
                      {candidate.first_name} {candidate.last_name}
                    </CardTitle>
                    <div className="flex items-center gap-2 mb-3">
                      <GraduationCap className="h-5 w-5 text-healthcare-secondary" />
                      <span className="text-lg text-muted-foreground font-medium">
                        {candidate.current_job_title || candidate.specialization}
                      </span>
                    </div>
                    
                    {candidate.current_employer && (
                      <div className="flex items-center gap-2 mb-3">
                        <Building className="h-4 w-4 text-healthcare-accent" />
                        <span className="text-muted-foreground">{candidate.current_employer}</span>
                      </div>
                    )}
                    
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-healthcare-accent" />
                      <span className="text-muted-foreground">
                        {candidate.experience_years} years experience
                      </span>
                    </div>
                  </div>
                  
                  <Badge className="tag-healthcare" variant="secondary">
                    {candidate.status || 'Active'}
                  </Badge>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-6">
                {/* Contact Information */}
                <div>
                  <h3 className="text-lg font-semibold mb-3 text-healthcare-primary">Contact Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center gap-3">
                      <Mail className="h-4 w-4 text-healthcare-accent" />
                      <a 
                        href={`mailto:${candidate.email}`}
                        className="text-healthcare-accent hover:underline"
                      >
                        {candidate.email}
                      </a>
                    </div>
                    
                    {candidate.phone && (
                      <div className="flex items-center gap-3">
                        <Phone className="h-4 w-4 text-healthcare-accent" />
                        <a 
                          href={`tel:${candidate.phone}`}
                          className="text-healthcare-accent hover:underline"
                        >
                          {candidate.phone}
                        </a>
                      </div>
                    )}
                    
                    {candidate.location && (
                      <div className="flex items-center gap-3">
                        <MapPin className="h-4 w-4 text-healthcare-accent" />
                        <span className="text-muted-foreground">{candidate.location}</span>
                      </div>
                    )}
                    
                    {candidate.linkedin_profile && (
                      <div className="flex items-center gap-3">
                        <Globe className="h-4 w-4 text-healthcare-accent" />
                        <a 
                          href={`https://${candidate.linkedin_profile}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-healthcare-accent hover:underline"
                        >
                          LinkedIn Profile
                        </a>
                      </div>
                    )}
                  </div>
                </div>

                {/* Skills */}
                {candidate.skill_set && candidate.skill_set.length > 0 && (
                  <div>
                    <h3 className="text-lg font-semibold mb-3 text-healthcare-primary">Skills & Expertise</h3>
                    <div className="flex flex-wrap gap-2">
                      {candidate.skill_set.map((skill, index) => (
                        <Badge 
                          key={index} 
                          variant="outline" 
                          className="bg-healthcare-accent/5 border-healthcare-accent/20 text-healthcare-primary hover:bg-healthcare-accent/10"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                {/* Additional Information */}
                {candidate.additional_info && (
                  <div>
                    <h3 className="text-lg font-semibold mb-3 text-healthcare-primary">Additional Information</h3>
                    <p className="text-muted-foreground leading-relaxed">{candidate.additional_info}</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Professional Details */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Professional Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {candidate.highest_qualification && (
                  <div>
                    <div className="text-sm font-medium text-muted-foreground mb-1">Education</div>
                    <div className="text-sm">{candidate.highest_qualification}</div>
                  </div>
                )}
                
                {candidate.specialization && (
                  <div>
                    <div className="text-sm font-medium text-muted-foreground mb-1">Specialization</div>
                    <div className="text-sm">{candidate.specialization}</div>
                  </div>
                )}
                
                {candidate.current_salary && (
                  <div>
                    <div className="text-sm font-medium text-muted-foreground mb-1">Current Salary</div>
                    <div className="text-sm">${candidate.current_salary?.toLocaleString()}</div>
                  </div>
                )}
                
                {candidate.expected_salary && (
                  <div>
                    <div className="text-sm font-medium text-muted-foreground mb-1">Expected Salary</div>
                    <div className="text-sm">${candidate.expected_salary?.toLocaleString()}</div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Certifications */}
            {candidate.certifications && candidate.certifications.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Certifications</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {candidate.certifications.map((cert, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-healthcare-accent rounded-full"></div>
                        <span className="text-sm">{cert}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Application Status */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Application Status</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div>
                    <div className="text-sm font-medium text-muted-foreground mb-1">Status</div>
                    <Badge variant="secondary" className="capitalize">
                      {candidate.status || 'Active'}
                    </Badge>
                  </div>
                  
                  {candidate.applied_date && (
                    <div>
                      <div className="text-sm font-medium text-muted-foreground mb-1">Applied Date</div>
                      <div className="text-sm">
                        {new Date(candidate.applied_date).toLocaleDateString()}
                      </div>
                    </div>
                  )}
                  
                  {candidate.source && (
                    <div>
                      <div className="text-sm font-medium text-muted-foreground mb-1">Source</div>
                      <div className="text-sm">{candidate.source}</div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default CandidateProfile;
