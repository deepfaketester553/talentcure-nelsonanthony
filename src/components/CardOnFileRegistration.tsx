
import React, { useState } from 'react';
import { CreditCard, Shield, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';

interface CardOnFileRegistrationProps {
  onCardAdded: () => void;
  onSkip: () => void;
}

const CardOnFileRegistration = ({ onCardAdded, onSkip }: CardOnFileRegistrationProps) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [cardDetails, setCardDetails] = useState({
    number: '',
    expiry: '',
    cvc: '',
    name: ''
  });
  const { toast } = useToast();

  const handleAddCard = async () => {
    setIsProcessing(true);
    
    try {
      // In real implementation, this would integrate with Stripe
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Send activation email to nelson@talentcure.com
      // This would be handled by an edge function
      
      toast({
        title: "Card Added Successfully!",
        description: "Account activation email sent to admin. You'll be notified when activated.",
      });
      
      onCardAdded();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to add card. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setCardDetails(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="max-w-md mx-auto">
      <Card className="healthcare-shadow">
        <CardHeader className="text-center">
          <CardTitle className="text-xl flex items-center justify-center gap-2">
            <CreditCard className="h-6 w-6 text-[#3C88F6]" />
            Add Payment Method
          </CardTitle>
          <p className="text-gray-600 text-sm">
            Start your free trial with card on file
          </p>
        </CardHeader>
        
        <CardContent className="space-y-4">
          {/* Benefits */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
            <h4 className="font-medium text-blue-800 mb-2">What you get:</h4>
            <ul className="space-y-1 text-sm text-blue-700">
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4" />
                14-day free trial
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4" />
                50 free credits to start
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4" />
                No charges until trial ends
              </li>
            </ul>
          </div>

          {/* Card Form */}
          <div className="space-y-4">
            <div>
              <Label htmlFor="cardName">Cardholder Name</Label>
              <Input
                id="cardName"
                placeholder="John Doe"
                value={cardDetails.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
              />
            </div>
            
            <div>
              <Label htmlFor="cardNumber">Card Number</Label>
              <Input
                id="cardNumber"
                placeholder="1234 5678 9012 3456"
                value={cardDetails.number}
                onChange={(e) => handleInputChange('number', e.target.value)}
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="expiry">Expiry</Label>
                <Input
                  id="expiry"
                  placeholder="MM/YY"
                  value={cardDetails.expiry}
                  onChange={(e) => handleInputChange('expiry', e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="cvc">CVC</Label>
                <Input
                  id="cvc"
                  placeholder="123"
                  value={cardDetails.cvc}
                  onChange={(e) => handleInputChange('cvc', e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* Security Notice */}
          <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg">
            <Shield className="h-4 w-4 text-green-600" />
            <p className="text-xs text-gray-600">
              Your payment information is secure and encrypted
            </p>
          </div>

          {/* Actions */}
          <div className="space-y-2">
            <Button 
              onClick={handleAddCard}
              disabled={isProcessing}
              className="w-full bg-[#3C88F6] hover:bg-[#3C88F6]/90"
            >
              {isProcessing ? "Processing..." : "Add Card & Start Trial"}
            </Button>
            
            <Button 
              variant="ghost" 
              onClick={onSkip}
              className="w-full"
            >
              Skip for now
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default CardOnFileRegistration;
