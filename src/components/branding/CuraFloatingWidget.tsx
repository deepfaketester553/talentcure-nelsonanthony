import React, { useState } from 'react';
import { X, ArrowRight, Brain, MessageCircle, Send, User, Bot } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import CuraLogo from './CuraLogo';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'cura';
  timestamp: Date;
}

const CuraFloatingWidget = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hi! I'm Cura, TalentCure's AI assistant. I'm here to help with your healthcare recruitment questions. You can ask me about hiring processes, costs, compliance, or any healthcare staffing challenges!",
      sender: 'cura',
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');

  const handleExpandClick = () => {
    console.log('AI Floater clicked - expanding widget');
    setIsExpanded(true);
  };

  const handleCloseClick = () => {
    console.log('AI Widget close clicked');
    setIsExpanded(false);
  };

  const quickQuestions = [
    "What is TalentCure's pricing model?",
    "How long does it take to hire nurses?", 
    "What about HIPAA compliance?", 
    "How does AI improve hiring?"
  ];

  const responses: { [key: string]: string } = {
    // Cost-related questions - UPDATED PRICING
    "cost": "TalentCure does not charge traditional placement fees. Our platform is subscription-based, giving you unlimited access to verified candidates at a flat monthly or annual rate. This eliminates high percentage-based recruitment costs entirely, saving you thousands compared to agencies that charge 15-30% placement fees.",
    "pricing": "Our transparent subscription model provides unlimited access to our AI-powered platform and verified candidate database for a flat monthly or annual fee. No placement fees, no hidden costs, no surprises. This typically saves healthcare facilities 60-80% compared to traditional recruitment agencies.",
    "fees": "Unlike traditional agencies that charge 15-30% placement fees, TalentCure operates on a subscription model with no placement fees. You get unlimited access to our platform and candidates for a predictable monthly or annual cost, making budgeting much easier.",
    "subscription": "Yes, TalentCure is subscription-based! This means you pay a flat rate for unlimited access to our platform, candidates, and AI matching technology. No per-hire fees, no percentage-based costs - just predictable pricing that saves you money.",
    
    // Speed and efficiency
    "fast": "Our AI-powered platform can find and present qualified nurses in 1-3 weeks compared to the industry standard of 4-8 weeks. For urgent positions, we can often provide candidates within 3-5 business days.",
    "quick": "With our multi-source talent network and AI matching, we reduce hiring time by 50%. Most positions are filled within 2-3 weeks versus 6-8 weeks traditionally.",
    "time": "Time-to-hire varies by role: Nurses (1-2 weeks), Allied Health (2-3 weeks), Physicians (3-4 weeks), compared to traditional timelines of 4-12 weeks respectively.",
    
    // Compliance and security
    "hipaa": "Our platform is fully HIPAA compliant with enterprise-grade security, end-to-end encryption, and comprehensive audit trails. We understand the critical importance of data security in healthcare recruitment.",
    "compliance": "We maintain SOC 2 Type II compliance, HIPAA compliance, and follow all healthcare industry standards. Our security measures include encrypted data storage, secure candidate portals, and regular security audits.",
    "security": "Data security is paramount. We use bank-level encryption, secure cloud infrastructure, and maintain strict access controls. All candidate information is protected according to healthcare privacy standards.",
    
    // AI and technology
    "ai": "Our AI analyzes 50+ data points including certifications, experience, skills, location preferences, and cultural fit to match healthcare professionals with the right positions. This improves match quality by 95% and reduces turnover.",
    "technology": "We use machine learning algorithms trained specifically on healthcare data to identify the best candidates. Our system learns from successful placements to continuously improve matching accuracy.",
    "automation": "Our platform automates initial screening, credential verification, and interview scheduling. This saves HR teams 15-20 hours per position while ensuring no qualified candidates are missed.",
    
    // Specific roles
    "nurses": "We specialize in all nursing roles: RNs, LPNs, CNAs, Travel Nurses, and specialized units (ICU, ER, OR, L&D). Our database includes 100,000+ verified nursing professionals across all 50 states.",
    "doctors": "We recruit for all physician specialties: Primary Care, Specialists, Hospitalists, Locum Tenens. Our physician network includes 25,000+ doctors with verified credentials and board certifications.",
    "allied health": "We place Allied Health professionals including Physical Therapists, Occupational Therapists, Respiratory Therapists, Lab Technicians, Radiology Techs, and more.",
    
    // Candidate quality
    "quality": "All our candidates undergo AI-powered screening plus human verification. We check licenses, certifications, references, and background. Our placement success rate is 97% with 90% retention after 1 year.",
    "screening": "Our 3-tier screening process includes: AI skill assessment, automated license verification, and human interview. Only the top 15% of applicants make it to client presentation.",
    "verification": "We verify all licenses through primary sources, check certifications, conduct reference checks, and perform background screenings. Everything is documented and audit-ready.",
    
    // Facility types
    "hospitals": "We serve all hospital types: Academic Medical Centers, Community Hospitals, Critical Access Hospitals, and Specialty Hospitals. Each gets customized recruitment strategies.",
    "nursing homes": "For long-term care facilities, we understand the unique needs for compassionate, experienced staff. We specialize in finding candidates committed to senior care.",
    "clinics": "Outpatient clinics get priority access to candidates seeking work-life balance. We match based on specialty, schedule preferences, and location requirements.",
    
    // Geographic coverage
    "location": "We recruit nationwide across all 50 states. Our largest markets include California, Texas, Florida, New York, and Pennsylvania, but we serve rural and urban facilities equally.",
    "travel": "Our travel healthcare division places temporary staff for 13-week assignments. We handle housing, licensing, and credentialing across state lines.",
    "rural": "We understand rural healthcare challenges and work with facilities in underserved areas. Special programs help attract candidates to rural locations with incentive packages.",
    
    // Comparison with competitors
    "vs agencies": "Unlike traditional agencies that charge 15-30% placement fees, TalentCure uses a subscription model with no placement fees. Our AI technology gives you access to more candidates faster at a predictable cost.",
    "vs indeed": "While job boards like Indeed just post jobs, we actively source, screen, and present qualified candidates. Our AI ensures you only see relevant, pre-qualified applicants.",
    "vs linkedin": "LinkedIn is great for networking, but our platform is built specifically for healthcare recruitment with industry-specific matching, compliance tools, and verified credentials.",
    
    // Implementation and onboarding
    "onboarding": "Implementation takes 24-48 hours. We integrate with your ATS if needed, set up job templates, and train your team. Most clients are hiring within a week of setup.",
    "integration": "We integrate with major ATS systems (Workday, SuccessFactors, iCIMS), HRIS platforms, and can connect via API. Our team handles all technical setup.",
    "training": "We provide comprehensive training: video tutorials, live demos, dedicated support, and ongoing consultation. Your team will be confident using the platform from day one.",
    
    // ROI and results
    "roi": "Clients typically see 300-500% ROI within the first year through elimination of placement fees, faster hiring, and lower turnover. Average savings: $75,000-$150,000 annually.",
    "results": "Our track record: 50% faster hiring, 60-80% cost savings, 95% candidate match accuracy, 97% successful placements, and 90% one-year retention rate.",
    "success": "Success stories include a 500-bed hospital that hired 45 nurses in 3 months, and a rural clinic that filled all positions after 2 years of struggles with traditional methods.",
    
    // Default responses for unmatched queries
    "default": "That's a great question! Our subscription-based healthcare recruitment platform specializes in finding qualified medical professionals quickly and cost-effectively. Would you like to know more about our pricing model, timeline, or see how we can help your specific facility?",
    "demo": "I'd be happy to arrange a personalized demo! Our demos show live candidate matching, cost comparisons with traditional agencies, and ROI calculations specific to your facility type and needs. Would you like to schedule one?",
    "contact": "Our healthcare recruitment specialists are available to discuss your specific needs. We can provide custom solutions, pricing quotes, and implementation timelines. What's the best way to reach you?"
  };

  const getResponse = (userInput: string): string => {
    const normalizedInput = userInput.toLowerCase().trim();
    
    // Check for exact matches or key phrases
    for (const [key, response] of Object.entries(responses)) {
      if (key === 'default' || key === 'demo' || key === 'contact') continue;
      
      // Split key into words and check if all words appear in input
      const keyWords = key.split(' ');
      const matchesAllWords = keyWords.every(word => normalizedInput.includes(word));
      
      if (matchesAllWords || normalizedInput.includes(key)) {
        return response;
      }
    }
    
    // Check for specific question patterns
    if (normalizedInput.includes('demo') || normalizedInput.includes('schedule') || normalizedInput.includes('meeting')) {
      return responses.demo;
    }
    
    if (normalizedInput.includes('contact') || normalizedInput.includes('talk') || normalizedInput.includes('call')) {
      return responses.contact;
    }
    
    // Check for common question words and topics - UPDATED PRICING LOGIC
    if (normalizedInput.includes('how much') || normalizedInput.includes('cost') || normalizedInput.includes('price') || normalizedInput.includes('fee') || normalizedInput.includes('pricing')) {
      return responses.cost;
    }
    
    if (normalizedInput.includes('subscription') || normalizedInput.includes('monthly') || normalizedInput.includes('annual')) {
      return responses.subscription;
    }
    
    if (normalizedInput.includes('how long') || normalizedInput.includes('how fast') || normalizedInput.includes('timeline') || normalizedInput.includes('quick')) {
      return responses.fast;
    }
    
    if (normalizedInput.includes('nurse') || normalizedInput.includes('nursing')) {
      return responses.nurses;
    }
    
    if (normalizedInput.includes('doctor') || normalizedInput.includes('physician')) {
      return responses.doctors;
    }
    
    return responses.default;
  };

  const handleSendMessage = (text: string) => {
    if (!text.trim()) return;

    console.log('Sending message:', text);

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      text: text,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');

    // Add Cura response after a short delay
    setTimeout(() => {
      const curaResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: getResponse(text),
        sender: 'cura',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, curaResponse]);
    }, 1000);
  };

  const handleQuickQuestion = (question: string) => {
    console.log('Quick question clicked:', question);
    handleSendMessage(question);
  };

  if (!isExpanded) {
    return (
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={handleExpandClick}
          className="group bg-gradient-healthcare text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 animate-pulse"
          aria-label="Chat with Cura AI"
        >
          <MessageCircle size={24} />
          <div className="absolute -top-2 -right-2 bg-green-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center animate-bounce">
            AI
          </div>
        </button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-scale-in">
      <Card className="w-96 h-[500px] shadow-2xl border-2 border-primary/20 flex flex-col">
        <CardContent className="p-0 flex flex-col h-full">
          {/* Header */}
          <div className="bg-gradient-healthcare text-white p-4 rounded-t-lg flex-shrink-0">
            <div className="flex justify-between items-center mb-2">
              <div className="flex items-center gap-2">
                <CuraLogo size="sm" showText={false} variant="dark" />
                <span className="font-semibold">Chat with Cura</span>
              </div>
              <button
                onClick={handleCloseClick}
                className="text-white hover:bg-white/20 rounded-full p-1 transition-colors"
                aria-label="Close chat"
              >
                <X size={18} />
              </button>
            </div>
            <p className="text-sm text-blue-100">
              AI-powered healthcare recruitment assistant
            </p>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`flex items-start gap-2 max-w-[80%] ${message.sender === 'user' ? 'flex-row-reverse' : ''}`}>
                  <div className={`p-2 rounded-full ${message.sender === 'user' ? 'bg-blue-500' : 'bg-gray-100'}`}>
                    {message.sender === 'user' ? (
                      <User size={16} className="text-white" />
                    ) : (
                      <Bot size={16} className="text-blue-600" />
                    )}
                  </div>
                  <div
                    className={`p-3 rounded-lg ${
                      message.sender === 'user'
                        ? 'bg-blue-500 text-white'
                        : 'bg-gray-100 text-gray-800'
                    }`}
                  >
                    <p className="text-sm">{message.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Quick Questions */}
          {messages.length <= 1 && (
            <div className="px-4 pb-2">
              <p className="text-xs text-gray-500 mb-2">Quick questions:</p>
              <div className="flex flex-wrap gap-1">
                {quickQuestions.map((question, index) => (
                  <button
                    key={index}
                    onClick={() => handleQuickQuestion(question)}
                    className="text-xs px-2 py-1 bg-blue-50 text-blue-600 rounded-full hover:bg-blue-100 transition-colors"
                  >
                    {question}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input */}
          <div className="p-4 border-t flex-shrink-0">
            <div className="flex gap-2 mb-3">
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage(inputValue)}
                placeholder="Ask me about healthcare recruitment..."
                className="flex-1 text-sm"
              />
              <Button
                onClick={() => handleSendMessage(inputValue)}
                size="sm"
                className="bg-gradient-healthcare"
              >
                <Send size={16} />
              </Button>
            </div>
            
            {/* Action Buttons */}
            <div className="flex gap-2">
              <Link to="/book-demo" className="flex-1">
                <Button
                  size="sm"
                  variant="outline"
                  className="w-full text-xs"
                  onClick={handleCloseClick}
                >
                  Book Demo
                </Button>
              </Link>
              <Link to="/contact" className="flex-1">
                <Button
                  size="sm"
                  variant="outline"
                  className="w-full text-xs"
                  onClick={handleCloseClick}
                >
                  Contact Sales
                </Button>
              </Link>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default CuraFloatingWidget;
