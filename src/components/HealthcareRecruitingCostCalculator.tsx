
import { useState } from "react";
import { Calculator, DollarSign, TrendingDown } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const HealthcareRecruitingCostCalculator = () => {
  const [positions, setPositions] = useState(5);
  const [averageSalary, setAverageSalary] = useState(75000);
  const [currentMethod, setCurrentMethod] = useState("agency");
  
  const calculateCosts = () => {
    const agencyFee = averageSalary * 0.25; // 25% average
    const internalCost = 15000; // Internal recruiting cost
    const jobBoardCost = 2000; // Job board costs
    const talentcureMonthlyFee = 299; // Monthly subscription fee
    
    let currentCost = 0;
    switch(currentMethod) {
      case "agency":
        currentCost = agencyFee;
        break;
      case "internal":
        currentCost = internalCost;
        break;
      case "jobboard":
        currentCost = jobBoardCost;
        break;
    }
    
    const totalCurrentCost = currentCost * positions;
    const totalTalentcureCost = talentcureMonthlyFee; // Flat monthly fee regardless of hires
    const savings = totalCurrentCost - totalTalentcureCost;
    const savingsPercentage = ((savings / totalCurrentCost) * 100).toFixed(0);
    
    return {
      currentCost: totalCurrentCost,
      talentcureCost: totalTalentcureCost,
      savings,
      savingsPercentage
    };
  };

  const results = calculateCosts();

  return (
    <Card className="w-full max-w-2xl mx-auto healthcare-shadow">
      <CardHeader className="text-center">
        <CardTitle className="flex items-center justify-center gap-2 text-2xl">
          <Calculator className="h-6 w-6" />
          Healthcare Recruiting Cost Calculator
        </CardTitle>
        <p className="text-gray-600">Calculate your potential savings with our flat monthly subscription</p>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="positions">Number of Positions to Fill</Label>
            <Input
              id="positions"
              type="number"
              value={positions}
              onChange={(e) => setPositions(Number(e.target.value))}
              min="1"
              max="100"
            />
          </div>
          
          <div>
            <Label htmlFor="salary">Average Annual Salary</Label>
            <Input
              id="salary"
              type="number"
              value={averageSalary}
              onChange={(e) => setAverageSalary(Number(e.target.value))}
              min="30000"
              max="300000"
            />
          </div>
        </div>

        <div>
          <Label htmlFor="method">Current Recruiting Method</Label>
          <Select value={currentMethod} onValueChange={setCurrentMethod}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="agency">Traditional Agency (25% fee)</SelectItem>
              <SelectItem value="internal">Internal Recruiting ($15k/hire)</SelectItem>
              <SelectItem value="jobboard">Job Boards ($2k/hire)</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="bg-gray-50 p-6 rounded-lg space-y-4">
          <h3 className="text-lg font-semibold mb-4">Cost Comparison Results</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
            <div className="bg-red-50 p-4 rounded-lg">
              <div className="text-red-600 font-semibold">Current Method</div>
              <div className="text-2xl font-bold text-red-700">
                ${results.currentCost.toLocaleString()}
              </div>
            </div>
            
            <div className="bg-green-50 p-4 rounded-lg">
              <div className="text-green-600 font-semibold">TalentCure Monthly</div>
              <div className="text-2xl font-bold text-green-700">
                ${results.talentcureCost.toLocaleString()}
              </div>
            </div>
            
            <div className="bg-blue-50 p-4 rounded-lg">
              <div className="text-blue-600 font-semibold flex items-center justify-center gap-1">
                <TrendingDown className="h-4 w-4" />
                Savings
              </div>
              <div className="text-2xl font-bold text-blue-700">
                ${results.savings.toLocaleString()}
              </div>
              <div className="text-sm text-blue-600">
                ({results.savingsPercentage}% less)
              </div>
            </div>
          </div>
          
          <div className="text-center pt-4">
            <p className="text-gray-600 mb-2">
              <strong>No commissions. No per-hire fees.</strong>
            </p>
            <p className="text-gray-600 mb-4">
              Save <strong>${results.savings.toLocaleString()}</strong> with our flat monthly subscription
            </p>
            <Button className="bg-gradient-healthcare hover:opacity-90">
              Schedule Your Demo
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default HealthcareRecruitingCostCalculator;
