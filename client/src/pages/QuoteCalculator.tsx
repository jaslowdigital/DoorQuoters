import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { doorConfigSchema, type DoorConfig, type LeadCapture } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";
import {
  DOOR_TYPES,
  DOOR_SIZES,
  ENERGY_RATINGS,
  WINDOW_OPTIONS,
  LOCK_CONFIGS,
  type QuoteBreakdown,
} from "@shared/pricing";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { LeadCaptureModal } from "@/components/LeadCaptureModal";
import { AdDisplayModal } from "@/components/AdDisplayModal";
import { Check, DollarSign, Wrench, Lock, MapPin, Zap, Smile } from "lucide-react";
import quoteHeroImage from "@assets/stock_images/modern_front_door_ho_11b18c69.jpg";
import { SEOHead } from "@/components/SEOHead";
import { SITE_ROUTES } from "@shared/siteConfig";

export default function QuoteCalculator() {
  const [showAdModal, setShowAdModal] = useState(false);
  const [showLeadModal, setShowLeadModal] = useState(false);
  const [showQuote, setShowQuote] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [quoteBreakdown, setQuoteBreakdown] = useState<QuoteBreakdown | null>(null);
  const [doorConfig, setDoorConfig] = useState<DoorConfig | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const { toast } = useToast();

  const form = useForm<DoorConfig>({
    resolver: zodResolver(doorConfigSchema),
    defaultValues: {
      doorType: "",
      doorSize: "",
      customWidth: "",
      customHeight: "",
      energyEfficiency: "",
      windows: "",
      locks: "",
      zipCode: "",
    },
  });

  const watchDoorSize = form.watch("doorSize");

  const handleFormSubmit = (data: DoorConfig) => {
    setDoorConfig(data);
    setShowAdModal(true);
  };

  const handleAdComplete = () => {
    setShowAdModal(false);
    setShowLeadModal(true);
  };

  const handleLeadSubmit = async (leadData: LeadCapture) => {
    if (!doorConfig) return;

    setIsProcessing(true);

    try {
      const quoteResponse = await fetch("/api/calculate-quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(doorConfig),
      });

      if (!quoteResponse.ok) {
        throw new Error("Failed to calculate quote");
      }

      const breakdown: QuoteBreakdown = await quoteResponse.json();

      const leadResponse = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: leadData.firstName,
          lastName: leadData.lastName,
          email: leadData.email,
          phone: leadData.phone,
          zipCode: leadData.zipCode,
          doorType: doorConfig.doorType,
          doorSize: doorConfig.doorSize,
          energyEfficiency: doorConfig.energyEfficiency,
          windows: doorConfig.windows,
          locks: doorConfig.locks,
          quoteMin: breakdown.total.min,
          quoteMax: breakdown.total.max,
        }),
      });

      if (!leadResponse.ok) {
        console.error("Failed to save lead");
      }

      setShowLeadModal(false);
      setShowSuccess(true);
      
      setTimeout(() => {
        setShowSuccess(false);
        setQuoteBreakdown(breakdown);
        setShowQuote(true);
        
        toast({
          title: "Quote Generated!",
          description: "Your personalized quote is ready below.",
        });
      }, 2000);
    } catch (error) {
      console.error("Error processing quote:", error);
      setShowLeadModal(false);
      
      toast({
        title: "Error",
        description: "Failed to generate quote. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        title="Get Your Free Door Quote"
        description="Get an instant, personalized door installation quote. Answer a few simple questions and receive pricing for entry doors, patio doors, french doors, and more."
        canonical={SITE_ROUTES.quote}
        keywords={["door quote calculator", "instant door quote", "door installation estimate", "free door quote"]}
      />
      <section className="py-12 md:py-16 bg-card">
        <div className="max-w-4xl mx-auto px-4 md:px-8 text-center">
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">Get Your Free Quote</h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Answer a few simple questions to receive an instant, personalized quote for your door installation
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="max-w-3xl mx-auto px-4 md:px-8">
          {!showQuote ? (
            <Card>
              <CardHeader>
                <CardTitle className="font-serif text-2xl md:text-3xl">Door Configuration</CardTitle>
                <p className="text-muted-foreground mt-2">
                  Fill out the details below to calculate your estimate
                </p>
              </CardHeader>
              <CardContent className="p-6 md:p-8">
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(handleFormSubmit)} className="space-y-8">
                    <FormField
                      control={form.control}
                      name="doorType"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-lg font-semibold">Door Type *</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger data-testid="select-door-type">
                                <SelectValue placeholder="Select door type" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {Object.values(DOOR_TYPES).map((type) => (
                                <SelectItem key={type} value={type}>
                                  {type}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="doorSize"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-lg font-semibold">Door Size *</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger data-testid="select-door-size">
                                <SelectValue placeholder="Select door size" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {Object.values(DOOR_SIZES).map((size) => (
                                <SelectItem key={size} value={size}>
                                  {size}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {watchDoorSize === DOOR_SIZES.CUSTOM && (
                      <div className="grid grid-cols-2 gap-4 p-4 bg-muted rounded-lg">
                        <FormField
                          control={form.control}
                          name="customWidth"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Width (inches)</FormLabel>
                              <FormControl>
                                <Input
                                  type="number"
                                  placeholder="36"
                                  {...field}
                                  data-testid="input-custom-width"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="customHeight"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Height (inches)</FormLabel>
                              <FormControl>
                                <Input
                                  type="number"
                                  placeholder="80"
                                  {...field}
                                  data-testid="input-custom-height"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                    )}

                    <FormField
                      control={form.control}
                      name="energyEfficiency"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-lg font-semibold">
                            Energy Efficiency Rating *
                          </FormLabel>
                          <FormControl>
                            <RadioGroup
                              onValueChange={field.onChange}
                              defaultValue={field.value}
                              className="grid grid-cols-1 md:grid-cols-3 gap-4"
                            >
                              {Object.values(ENERGY_RATINGS).map((rating) => (
                                <FormItem key={rating}>
                                  <FormControl>
                                    <div>
                                      <RadioGroupItem
                                        value={rating}
                                        id={rating}
                                        className="peer sr-only"
                                        data-testid={`radio-energy-${rating}`}
                                      />
                                      <FormLabel
                                        htmlFor={rating}
                                        className="flex flex-col items-center justify-center rounded-lg border-2 border-muted bg-card p-4 hover:bg-accent/5 peer-data-[state=checked]:border-accent peer-data-[state=checked]:bg-accent/10 cursor-pointer transition-all"
                                      >
                                        <Zap className="mb-2 h-6 w-6 text-accent" />
                                        <span className="text-sm font-medium text-center">
                                          {rating}
                                        </span>
                                      </FormLabel>
                                    </div>
                                  </FormControl>
                                </FormItem>
                              ))}
                            </RadioGroup>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="windows"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-lg font-semibold">Windows in Door *</FormLabel>
                          <FormControl>
                            <RadioGroup
                              onValueChange={field.onChange}
                              defaultValue={field.value}
                              className="space-y-3"
                            >
                              {Object.values(WINDOW_OPTIONS).map((option) => (
                                <FormItem
                                  key={option}
                                  className="flex items-center space-x-3 space-y-0"
                                >
                                  <FormControl>
                                    <RadioGroupItem value={option} data-testid={`radio-window-${option}`} />
                                  </FormControl>
                                  <FormLabel className="font-normal cursor-pointer">
                                    {option}
                                  </FormLabel>
                                </FormItem>
                              ))}
                            </RadioGroup>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="locks"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-lg font-semibold">
                            Lock Configuration *
                          </FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger data-testid="select-lock-config">
                                <SelectValue placeholder="Select lock configuration" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {Object.values(LOCK_CONFIGS).map((config) => (
                                <SelectItem key={config} value={config}>
                                  {config}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="zipCode"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-lg font-semibold">ZIP Code *</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="12345"
                              {...field}
                              maxLength={5}
                              data-testid="input-zipcode"
                            />
                          </FormControl>
                          <p className="text-sm text-muted-foreground mt-2">
                            Required for location-based pricing
                          </p>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button
                      type="submit"
                      size="lg"
                      className="w-full bg-accent border-accent-border text-accent-foreground hover:text-accent-foreground text-lg"
                      data-testid="button-calculate-quote"
                    >
                      Calculate My Quote
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-6">
              <Card className="shadow-xl border-2 border-accent">
                <CardHeader className="bg-accent text-accent-foreground">
                  <CardTitle className="font-serif text-3xl flex items-center gap-3">
                    <Check className="h-8 w-8" />
                    Your Personalized Quote
                  </CardTitle>
                  <p className="text-accent-foreground/90 mt-2">
                    Here's your estimated pricing breakdown
                  </p>
                </CardHeader>
                <CardContent className="p-6 md:p-8">
                  {quoteBreakdown && (
                    <div className="space-y-6">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between py-3 border-b">
                          <div className="flex items-center gap-3">
                            <DollarSign className="h-5 w-5 text-muted-foreground" />
                            <span className="text-muted-foreground">Door Material Cost</span>
                          </div>
                          <span className="font-semibold" data-testid="text-door-cost">
                            {formatCurrency(quoteBreakdown.doorMaterialCost.min)} -{" "}
                            {formatCurrency(quoteBreakdown.doorMaterialCost.max)}
                          </span>
                        </div>

                        <div className="flex items-center justify-between py-3 border-b">
                          <div className="flex items-center gap-3">
                            <Wrench className="h-5 w-5 text-muted-foreground" />
                            <span className="text-muted-foreground">Installation Labor</span>
                          </div>
                          <span className="font-semibold" data-testid="text-installation-cost">
                            {formatCurrency(quoteBreakdown.installationCost.min)} -{" "}
                            {formatCurrency(quoteBreakdown.installationCost.max)}
                          </span>
                        </div>

                        <div className="flex items-center justify-between py-3 border-b">
                          <div className="flex items-center gap-3">
                            <Lock className="h-5 w-5 text-muted-foreground" />
                            <span className="text-muted-foreground">Hardware & Upgrades</span>
                          </div>
                          <span className="font-semibold" data-testid="text-hardware-cost">
                            {formatCurrency(quoteBreakdown.hardwareCosts.min)} -{" "}
                            {formatCurrency(quoteBreakdown.hardwareCosts.max)}
                          </span>
                        </div>

                        {quoteBreakdown.energyPremium.max > 0 && (
                          <div className="flex items-center justify-between py-3 border-b">
                            <div className="flex items-center gap-3">
                              <Zap className="h-5 w-5 text-muted-foreground" />
                              <span className="text-muted-foreground">Energy Efficiency Premium</span>
                            </div>
                            <span className="font-semibold" data-testid="text-energy-premium">
                              {formatCurrency(quoteBreakdown.energyPremium.min)} -{" "}
                              {formatCurrency(quoteBreakdown.energyPremium.max)}
                            </span>
                          </div>
                        )}

                        {quoteBreakdown.locationSurcharge.max > 0 && (
                          <div className="flex items-center justify-between py-3 border-b">
                            <div className="flex items-center gap-3">
                              <MapPin className="h-5 w-5 text-muted-foreground" />
                              <span className="text-muted-foreground">Location Surcharge</span>
                            </div>
                            <span className="font-semibold" data-testid="text-location-surcharge">
                              {formatCurrency(quoteBreakdown.locationSurcharge.min)} -{" "}
                              {formatCurrency(quoteBreakdown.locationSurcharge.max)}
                            </span>
                          </div>
                        )}
                      </div>

                      <div className="bg-primary text-primary-foreground rounded-lg p-6 mt-6">
                        <div className="flex items-center justify-between">
                          <span className="text-xl font-semibold">Total Estimated Cost</span>
                          <span className="font-serif text-3xl font-bold" data-testid="text-total-cost">
                            {formatCurrency(quoteBreakdown.total.min)} -{" "}
                            {formatCurrency(quoteBreakdown.total.max)}
                          </span>
                        </div>
                      </div>

                      <div className="bg-muted rounded-lg p-6 space-y-3">
                        <p className="text-sm text-muted-foreground">
                          <strong>Note:</strong> This is an estimate based on your selections. Final
                          pricing may vary based on specific site conditions, additional
                          requirements, or material availability.
                        </p>
                        <p className="text-sm text-muted-foreground">
                          All quotes include professional installation, removal of old door,
                          hardware, and cleanup.
                        </p>
                      </div>

                      <div className="flex flex-col sm:flex-row gap-4 mt-8">
                        <Button
                          size="lg"
                          className="flex-1 bg-accent border-accent-border text-accent-foreground hover:text-accent-foreground"
                          data-testid="button-schedule-consultation"
                        >
                          Schedule Free Consultation
                        </Button>
                        <Button
                          size="lg"
                          variant="outline"
                          onClick={() => {
                            setShowQuote(false);
                            setQuoteBreakdown(null);
                            form.reset();
                          }}
                          className="flex-1"
                          data-testid="button-new-quote"
                        >
                          Get New Quote
                        </Button>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </section>

      <AdDisplayModal
        isOpen={showAdModal}
        onComplete={handleAdComplete}
      />

      <LeadCaptureModal
        open={showLeadModal}
        zipCode={form.getValues("zipCode")}
        onSubmit={handleLeadSubmit}
        isProcessing={isProcessing}
      />

      {showSuccess && (
        <div 
          className="fixed inset-0 bg-background/95 backdrop-blur-sm z-50 flex items-center justify-center animate-in fade-in duration-500"
          data-testid="overlay-success"
        >
          <div className="text-center space-y-6 animate-in zoom-in-50 duration-700">
            <div className="relative">
              <div className="absolute inset-0 bg-accent/20 rounded-full blur-3xl animate-pulse" />
              <Smile className="h-32 w-32 text-accent relative animate-in spin-in-180 duration-1000" />
            </div>
            <div className="space-y-2 animate-in slide-in-from-bottom-4 duration-700 delay-300">
              <h2 className="font-serif text-4xl font-bold text-foreground">
                Success!
              </h2>
              <p className="text-lg text-muted-foreground">
                Preparing your personalized quote...
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
