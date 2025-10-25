import { useState, useEffect, useRef } from "react";
import { Html5Qrcode } from "html5-qrcode";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Camera, X, Lightbulb } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Scanner() {
  const [, setLocation] = useLocation();
  const [isScanning, setIsScanning] = useState(false);
  const [hasCamera, setHasCamera] = useState(true);
  const scannerRef = useRef<Html5Qrcode | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    return () => {
      if (scannerRef.current?.isScanning) {
        scannerRef.current.stop().catch(console.error);
      }
    };
  }, []);

  const startScanner = async () => {
    try {
      const html5QrCode = new Html5Qrcode("qr-reader");
      scannerRef.current = html5QrCode;

      await html5QrCode.start(
        { facingMode: "environment" },
        {
          fps: 10,
          qrbox: { width: 250, height: 250 },
        },
        (decodedText) => {
          html5QrCode.stop().then(() => {
            setLocation(`/product/${decodedText}`);
          });
        },
        () => {
          // Error callback for scan failures (can be ignored)
        }
      );
      setIsScanning(true);
    } catch (err) {
      console.error("Error starting scanner:", err);
      setHasCamera(false);
      toast({
        title: "Camera Error",
        description: "Unable to access camera. Please check permissions.",
        variant: "destructive",
      });
    }
  };

  const stopScanner = () => {
    if (scannerRef.current?.isScanning) {
      scannerRef.current.stop().then(() => {
        setIsScanning(false);
        setLocation("/");
      });
    } else {
      setLocation("/");
    }
  };

  useEffect(() => {
    startScanner();
  }, []);

  return (
    <div className="fixed inset-0 bg-background z-50 flex flex-col">
      <div className="absolute top-0 left-0 right-0 z-10 p-4 flex items-center justify-between bg-gradient-to-b from-black/60 to-transparent">
        <Button
          size="icon"
          variant="ghost"
          onClick={stopScanner}
          className="bg-black/40 backdrop-blur-sm text-white hover:bg-black/60"
          data-testid="button-close-scanner"
        >
          <X className="h-6 w-6" />
        </Button>
        <span className="text-white text-sm font-medium drop-shadow-lg">
          Position barcode within frame
        </span>
        <div className="w-10" />
      </div>

      <div
        id="qr-reader"
        className="flex-1 w-full h-full"
        data-testid="scanner-viewfinder"
      />

      {!hasCamera && (
        <div className="absolute inset-0 flex items-center justify-center bg-background/95 p-6">
          <div className="text-center max-w-md space-y-4">
            <Camera className="h-24 w-24 mx-auto text-muted-foreground" />
            <h2 className="text-xl font-semibold">Camera Access Required</h2>
            <p className="text-muted-foreground">
              Please allow camera access to scan product barcodes. Check your browser settings
              and reload the page.
            </p>
            <Button onClick={() => setLocation("/")} data-testid="button-go-back">
              Go Back
            </Button>
          </div>
        </div>
      )}

      <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/60 to-transparent">
        <div className="flex justify-center items-center gap-4">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-1 inline-flex items-center gap-2 text-white text-xs px-3 py-2">
            <Lightbulb className="h-4 w-4" />
            <span>Align barcode in the center</span>
          </div>
        </div>
      </div>
    </div>
  );
}
