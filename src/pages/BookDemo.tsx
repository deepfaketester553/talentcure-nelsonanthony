import { useState } from "react";
import { Calendar, Clock, MapPin, Mail, Phone, Send, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { format, addDays, setHours, setMinutes } from "date-fns";
import { cn } from "@/lib/utils";

const BookDemo = () => {
  const [selectedDate, setSelectedDate] = useState<Date>();
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [selectedTimezone, setSelectedTimezone] = useState<string>("America/New_York");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    jobTitle: "",
    phone: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  // Generate available time slots for the selected date
  const generateTimeSlots = () => {
    const slots = [];
    // Generate slots from 9 AM to 5 PM with 30-minute intervals
    for (let hour = 9; hour <= 17; hour++) {
      for (let minute = 0; minute < 60; minute += 30) {
        // Don't include 5:30 PM slot
        if (hour === 17 && minute === 30) break;
        
        const timeString = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
        const displayTime = format(setMinutes(setHours(new Date(), hour), minute), 'h:mm a');
        slots.push({ value: timeString, label: displayTime });
      }
    }
    return slots;
  };

  const timezones = [
    { value: "America/New_York", label: "Eastern Time (ET)" },
    { value: "America/Chicago", label: "Central Time (CT)" },
    { value: "America/Denver", label: "Mountain Time (MT)" },
    { value: "America/Los_Angeles", label: "Pacific Time (PT)" },
    { value: "Europe/London", label: "Greenwich Mean Time (GMT)" },
    { value: "Europe/Paris", label: "Central European Time (CET)" },
    { value: "Asia/Tokyo", label: "Japan Standard Time (JST)" },
    { value: "Australia/Sydney", label: "Australian Eastern Time (AET)" },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedDate || !selectedTime) {
      toast({
        title: "Missing Information",
        description: "Please select both a date and time for your demo.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const scheduledDateTime = `${format(selectedDate, 'yyyy-MM-dd')} ${selectedTime}`;
      
      const demoData = {
        ...formData,
        scheduledDate: format(selectedDate, 'yyyy-MM-dd'),
        scheduledTime: selectedTime,
        timezone: selectedTimezone,
        scheduledDateTime,
      };

      const { data, error } = await supabase.functions.invoke('send-demo-confirmation', {
        body: demoData
      });

      if (error) {
        console.error('Error booking demo:', error);
        toast({
          title: "Booking Error",
          description: "There was an issue booking your demo. Please try again.",
          variant: "destructive",
        });
      } else {
        console.log('Demo booked successfully:', data);
        toast({
          title: "Demo Booked Successfully!",
          description: `Your demo is scheduled for ${format(selectedDate, 'MMMM d, yyyy')} at ${format(setMinutes(setHours(new Date(), parseInt(selectedTime.split(':')[0])), parseInt(selectedTime.split(':')[1])), 'h:mm a')}. We've sent you a confirmation email.`,
        });
        
        // Reset form
        setFormData({ name: "", email: "", company: "", jobTitle: "", phone: "", message: "" });
        setSelectedDate(undefined);
        setSelectedTime("");
      }
    } catch (error) {
      console.error('Unexpected error:', error);
      toast({
        title: "Error",
        description: "An unexpected error occurred. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-br from-blue-50 to-teal-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 animate-fade-in">
              Book Your <span className="gradient-text">Talent Cure</span> Demo
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto animate-slide-up">
              Schedule a personalized demo to see how Talent Cure can transform your healthcare recruitment process and reduce costs by 70%.
            </p>
          </div>
        </div>
      </section>

      {/* Booking Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              
              {/* Calendar and Time Selection */}
              <div className="space-y-6">
                <Card className="healthcare-shadow">
                  <CardHeader>
                    <CardTitle className="text-2xl flex items-center">
                      <Calendar className="mr-2 h-6 w-6" />
                      Select Date & Time
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Calendar */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-3">
                        Choose a date *
                      </label>
                      <div className="border rounded-lg p-3">
                        <CalendarComponent
                          mode="single"
                          selected={selectedDate}
                          onSelect={setSelectedDate}
                          disabled={(date) => date < new Date() || date > addDays(new Date(), 60)}
                          className={cn("w-full pointer-events-auto")}
                        />
                      </div>
                    </div>

                    {/* Time Selection */}
                    {selectedDate && (
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-3">
                          Choose a time *
                        </label>
                        <Select value={selectedTime} onValueChange={setSelectedTime}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a time slot" />
                          </SelectTrigger>
                          <SelectContent>
                            {generateTimeSlots().map((slot) => (
                              <SelectItem key={slot.value} value={slot.value}>
                                {slot.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    )}

                    {/* Timezone Selection */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-3">
                        Timezone *
                      </label>
                      <Select value={selectedTimezone} onValueChange={setSelectedTimezone}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {timezones.map((tz) => (
                            <SelectItem key={tz.value} value={tz.value}>
                              {tz.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Selected datetime display */}
                    {selectedDate && selectedTime && (
                      <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                        <div className="flex items-center text-blue-800">
                          <Clock className="mr-2 h-5 w-5" />
                          <div>
                            <p className="font-medium">Demo Scheduled:</p>
                            <p className="text-sm">
                              {format(selectedDate, 'EEEE, MMMM d, yyyy')} at{' '}
                              {format(setMinutes(setHours(new Date(), parseInt(selectedTime.split(':')[0])), parseInt(selectedTime.split(':')[1])), 'h:mm a')}
                            </p>
                            <p className="text-xs text-blue-600">
                              {timezones.find(tz => tz.value === selectedTimezone)?.label}
                            </p>
                          </div>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>

              {/* Contact Information Form */}
              <div>
                <Card className="healthcare-shadow">
                  <CardHeader>
                    <CardTitle className="text-2xl">Your Information</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                            Full Name *
                          </label>
                          <Input
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            placeholder="Your full name"
                            disabled={isSubmitting}
                          />
                        </div>
                        <div>
                          <label htmlFor="jobTitle" className="block text-sm font-medium text-gray-700 mb-2">
                            Job Title
                          </label>
                          <Input
                            id="jobTitle"
                            name="jobTitle"
                            value={formData.jobTitle}
                            onChange={handleChange}
                            placeholder="e.g., HR Director"
                            disabled={isSubmitting}
                          />
                        </div>
                      </div>
                      
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                          Email Address *
                        </label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          placeholder="your.email@company.com"
                          disabled={isSubmitting}
                        />
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-2">
                            Company/Organization *
                          </label>
                          <Input
                            id="company"
                            name="company"
                            value={formData.company}
                            onChange={handleChange}
                            required
                            placeholder="Your healthcare facility"
                            disabled={isSubmitting}
                          />
                        </div>
                        <div>
                          <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                            Phone Number
                          </label>
                          <Input
                            id="phone"
                            name="phone"
                            type="tel"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="(555) 123-4567"
                            disabled={isSubmitting}
                          />
                        </div>
                      </div>
                      
                      <div>
                        <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                          Additional Information
                        </label>
                        <Textarea
                          id="message"
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          rows={4}
                          placeholder="Tell us about your recruitment challenges..."
                          disabled={isSubmitting}
                        />
                      </div>
                      
                      <Button 
                        type="submit" 
                        className="w-full bg-gradient-healthcare hover:opacity-90"
                        disabled={isSubmitting || !selectedDate || !selectedTime}
                      >
                        {isSubmitting ? "Booking Demo..." : "Book Demo"}
                        <Send className="ml-2 h-4 w-4" />
                      </Button>
                    </form>
                  </CardContent>
                </Card>

                {/* Contact Information */}
                <Card className="healthcare-shadow mt-6">
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold mb-4">Need Help?</h3>
                    <div className="space-y-3">
                      <div className="flex items-center space-x-3">
                        <Mail className="h-4 w-4 text-primary flex-shrink-0" />
                        <span className="text-sm text-gray-600">contact@talentcure.com</span>
                      </div>
                      
                      <div className="flex items-center space-x-3">
                        <Phone className="h-4 w-4 text-primary flex-shrink-0" />
                        <span className="text-sm text-gray-600">(302) 555-0123</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default BookDemo;
