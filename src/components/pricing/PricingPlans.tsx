
import { Link } from "react-router-dom";
import { Check, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useState } from "react";
import CurrencyConverter from "./CurrencyConverter";

const PricingPlans = () => {
  const [currentCurrency, setCurrentCurrency] = useState("USD");
  const [exchangeRate, setExchangeRate] = useState(1);
  const [currencySymbol, setCurrencySymbol] = useState("$");

  const handleCurrencyChange = (currency: string, rate: number, symbol: string) => {
    setCurrentCurrency(currency);
    setExchangeRate(rate);
    setCurrencySymbol(symbol);
  };

  const formatPrice = (usdPrice: number) => {
    const convertedPrice = usdPrice * exchangeRate;
    
    if (currentCurrency === "JPY" || currentCurrency === "CNY" || currentCurrency === "INR") {
      return `${currencySymbol}${Math.round(convertedPrice).toLocaleString()}`;
    }
    
    return `${currencySymbol}${convertedPrice.toFixed(0)}`;
  };

  const basePrices = [199, 299, 499];
  
  const pricingPlans = [
    {
      name: "Starter",
      price: formatPrice(basePrices[0]),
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
      price: formatPrice(basePrices[1]),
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
      price: formatPrice(basePrices[2]),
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

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Choose Your Plan</h2>
            <p className="text-xl text-gray-600 mb-4">
              TalentCure is a flat monthly subscription — no commissions, no per-hire fees, and no surprises.
            </p>
            <p className="text-lg text-primary font-semibold">
              Unlimited hiring with just one monthly rate.
            </p>
          </div>
          
          {/* Currency Converter */}
          <CurrencyConverter onCurrencyChange={handleCurrencyChange} />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingPlans.map((plan, index) => (
              <Card key={index} className={`hover-lift healthcare-shadow relative ${plan.popular ? 'ring-2 ring-primary' : ''}`}>
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="bg-gradient-healthcare text-white px-4 py-2 rounded-full text-sm font-semibold flex items-center">
                      <Star className="h-4 w-4 mr-1" />
                      Most Popular
                    </div>
                  </div>
                )}
                <CardHeader className="text-center pb-8">
                  <CardTitle className="text-2xl font-bold mb-4">{plan.name}</CardTitle>
                  <div className="mb-4">
                    <span className="text-4xl font-bold text-primary">{plan.price}</span>
                    <span className="text-lg text-gray-600 ml-2">/month</span>
                    {currentCurrency !== "USD" && (
                      <div className="text-sm text-muted-foreground mt-1">
                        Converted from USD
                      </div>
                    )}
                  </div>
                  <p className="text-gray-600">{plan.description}</p>
                </CardHeader>
                
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    {plan.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-start space-x-3">
                        <Check className="h-5 w-5 text-green-500 flex-shrink-0 mt-1" />
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="pt-6 space-y-3">
                    <Link to="/book-demo" className="block">
                      <Button 
                        size="lg" 
                        className={`w-full text-lg py-4 ${plan.popular ? 'bg-gradient-healthcare hover:opacity-90' : ''}`}
                      >
                        Schedule Your Demo
                      </Button>
                    </Link>
                    <Link to="/book-demo" className="block">
                      <Button variant="outline" size="lg" className="w-full text-lg py-4">
                        Start Your Subscription
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingPlans;
