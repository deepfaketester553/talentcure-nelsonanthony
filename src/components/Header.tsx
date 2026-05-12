
import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import TalentCureLogo from "@/components/branding/TalentCureLogo";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const solutions = [
    {
      title: "Healthcare Recruitment Platform",
      href: "/healthcare-recruitment-platform",
      description: "AI-powered platform for all healthcare hiring needs"
    },
    {
      title: "For Employers",
      href: "/for-employers",
      description: "Streamlined hiring for healthcare facilities"
    },
    {
      title: "Recruit Healthcare Professionals",
      href: "/recruit-healthcare-professionals-usa",
      description: "Find licensed medical professionals nationwide"
    },
    {
      title: "Allied Health Recruitment",
      href: "/allied-health-recruitment-usa",
      description: "Therapists, technologists, and support staff"
    },
    {
      title: "Locum & Travel Staff",
      href: "/locum-and-travel-healthcare-recruitment",
      description: "Temporary and travel healthcare professionals"
    }
  ];

  const resources = [
    {
      title: "How to Hire Healthcare Professionals",
      href: "/how-to-hire-healthcare-professionals-usa",
      description: "Step-by-step guide to healthcare recruitment"
    },
    {
      title: "Compare Recruitment Platforms",
      href: "/compare-healthcare-recruitment-platforms",
      description: "TalentCure vs agencies and job boards"
    }
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-healthcare-accent/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <TalentCureLogo size="md" variant="light" showText={true} />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8 relative z-10">
            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="text-healthcare-primary hover:text-healthcare-accent font-medium">
                    Solutions
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div className="grid w-[600px] gap-3 p-6 md:grid-cols-2 bg-white/95 backdrop-blur-sm">
                      {solutions.map((solution) => (
                        <NavigationMenuLink key={solution.href} asChild>
                          <Link
                            to={solution.href}
                            className="block select-none space-y-1 rounded-xl p-4 leading-none no-underline outline-none transition-all hover:bg-healthcare-accent/10 hover:text-healthcare-accent focus:bg-healthcare-accent/10 focus:text-healthcare-accent transform hover:-translate-y-0.5"
                          >
                            <div className="text-sm font-semibold leading-none">{solution.title}</div>
                            <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                              {solution.description}
                            </p>
                          </Link>
                        </NavigationMenuLink>
                      ))}
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="text-healthcare-primary hover:text-healthcare-accent font-medium">
                    Resources
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div className="grid w-[500px] gap-3 p-6 bg-white/95 backdrop-blur-sm">
                      {resources.map((resource) => (
                        <NavigationMenuLink key={resource.href} asChild>
                          <Link
                            to={resource.href}
                            className="block select-none space-y-1 rounded-xl p-4 leading-none no-underline outline-none transition-all hover:bg-healthcare-accent/10 hover:text-healthcare-accent focus:bg-healthcare-accent/10 focus:text-healthcare-accent transform hover:-translate-y-0.5"
                          >
                            <div className="text-sm font-semibold leading-none">{resource.title}</div>
                            <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                              {resource.description}
                            </p>
                          </Link>
                        </NavigationMenuLink>
                      ))}
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
            
            <Link to="/about" className="text-healthcare-primary hover:text-healthcare-accent transition-colors font-medium relative z-20">
              About
            </Link>
            <Link to="/pricing" className="text-healthcare-primary hover:text-healthcare-accent transition-colors font-medium relative z-20">
              Pricing
            </Link>
            <Link to="/contact" className="text-healthcare-primary hover:text-healthcare-accent transition-colors font-medium relative z-20">
              Contact
            </Link>
            <div className="flex items-center space-x-4 relative z-20">
              <Link to="/login">
                <Button variant="ghost" size="sm">
                  Sign In
                </Button>
              </Link>
              <Link to="/register">
                <Button variant="isometric" size="sm">
                  Get Started
                </Button>
              </Link>
            </div>
          </nav>

          {/* Mobile menu button */}
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <div className="flex flex-col space-y-4">
              <div className="space-y-2">
                <div className="text-sm font-semibold text-gray-900">Solutions</div>
                {solutions.map((solution) => (
                  <Link 
                    key={solution.href}
                    to={solution.href} 
                    className="block text-sm text-gray-700 hover:text-primary transition-colors pl-4"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {solution.title}
                  </Link>
                ))}
              </div>
              <div className="space-y-2">
                <div className="text-sm font-semibold text-gray-900">Resources</div>
                {resources.map((resource) => (
                  <Link 
                    key={resource.href}
                    to={resource.href} 
                    className="block text-sm text-gray-700 hover:text-primary transition-colors pl-4"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {resource.title}
                  </Link>
                ))}
              </div>
              <Link 
                to="/about" 
                className="text-gray-700 hover:text-primary transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                About
              </Link>
              <Link 
                to="/pricing" 
                className="text-gray-700 hover:text-primary transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Pricing
              </Link>
              <Link 
                to="/contact" 
                className="text-gray-700 hover:text-primary transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </Link>
              <div className="flex flex-col space-y-2 pt-4 border-t border-gray-200">
                <Link to="/login" onClick={() => setIsMenuOpen(false)}>
                  <Button variant="outline" size="sm" className="w-full">
                    Sign In
                  </Button>
                </Link>
                <Link to="/register" onClick={() => setIsMenuOpen(false)}>
                  <Button size="sm" className="w-full">
                    Get Started
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
