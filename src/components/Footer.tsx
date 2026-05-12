
import { Link } from "react-router-dom";
import { Mail, MapPin, Heart, Shield, Award } from "lucide-react";
import TalentCureLogo from "@/components/branding/TalentCureLogo";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-healthcare-primary to-healthcare-support text-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-healthcare-primary/80 to-healthcare-support/80"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 relative">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-6">
              <TalentCureLogo size="md" variant="white" showText={true} />
            </div>
            
            <p className="text-white/80 mb-8 max-w-md text-lg leading-relaxed">
              Revolutionizing healthcare recruitment with AI-powered solutions. 
              Connecting healthcare facilities with exceptional talent while ensuring 
              compliance with industry regulations.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center space-x-4 text-white/80 group hover:text-white transition-colors">
                <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center group-hover:bg-white/20 transition-colors">
                  <MapPin className="h-5 w-5" />
                </div>
                <span>8 The Green, Ste A, Dover, DE 19901</span>
              </div>
              
              <div className="flex items-center space-x-4 text-white/80 group hover:text-white transition-colors">
                <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center group-hover:bg-white/20 transition-colors">
                  <Mail className="h-5 w-5" />
                </div>
                <span>contact@talentcure.com</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold mb-6 text-xl">Company</h3>
            <ul className="space-y-4">
              <li>
                <Link to="/about" className="text-white/80 hover:text-white transition-colors text-lg hover:translate-x-1 transform duration-200 inline-block">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="text-white/80 hover:text-white transition-colors text-lg hover:translate-x-1 transform duration-200 inline-block">
                  Pricing
                </Link>
              </li>
              <li>
                <Link to="/blog" className="text-white/80 hover:text-white transition-colors text-lg hover:translate-x-1 transform duration-200 inline-block">
                  Blog
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-white/80 hover:text-white transition-colors text-lg hover:translate-x-1 transform duration-200 inline-block">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="text-white/80 hover:text-white transition-colors text-lg hover:translate-x-1 transform duration-200 inline-block">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="text-white/80 hover:text-white transition-colors text-lg hover:translate-x-1 transform duration-200 inline-block">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>

          {/* Platform */}
          <div>
            <h3 className="font-bold mb-6 text-xl">Platform</h3>
            <ul className="space-y-4">
              <li>
                <Link to="/dashboard" className="text-white/80 hover:text-white transition-colors text-lg hover:translate-x-1 transform duration-200 inline-block">
                  Dashboard
                </Link>
              </li>
              <li>
                <Link to="/book-demo" className="text-white/80 hover:text-white transition-colors text-lg hover:translate-x-1 transform duration-200 inline-block">
                  Get Started
                </Link>
              </li>
            </ul>
            
            {/* Trust badges */}
            <div className="mt-8 space-y-3">
              <div className="flex items-center gap-3 text-white/80">
                <Shield className="h-5 w-5" />
                <span className="text-sm">HIPAA Compliant</span>
              </div>
              <div className="flex items-center gap-3 text-white/80">
                <Award className="h-5 w-5" />
                <span className="text-sm">SOC 2 Certified</span>
              </div>
              <div className="flex items-center gap-3 text-white/80">
                <Heart className="h-5 w-5" />
                <span className="text-sm">Healthcare Focused</span>
              </div>
            </div>
          </div>
        </div>

        {/* Product Hunt Badge */}
        <div className="flex justify-center mt-12 mb-8">
          <a href="https://www.producthunt.com/products/talent-cure?embed=true&utm_source=badge-featured&utm_medium=badge&utm_source=badge-talent&#0045;cure" target="_blank" rel="noopener noreferrer" className="hover:scale-105 transition-transform duration-200">
            <img src="https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=993741&theme=light&t=1753807581506" alt="Talent&#0032;Cure - Hire&#0032;verified&#0032;healthcare&#0032;professionals&#0032;using&#0032;AI | Product Hunt" style={{width: '250px', height: '54px'}} width="250" height="54" />
          </a>
        </div>

        <div className="border-t border-white/20 mt-12 pt-8 text-center text-white/80">
          <p className="text-lg">&copy; 2025 Talent Cure. All rights reserved. Transforming healthcare recruitment with AI.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
