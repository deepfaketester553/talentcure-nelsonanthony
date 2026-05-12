
import React, { useState } from 'react';
import { CreditCard, Plus, Edit, Trash2, Calendar, History, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useUserCredits } from '@/hooks/useAuth';
import { useToast } from '@/hooks/use-toast';

const BillingPreferencesPanel = () => {
  const { data: userCredits } = useUserCredits();
  const { toast } = useToast();
  const [isAddingCard, setIsAddingCard] = useState(false);

  // Mock data - in real implementation, this would come from Stripe/Supabase
  const currentPlan = "Free Trial";
  const trialDaysLeft = 12;
  const nextBillingDate = "2025-01-23";
  const savedCards = [
    { id: 1, last4: "4242", brand: "Visa", isDefault: true },
    { id: 2, last4: "5555", brand: "Mastercard", isDefault: false }
  ];

  const billingHistory = [
    { id: 1, date: "2025-01-10", description: "Profile unlock - John Doe", amount: 5, type: "credit_deduction" },
    { id: 2, date: "2025-01-09", description: "Profile unlock - Jane Smith", amount: 5, type: "credit_deduction" },
    { id: 3, date: "2025-01-01", description: "Welcome bonus credits", amount: 50, type: "credit_added" }
  ];

  const handleAddCard = () => {
    setIsAddingCard(true);
    // This would integrate with Stripe to add a payment method
    toast({
      title: "Add Payment Method",
      description: "Stripe integration would be implemented here",
    });
  };

  const handleRemoveCard = (cardId: number) => {
    toast({
      title: "Remove Card",
      description: "Card removal would be implemented here",
    });
  };

  return (
    <div className="p-6 space-y-6">
      <div className="mb-6">
        <h3 className="text-xl font-semibold text-[#1E293B] flex items-center gap-2">
          <CreditCard className="h-5 w-5 text-[#3C88F6]" />
          Billing Preferences
        </h3>
        <p className="text-[#64748B] mt-1">Manage your subscription and payment information</p>
      </div>

      {/* Current Plan & Trial Status */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Current Plan</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                  {currentPlan}
                </Badge>
                {trialDaysLeft > 0 && (
                  <Badge variant="outline" className="bg-orange-50 text-orange-700 border-orange-200">
                    {trialDaysLeft} days left
                  </Badge>
                )}
              </div>
              <p className="text-sm text-[#64748B] mt-1">
                Your free trial expires on {new Date(nextBillingDate).toLocaleDateString()}
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
            <CreditCard className="h-5 w-5 text-[#3C88F6]" />
            <div>
              <p className="font-medium text-[#1E293B]">Credit Balance</p>
              <p className="text-2xl font-bold text-[#3C88F6]">{userCredits?.credits || 0} Credits</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Payment Methods */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">Payment Methods</CardTitle>
            <Button 
              onClick={handleAddCard}
              size="sm"
              className="bg-[#3C88F6] hover:bg-[#3C88F6]/90"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Card
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          {savedCards.length === 0 ? (
            <div className="text-center py-8 text-[#64748B]">
              <CreditCard className="h-12 w-12 mx-auto mb-2 opacity-50" />
              <p>No payment methods added</p>
            </div>
          ) : (
            savedCards.map((card) => (
              <div key={card.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-3">
                  <CreditCard className="h-5 w-5 text-[#64748B]" />
                  <div>
                    <p className="font-medium">•••• •••• •••• {card.last4}</p>
                    <p className="text-sm text-[#64748B]">{card.brand}</p>
                  </div>
                  {card.isDefault && (
                    <Badge variant="secondary" className="ml-2">Default</Badge>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="sm">
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => handleRemoveCard(card.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))
          )}
        </CardContent>
      </Card>

      {/* Next Billing Date */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Billing Information
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-[#64748B]">Next billing date:</span>
              <span className="font-medium">{new Date(nextBillingDate).toLocaleDateString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#64748B]">Billing cycle:</span>
              <span className="font-medium">Monthly</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Billing History */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <History className="h-5 w-5" />
            Billing History
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {billingHistory.map((item) => (
              <div key={item.id} className="flex items-center justify-between py-2">
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${
                    item.type === 'credit_deduction' ? 'bg-red-500' : 'bg-green-500'
                  }`} />
                  <div>
                    <p className="font-medium text-sm">{item.description}</p>
                    <p className="text-xs text-[#64748B]">{new Date(item.date).toLocaleDateString()}</p>
                  </div>
                </div>
                <div className={`font-medium ${
                  item.type === 'credit_deduction' ? 'text-red-600' : 'text-green-600'
                }`}>
                  {item.type === 'credit_deduction' ? '-' : '+'}{item.amount} credits
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Trial Warning */}
      {trialDaysLeft <= 5 && (
        <Card className="border-orange-200 bg-orange-50">
          <CardContent className="p-4">
            <div className="flex items-start gap-3">
              <AlertCircle className="h-5 w-5 text-orange-600 mt-0.5" />
              <div>
                <h4 className="font-medium text-orange-800">Trial Ending Soon</h4>
                <p className="text-sm text-orange-700 mt-1">
                  Your free trial expires in {trialDaysLeft} days. Add a payment method to continue using TalentCure.
                </p>
                <Button 
                  size="sm" 
                  className="mt-3 bg-orange-600 hover:bg-orange-700"
                  onClick={handleAddCard}
                >
                  Add Payment Method
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default BillingPreferencesPanel;
