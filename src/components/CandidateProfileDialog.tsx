
import React from 'react';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Briefcase, 
  GraduationCap, 
  Award, 
  Calendar,
  DollarSign,
  Globe,
  Facebook,
  Twitter,
  Linkedin,
  FileText,
  X
} from 'lucide-react';
import { Candidate } from '@/hooks/useCandidates';

interface CandidateProfileDialogProps {
  candidate: Candidate | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const CandidateProfileDialog = ({ candidate, open, onOpenChange }: CandidateProfileDialogProps) => {
  if (!candidate) return null;

  const getInitials = (firstName: string, lastName: string) => {
    return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
  };

  const handleClose = () => {
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden p-0">
        <div className="w-full h-full flex flex-col">
          {/* Sticky Header with Close Button */}
          <div className="sticky top-0 z-50 bg-white p-6 border-b flex justify-between items-center">
            <div className="flex items-center gap-3">
              <Avatar className="h-12 w-12">
                <AvatarFallback className="bg-blue-100 text-blue-800 text-lg">
                  {getInitials(candidate.first_name, candidate.last_name)}
                </AvatarFallback>
              </Avatar>
              <div>
                <h2 className="text-2xl font-bold">{candidate.first_name} {candidate.last_name}</h2>
                <p className="text-gray-600">{candidate.specialization || 'Healthcare Professional'}</p>
              </div>
            </div>
            <Button variant="ghost" size="icon" onClick={handleClose}>
              <X className="h-5 w-5" />
            </Button>
          </div>

          {/* Scrollable Content Area */}
          <div className="flex-1 overflow-y-auto p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Contact Information */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User className="h-5 w-5" />
                    Contact Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-gray-500" />
                    <span>{candidate.email}</span>
                  </div>
                  {candidate.phone && (
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4 text-gray-500" />
                      <span>{candidate.phone}</span>
                    </div>
                  )}
                  {candidate.mobile && (
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4 text-gray-500" />
                      <span>{candidate.mobile} (Mobile)</span>
                    </div>
                  )}
                  {candidate.secondary_email && (
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-gray-500" />
                      <span>{candidate.secondary_email} (Secondary)</span>
                    </div>
                  )}
                  {candidate.location && (
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-gray-500" />
                      <span>{candidate.location}</span>
                    </div>
                  )}
                  {(candidate.street || candidate.city || candidate.province) && (
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-gray-500" />
                      <span>
                        {[candidate.street, candidate.city, candidate.province, candidate.postal_code, candidate.country]
                          .filter(Boolean)
                          .join(', ')}
                      </span>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Professional Information */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Briefcase className="h-5 w-5" />
                    Professional Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {candidate.current_job_title && (
                    <div>
                      <label className="text-sm font-medium text-gray-500">Current Position</label>
                      <p>{candidate.current_job_title}</p>
                    </div>
                  )}
                  {candidate.current_employer && (
                    <div>
                      <label className="text-sm font-medium text-gray-500">Current Employer</label>
                      <p>{candidate.current_employer}</p>
                    </div>
                  )}
                  {candidate.experience_years && (
                    <div>
                      <label className="text-sm font-medium text-gray-500">Years of Experience</label>
                      <p>{candidate.experience_years} years</p>
                    </div>
                  )}
                  {candidate.specialization && (
                    <div>
                      <label className="text-sm font-medium text-gray-500">Specialization</label>
                      <p>{candidate.specialization}</p>
                    </div>
                  )}
                  {candidate.status && (
                    <div>
                      <label className="text-sm font-medium text-gray-500">Status</label>
                      <Badge variant="outline">{candidate.status}</Badge>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Skills & Qualifications */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Award className="h-5 w-5" />
                    Skills & Qualifications
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {candidate.highest_qualification && (
                    <div>
                      <label className="text-sm font-medium text-gray-500">Highest Qualification</label>
                      <p>{candidate.highest_qualification}</p>
                    </div>
                  )}
                  {candidate.skill_set && candidate.skill_set.length > 0 && (
                    <div>
                      <label className="text-sm font-medium text-gray-500">Skills</label>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {candidate.skill_set.map((skill, index) => (
                          <Badge key={index} variant="secondary">{skill}</Badge>
                        ))}
                      </div>
                    </div>
                  )}
                  {candidate.certifications && candidate.certifications.length > 0 && (
                    <div>
                      <label className="text-sm font-medium text-gray-500">Certifications</label>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {candidate.certifications.map((cert, index) => (
                          <Badge key={index} variant="outline">{cert}</Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Salary & Financial */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <DollarSign className="h-5 w-5" />
                    Compensation
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {candidate.current_salary && (
                    <div>
                      <label className="text-sm font-medium text-gray-500">Current Salary</label>
                      <p>${candidate.current_salary.toLocaleString()}</p>
                    </div>
                  )}
                  {candidate.expected_salary && (
                    <div>
                      <label className="text-sm font-medium text-gray-500">Expected Salary</label>
                      <p>${candidate.expected_salary.toLocaleString()}</p>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Social Media & Online Presence */}
              {(candidate.linkedin_profile || candidate.facebook_profile || candidate.twitter_handle || candidate.website) && (
                <Card className="md:col-span-2">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Globe className="h-5 w-5" />
                      Online Presence
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {candidate.linkedin_profile && (
                      <div className="flex items-center gap-2">
                        <Linkedin className="h-4 w-4 text-blue-600" />
                        <a href={candidate.linkedin_profile} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                          LinkedIn Profile
                        </a>
                      </div>
                    )}
                    {candidate.facebook_profile && (
                      <div className="flex items-center gap-2">
                        <Facebook className="h-4 w-4 text-blue-600" />
                        <a href={candidate.facebook_profile} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                          Facebook Profile
                        </a>
                      </div>
                    )}
                    {candidate.twitter_handle && (
                      <div className="flex items-center gap-2">
                        <Twitter className="h-4 w-4 text-blue-400" />
                        <a href={`https://twitter.com/${candidate.twitter_handle}`} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                          @{candidate.twitter_handle}
                        </a>
                      </div>
                    )}
                    {candidate.website && (
                      <div className="flex items-center gap-2">
                        <Globe className="h-4 w-4 text-gray-600" />
                        <a href={candidate.website} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                          Personal Website
                        </a>
                      </div>
                    )}
                  </CardContent>
                </Card>
              )}

              {/* Additional Information */}
              {(candidate.additional_info || candidate.experience || candidate.applied_date) && (
                <Card className="md:col-span-2">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <FileText className="h-5 w-5" />
                      Additional Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {candidate.applied_date && (
                      <div>
                        <label className="text-sm font-medium text-gray-500">Applied Date</label>
                        <p className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-gray-500" />
                          {new Date(candidate.applied_date).toLocaleDateString()}
                        </p>
                      </div>
                    )}
                    {candidate.experience && (
                      <div>
                        <label className="text-sm font-medium text-gray-500">Experience Summary</label>
                        <p className="whitespace-pre-wrap">{candidate.experience}</p>
                      </div>
                    )}
                    {candidate.additional_info && (
                      <div>
                        <label className="text-sm font-medium text-gray-500">Additional Notes</label>
                        <p className="whitespace-pre-wrap">{candidate.additional_info}</p>
                      </div>
                    )}
                    {candidate.source && (
                      <div>
                        <label className="text-sm font-medium text-gray-500">Source</label>
                        <p>{candidate.source}</p>
                      </div>
                    )}
                    {candidate.owner && (
                      <div>
                        <label className="text-sm font-medium text-gray-500">Owner</label>
                        <p>{candidate.owner}</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              )}

              {/* Documents & Attachments */}
              {(candidate.resume_url || candidate.cover_letter_url || (candidate.other_attachments && candidate.other_attachments.length > 0)) && (
                <Card className="md:col-span-2">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <FileText className="h-5 w-5" />
                      Documents & Attachments
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    {candidate.resume_url && (
                      <div>
                        <a href={candidate.resume_url} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline flex items-center gap-2">
                          <FileText className="h-4 w-4" />
                          Resume
                        </a>
                      </div>
                    )}
                    {candidate.cover_letter_url && (
                      <div>
                        <a href={candidate.cover_letter_url} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline flex items-center gap-2">
                          <FileText className="h-4 w-4" />
                          Cover Letter
                        </a>
                      </div>
                    )}
                    {candidate.other_attachments && candidate.other_attachments.length > 0 && (
                      <div>
                        <label className="text-sm font-medium text-gray-500">Other Attachments</label>
                        {candidate.other_attachments.map((attachment, index) => (
                          <div key={index}>
                            <a href={attachment} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline flex items-center gap-2">
                              <FileText className="h-4 w-4" />
                              Attachment {index + 1}
                            </a>
                          </div>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CandidateProfileDialog;
