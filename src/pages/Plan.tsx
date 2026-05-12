
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Heart, Loader2, Check } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';

const pricingTiers = [
  {
    name: "Starter",
    price: "$199",
    description: "Perfect for small healthcare facilities getting started",
    features: [
      "Access to verified candidate database",
      "Basic AI-powered matching",
      "Up to 5 active job postings",
      "Email support",
      "Basic compliance tracking",
      "Standard candidate search",
      "No per-hire fees",
      "No commissions"
    ],
    popular: false
  },
  {
    name: "Professional",
    price: "$299",
    description: "Ideal for growing healthcare organizations",
    features: [
      "Everything in Starter",
      "Advanced AI matching algorithms",
      "Up to 15 active job postings",
      "Priority email & chat support",
      "Advanced compliance management",
      "Interview scheduling tools",
      "Candidate communication suite",
      "Basic analytics & reporting",
      "No per-hire fees",
      "No commissions"
    ],
    popular: true
  },
  {
    name: "Enterprise",
    price: "$499",
    description: "Comprehensive solution for large healthcare systems",
    features: [
      "Everything in Professional",
      "Unlimited job postings",
      "Dedicated account manager",
      "Phone & priority support",
      "Advanced analytics & insights",
      "Custom integration options",
      "Bulk candidate outreach",
      "Team collaboration tools",
      "Custom compliance workflows",
      "No per-hire fees",
      "No commissions"
    ],
    popular: false
  }
];

const Plan = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    companyName: '',
    password: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Split full name
      const nameParts = formData.fullName.trim().split(' ');
      const firstName = nameParts[0] || '';
      const lastName = nameParts.slice(1).join(' ') || '';

      // Sign up with company metadata - this will trigger the database function
      const { data, error } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
        options: {
          data: {
            first_name: firstName,
            last_name: lastName,
            company_name: formData.companyName,
            user_type: 'company'
          }
          // Removed emailRedirectTo to prevent auto-login
        }
      });

      if (error) {
        toast({
          title: 'Signup Error',
          description: error.message,
          variant: 'destructive',
        });
        return;
      }

      if (data.user) {
        // Immediately sign out to prevent auto-login
        await supabase.auth.signOut();
        
        setSubmitted(true);
        
        toast({
          title: 'Application Submitted!',
          description: 'Your request has been received. You\'ll get access once our team approves your account.',
        });
      }
    } catch (error) {
      console.error('Signup error:', error);
      toast({
        title: 'Error',
        description: 'Something went wrong. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-teal-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <div className="p-3 bg-green-100 rounded-xl">
                <Check className="h-8 w-8 text-green-600" />
              </div>
            </div>
            <CardTitle className="text-2xl font-bold text-gray-900">
              Application Submitted!
            </CardTitle>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <p className="text-gray-600 mb-4">
              Thanks for signing up! Your request has been received.
            </p>
            <p className="text-gray-600 mb-6">
              You'll get access once our team approves your account. We'll send you an email notification when your account is ready.
            </p>
            <div className="bg-blue-50 p-4 rounded-lg">
              <h3 className="font-semibold text-gray-900 mb-2">Need immediate access?</h3>
              <p className="text-sm text-gray-600">
                Email: nelson@talentcure.com
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-teal-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <div className="p-3 bg-gradient-healthcare rounded-xl">
              <Heart className="h-8 w-8 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold gradient-text mb-4">
            Choose Your TalentCure Plan
          </h1>
          <p className="text-xl text-gray-600 mb-4">
            HIPAA-compliant healthcare recruitment platform
          </p>
          <p className="text-lg text-primary font-semibold">
            Flat monthly subscription — no commissions, no per-hire fees
          </p>
        </div>

        {/* Pricing Tiers */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {pricingTiers.map((tier, index) => (
            <Card key={index} className={`hover-lift healthcare-shadow relative ${tier.popular ? 'ring-2 ring-primary' : ''}`}>
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-healthcare text-white px-4 py-2 rounded-full text-sm font-semibold">
                    Most Popular
                  </div>
                </div>
              )}
              <CardHeader className="text-center pb-8">
                <CardTitle className="text-2xl font-bold mb-4">{tier.name}</CardTitle>
                <div className="mb-4">
                  <span className="text-4xl font-bold text-primary">{tier.price}</span>
                  <span className="text-lg text-gray-600 ml-2">/month</span>
                </div>
                <p className="text-gray-600">{tier.description}</p>
              </CardHeader>
              
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  {tier.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-start space-x-3">
                      <Check className="h-5 w-5 text-green-500 flex-shrink-0 mt-1" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Signup Form */}
        <div className="max-w-md mx-auto">
          <Card className="healthcare-shadow">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl font-bold gradient-text">
                Start Your Free Trial
              </CardTitle>
              <p className="text-gray-600 mt-2">
                Get approved access to TalentCure platform
              </p>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="fullName">Full Name</Label>
                  <Input
                    id="fullName"
                    name="fullName"
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={handleInputChange}
                    placeholder="John Doe"
                    disabled={loading}
                  />
                </div>
                
                <div>
                  <Label htmlFor="email">Work Email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="john@company.com"
                    disabled={loading}
                  />
                </div>
                
                <div>
                  <Label htmlFor="companyName">Company Name</Label>
                  <Input
                    id="companyName"
                    name="companyName"
                    type="text"
                    required
                    value={formData.companyName}
                    onChange={handleInputChange}
                    placeholder="Healthcare Corp"
                    disabled={loading}
                  />
                </div>
                
                <div>
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    name="password"
                    type="password"
                    required
                    value={formData.password}
                    onChange={handleInputChange}
                    placeholder="Choose a strong password"
                    minLength={8}
                    disabled={loading}
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-gradient-healthcare hover:opacity-90"
                  disabled={loading}
                >
                  {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Submit Application
                </Button>
              </form>
              
              <div className="mt-6 text-center">
                <p className="text-sm text-gray-600">
                  By submitting, you agree to our{' '}
                  <a href="/terms" className="text-blue-600 hover:underline">
                    Terms of Service
                  </a>{' '}
                  and{' '}
                  <a href="/privacy" className="text-blue-600 hover:underline">
                    Privacy Policy
                  </a>
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Plan;
