import React, { useState, useEffect } from "react";
import { Globe } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";

interface CurrencyConverterProps {
  onCurrencyChange: (currency: string, rate: number, symbol: string) => void;
}

interface ExchangeRateResponse {
  conversion_rates?: Record<string, number>;
  rates?: Record<string, number>;
}

// Fallback rates (approximate) in case API fails
const fallbackRates: Record<string, number> = {
  USD: 1,
  EUR: 0.85,
  GBP: 0.73,
  CAD: 1.35,
  AUD: 1.50,
  JPY: 110,
  CNY: 7.15,
  INR: 82.50,
  BRL: 5.20,
  MXN: 18.50,
  ZAR: 18.80,
  SGD: 1.35,
  CHF: 0.92,
  SEK: 10.50,
  NOK: 10.80,
};

const currencyData = {
  USD: { symbol: "$", name: "US Dollar" },
  EUR: { symbol: "€", name: "Euro" },
  GBP: { symbol: "£", name: "British Pound" },
  CAD: { symbol: "C$", name: "Canadian Dollar" },
  AUD: { symbol: "A$", name: "Australian Dollar" },
  JPY: { symbol: "¥", name: "Japanese Yen" },
  CNY: { symbol: "¥", name: "Chinese Yuan" },
  INR: { symbol: "₹", name: "Indian Rupee" },
  BRL: { symbol: "R$", name: "Brazilian Real" },
  MXN: { symbol: "$", name: "Mexican Peso" },
  ZAR: { symbol: "R", name: "South African Rand" },
  SGD: { symbol: "S$", name: "Singapore Dollar" },
  CHF: { symbol: "CHF", name: "Swiss Franc" },
  SEK: { symbol: "kr", name: "Swedish Krona" },
  NOK: { symbol: "kr", name: "Norwegian Krone" },
};

const CurrencyConverter: React.FC<CurrencyConverterProps> = ({ onCurrencyChange }) => {
  const [selectedCurrency, setSelectedCurrency] = useState("USD");
  const [exchangeRates, setExchangeRates] = useState<Record<string, number>>(fallbackRates);
  const [loading, setLoading] = useState(false);
  const [isLiveRate, setIsLiveRate] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  useEffect(() => {
    const fetchExchangeRates = async () => {
      // Always set the currency immediately with fallback rates
      const rate = exchangeRates[selectedCurrency] || fallbackRates[selectedCurrency] || 1;
      const symbol = currencyData[selectedCurrency as keyof typeof currencyData]?.symbol || selectedCurrency;
      onCurrencyChange(selectedCurrency, rate, symbol);

      if (selectedCurrency === "USD") {
        setIsLiveRate(true);
        setLastUpdated(new Date());
        return;
      }

      setLoading(true);

      // Try multiple APIs for better reliability
      const apis = [
        () => fetch(`https://api.fxratesapi.com/latest?base=USD&currencies=${selectedCurrency}`),
        () => fetch(`https://api.exchangerate-api.com/v4/latest/USD`),
        () => fetch(`https://open.er-api.com/v6/latest/USD`)
      ];

      for (const apiCall of apis) {
        try {
          const response = await apiCall();
          
          if (!response.ok) continue;

          const data: ExchangeRateResponse = await response.json();
          const rates = data.conversion_rates || data.rates;
          
          if (rates && rates[selectedCurrency]) {
            setExchangeRates(prevRates => ({
              ...prevRates,
              ...rates
            }));
            setIsLiveRate(true);
            setLastUpdated(new Date());
            
            const liveRate = rates[selectedCurrency];
            onCurrencyChange(selectedCurrency, liveRate, symbol);
            break;
          }
        } catch (err) {
          console.warn("API failed, trying next:", err);
          continue;
        }
      }

      setLoading(false);
    };

    fetchExchangeRates();
  }, [selectedCurrency, onCurrencyChange]);

  const handleCurrencyChange = (currency: string) => {
    setSelectedCurrency(currency);
  };

  return (
    <Card className="w-fit mx-auto mb-8 bg-secondary/30 border-healthcare-accent/20">
      <CardContent className="p-4">
        <div className="flex items-center space-x-3">
          <Globe className="h-5 w-5 text-healthcare-accent" />
          <div className="flex items-center space-x-2">
            <span className="text-sm font-medium text-foreground">
              View prices in:
            </span>
            <Select value={selectedCurrency} onValueChange={handleCurrencyChange}>
              <SelectTrigger className="w-48 border-healthcare-accent/30 focus:border-healthcare-accent">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(currencyData).map(([code, { symbol, name }]) => (
                  <SelectItem key={code} value={code}>
                    <div className="flex items-center space-x-2">
                      <span className="font-medium">{symbol}</span>
                      <span>{name}</span>
                      <span className="text-muted-foreground">({code})</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          {loading && (
            <div className="text-xs text-muted-foreground animate-pulse">
              Updating rates...
            </div>
          )}
        </div>
        
        {/* Exchange Rate Display */}
        {exchangeRates[selectedCurrency] && (
          <div className="mt-3 pt-2 border-t border-healthcare-accent/20">
            <div className="flex items-center justify-between text-xs">
              <div className="text-muted-foreground">
                Current rate: <span className="font-medium text-foreground">1 USD = {exchangeRates[selectedCurrency].toFixed(selectedCurrency === 'JPY' || selectedCurrency === 'CNY' || selectedCurrency === 'INR' ? 0 : 4)} {selectedCurrency}</span>
              </div>
              <div className="flex items-center space-x-1">
                <div className={`w-2 h-2 rounded-full ${isLiveRate ? 'bg-green-500' : 'bg-orange-400'}`} />
                <span className="text-muted-foreground">
                  {isLiveRate ? 'Live' : 'Approx'}
                </span>
              </div>
            </div>
            {lastUpdated && (
              <div className="text-xs text-muted-foreground mt-1">
                Updated: {lastUpdated.toLocaleTimeString()}
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default CurrencyConverter;