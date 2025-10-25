import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Camera, History, Package, Search } from "lucide-react";
import type { ScanHistory } from "@shared/schema";
import { formatDistanceToNow } from "date-fns";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";

export default function Home() {
  const [, setLocation] = useLocation();
  const [manualBarcode, setManualBarcode] = useState("");
  const { toast } = useToast();

  const { data: history, isLoading } = useQuery<ScanHistory[]>({
    queryKey: ["/api/history"],
  });

  const handleManualSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const barcode = manualBarcode.trim();
    
    if (!barcode) {
      toast({
        title: "Please enter a barcode",
        description: "Enter a valid barcode number to search",
        variant: "destructive",
      });
      return;
    }

    if (!/^\d+$/.test(barcode)) {
      toast({
        title: "Invalid barcode",
        description: "Barcode must contain only numbers",
        variant: "destructive",
      });
      return;
    }

    setLocation(`/product/${barcode}`);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-2xl mx-auto p-4 space-y-6 py-6">
        <div className="text-center space-y-2 py-8">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
            NutriScan
          </h1>
          <p className="text-muted-foreground text-lg">
            Scan products to view nutritional information
          </p>
        </div>

        <Button
          size="lg"
          onClick={() => setLocation("/scanner")}
          className="w-full h-16 text-lg gap-3 shadow-lg"
          data-testid="button-start-scan"
        >
          <Camera className="h-6 w-6" />
          Scan Product
        </Button>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t border-border" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-background px-2 text-muted-foreground">
              Or enter barcode manually
            </span>
          </div>
        </div>

        <form onSubmit={handleManualSearch} className="flex gap-2">
          <Input
            type="text"
            placeholder="Enter barcode number"
            value={manualBarcode}
            onChange={(e) => setManualBarcode(e.target.value)}
            className="flex-1 h-12 text-base"
            data-testid="input-manual-barcode"
          />
          <Button
            type="submit"
            size="lg"
            variant="outline"
            className="h-12 px-6 gap-2"
            data-testid="button-search-barcode"
          >
            <Search className="h-5 w-5" />
            Search
          </Button>
        </form>

        <div className="space-y-4">
          <div className="flex items-center gap-2 text-foreground">
            <History className="h-5 w-5" />
            <h2 className="text-xl font-semibold">Recent Scans</h2>
          </div>

          {isLoading ? (
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <Card key={i} className="p-4">
                  <div className="flex items-center gap-4">
                    <Skeleton className="h-16 w-16 rounded-lg flex-shrink-0" />
                    <div className="flex-1 space-y-2">
                      <Skeleton className="h-5 w-3/4" />
                      <Skeleton className="h-4 w-1/2" />
                      <Skeleton className="h-3 w-1/4" />
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          ) : !history || history.length === 0 ? (
            <Card className="p-12 text-center space-y-4">
              <Package className="h-24 w-24 mx-auto text-muted-foreground" />
              <div className="space-y-2">
                <h3 className="text-xl font-semibold">No scans yet</h3>
                <p className="text-muted-foreground">
                  Start scanning products to view their nutritional information
                </p>
              </div>
              <Button
                onClick={() => setLocation("/scanner")}
                className="mt-4"
                data-testid="button-scan-first"
              >
                Scan your first product
              </Button>
            </Card>
          ) : (
            <div className="space-y-3">
              {history.map((scan) => (
                <Card
                  key={scan.id}
                  className="p-4 hover-elevate cursor-pointer transition-all"
                  onClick={() => setLocation(`/product/${scan.barcode}`)}
                  data-testid={`card-history-${scan.id}`}
                >
                  <div className="flex items-center gap-4">
                    {scan.imageUrl ? (
                      <img
                        src={scan.imageUrl}
                        alt={scan.productName}
                        className="h-16 w-16 rounded-lg object-cover flex-shrink-0 border border-card-border"
                        data-testid={`img-history-${scan.id}`}
                      />
                    ) : (
                      <div className="h-16 w-16 rounded-lg bg-muted flex items-center justify-center flex-shrink-0 border border-card-border">
                        <Package className="h-6 w-6 text-muted-foreground" />
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold truncate" data-testid={`text-history-name-${scan.id}`}>
                        {scan.productName}
                      </h3>
                      {scan.brand && (
                        <p className="text-sm text-muted-foreground truncate">
                          {scan.brand}
                        </p>
                      )}
                      {scan.calories && (
                        <p className="text-sm font-medium text-primary">
                          {scan.calories.toFixed(0)} kcal
                        </p>
                      )}
                      <p className="text-xs text-muted-foreground mt-1">
                        {formatDistanceToNow(new Date(scan.scannedAt), { addSuffix: true })}
                      </p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
