
import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  CreditCard, 
  Zap, 
  Star, 
  Crown,
  CheckCircle,
  TrendingUp
} from "lucide-react";

interface CreditPurchaseDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  suggestedAmount?: number;
  reason?: string;
}

export const CreditPurchaseDialog = ({ 
  open, 
  onOpenChange, 
  suggestedAmount = 50,
  reason = "to unlock candidate profiles"
}: CreditPurchaseDialogProps) => {
  const [selectedPlan, setSelectedPlan] = useState<string>('standard');

  const creditPlans = [
    {
      id: 'starter',
      name: 'Starter Pack',
      credits: 25,
      price: 24.99,
      icon: Zap,
      popular: false,
      description: 'Perfect for small teams',
      bonusCredits: 0
    },
    {
      id: 'standard',
      name: 'Standard Pack',
      credits: 50,
      price: 49.99,
      icon: Star,
      popular: true,
      description: 'Most popular choice',
      bonusCredits: 10
    },
    {
      id: 'premium',
      name: 'Premium Pack',
      credits: 100,
      price: 89.99,
      icon: Crown,
      popular: false,
      description: 'Best value for active recruiters',
      bonusCredits: 25
    }
  ];

  const handlePurchase = (planId: string) => {
    // In a real implementation, this would integrate with a payment system
    console.log('Purchasing plan:', planId);
    // For now, we'll just close the dialog
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <CreditCard className="h-5 w-5" />
            Purchase Credits
          </DialogTitle>
          <p className="text-sm text-gray-600">
            You need more credits {reason}. Choose a plan below:
          </p>
        </DialogHeader>
        
        <div className="space-y-4">
          {/* Suggested Amount Alert */}
          {suggestedAmount > 0 && (
            <Card className="bg-blue-50 border-blue-200">
              <CardContent className="p-3">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-blue-600" />
                  <span className="text-sm font-medium text-blue-800">
                    Recommended: You need at least {suggestedAmount} credits {reason}
                  </span>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Credit Plans */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {creditPlans.map((plan) => {
              const Icon = plan.icon;
              const totalCredits = plan.credits + plan.bonusCredits;
              const isSelected = selectedPlan === plan.id;
              
              return (
                <Card 
                  key={plan.id} 
                  className={`relative cursor-pointer transition-all duration-200 ${
                    isSelected 
                      ? 'ring-2 ring-blue-500 border-blue-300' 
                      : 'hover:border-blue-200'
                  } ${plan.popular ? 'border-blue-300' : ''}`}
                  onClick={() => setSelectedPlan(plan.id)}
                >
                  {plan.popular && (
                    <div className="absolute -top-2 left-1/2 transform -translate-x-1/2">
                      <Badge className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
                        Most Popular
                      </Badge>
                    </div>
                  )}
                  
                  <CardContent className="p-4 text-center">
                    <div className="flex justify-center mb-3">
                      <div className={`p-3 rounded-full ${
                        isSelected ? 'bg-blue-100' : 'bg-gray-100'
                      }`}>
                        <Icon className={`h-6 w-6 ${
                          isSelected ? 'text-blue-600' : 'text-gray-600'
                        }`} />
                      </div>
                    </div>
                    
                    <h3 className="font-semibold text-lg mb-1">{plan.name}</h3>
                    <p className="text-sm text-gray-600 mb-3">{plan.description}</p>
                    
                    <div className="space-y-2">
                      <div className="text-2xl font-bold text-gray-900">
                        ${plan.price}
                      </div>
                      
                      <div className="space-y-1">
                        <div className="flex items-center justify-center gap-2">
                          <span className="text-lg font-semibold text-blue-600">
                            {plan.credits}
                          </span>
                          <span className="text-sm text-gray-600">credits</span>
                        </div>
                        
                        {plan.bonusCredits > 0 && (
                          <div className="flex items-center justify-center gap-1 text-sm text-green-600">
                            <CheckCircle className="h-3 w-3" />
                            <span>+{plan.bonusCredits} bonus credits</span>
                          </div>
                        )}
                        
                        <div className="text-sm font-medium text-gray-700">
                          Total: {totalCredits} credits
                        </div>
                      </div>
                    </div>
                    
                    <Button
                      onClick={() => handlePurchase(plan.id)}
                      className={`w-full mt-4 ${
                        isSelected 
                          ? 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700' 
                          : 'bg-gray-600 hover:bg-gray-700'
                      }`}
                    >
                      {isSelected ? 'Purchase Now' : 'Select Plan'}
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Features List */}
          <Card className="bg-gray-50">
            <CardContent className="p-4">
              <h4 className="font-semibold mb-2">What you get with credits:</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-3 w-3 text-green-600" />
                  <span>Full candidate contact details</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-3 w-3 text-green-600" />
                  <span>Resume downloads</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-3 w-3 text-green-600" />
                  <span>Complete profile access</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-3 w-3 text-green-600" />
                  <span>Priority candidate matching</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Close Button */}
          <div className="flex justify-center">
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              Maybe Later
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
