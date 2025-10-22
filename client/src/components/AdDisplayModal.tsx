import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";

interface AdDisplayModalProps {
  isOpen: boolean;
  onComplete: () => void;
}

export function AdDisplayModal({ isOpen, onComplete }: AdDisplayModalProps) {
  const [countdown, setCountdown] = useState(5);
  const [canProceed, setCanProceed] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setCountdown(5);
      setCanProceed(false);
      return;
    }

    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setCanProceed(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isOpen]);

  useEffect(() => {
    if (isOpen && window.adsbygoogle) {
      try {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      } catch (e) {
        console.error("AdSense error:", e);
      }
    }
  }, [isOpen]);

  return (
    <Dialog open={isOpen}>
      <DialogContent 
        className="sm:max-w-[600px]" 
        hideClose={true}
        data-testid="modal-ad-display"
      >
        <DialogHeader>
          <DialogTitle className="font-serif text-2xl text-center">
            Processing Your Quote Request
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6 py-4">
          <div className="text-center">
            <p className="text-muted-foreground mb-4">
              Please wait while we prepare your personalized quote...
            </p>
            
            {!canProceed && (
              <div className="flex items-center justify-center gap-2 text-primary font-semibold text-lg">
                <Loader2 className="h-5 w-5 animate-spin" />
                <span data-testid="text-countdown">{countdown} seconds</span>
              </div>
            )}
          </div>

          <div className="bg-muted rounded-lg p-6 min-h-[250px] flex items-center justify-center">
            <ins
              className="adsbygoogle"
              style={{ display: "block" }}
              data-ad-client="ca-pub-0000000000000000"
              data-ad-slot="0000000000"
              data-ad-format="auto"
              data-full-width-responsive="true"
            />
            
            <div className="text-center text-muted-foreground">
              <p className="text-sm">Advertisement</p>
              <p className="text-xs mt-2">
                This helps us provide free quotes
              </p>
            </div>
          </div>

          {canProceed && (
            <div className="text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
              <Button
                size="lg"
                className="text-lg px-10"
                onClick={onComplete}
                data-testid="button-complete-entry"
              >
                Complete Entry
              </Button>
              <p className="text-sm text-muted-foreground mt-3">
                Click to continue to your free quote
              </p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

declare global {
  interface Window {
    adsbygoogle: any[];
  }
}
