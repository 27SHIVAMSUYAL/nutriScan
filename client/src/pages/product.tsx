import { useEffect } from "react";
import { useRoute, useLocation } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, AlertCircle, Package } from "lucide-react";
import { queryClient, apiRequest } from "@/lib/queryClient";
import type { OpenFoodFactsResponse, Product } from "@shared/schema";
import { Skeleton } from "@/components/ui/skeleton";

export default function ProductPage() {
  const [, params] = useRoute("/product/:barcode");
  const [, setLocation] = useLocation();
  const barcode = params?.barcode || "";

  const { data, isLoading, error } = useQuery<OpenFoodFactsResponse>({
    queryKey: ["/api/product", barcode],
    enabled: !!barcode,
  });

  const saveMutation = useMutation({
    mutationFn: async (product: Product) => {
      const historyData = {
        barcode: product.code,
        productName: product.product_name || "Unknown Product",
        brand: product.brands || null,
        imageUrl: product.image_url || null,
        calories: product.nutriments?.energy_100g || null,
      };
      return apiRequest("POST", "/api/history", historyData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/history"] });
    },
  });

  useEffect(() => {
    if (data?.product && data.status === 1) {
      saveMutation.mutate(data.product);
    }
  }, [data]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background p-4">
        <div className="max-w-2xl mx-auto space-y-6 py-6">
          <Skeleton className="h-10 w-32" />
          <Card className="p-6 md:p-8 space-y-6">
            <div className="flex gap-6">
              <Skeleton className="h-32 w-32 rounded-xl flex-shrink-0" />
              <div className="space-y-3 flex-1">
                <Skeleton className="h-8 w-3/4" />
                <Skeleton className="h-5 w-1/2" />
                <Skeleton className="h-6 w-24" />
              </div>
            </div>
            <div className="space-y-4">
              <Skeleton className="h-6 w-40" />
              <div className="grid grid-cols-2 gap-4">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <Skeleton key={i} className="h-16" />
                ))}
              </div>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  if (error || !data || data.status === 0 || !data.product) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="p-8 max-w-md w-full text-center space-y-4 border-l-4 border-l-destructive">
          <AlertCircle className="h-16 w-16 mx-auto text-destructive" />
          <h2 className="text-2xl font-bold">Product Not Found</h2>
          <p className="text-muted-foreground">
            We couldn't find nutritional information for this product. Try scanning another barcode.
          </p>
          <div className="flex gap-3 justify-center pt-2">
            <Button
              onClick={() => setLocation("/scanner")}
              data-testid="button-scan-again"
            >
              Scan Again
            </Button>
            <Button
              variant="outline"
              onClick={() => setLocation("/")}
              data-testid="button-go-home"
            >
              Go Home
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  const product = data.product;
  const nutrients = product.nutriments || {};

  const formatValue = (value: number | undefined, unit: string = "g") => {
    if (value === undefined || value === null) return "N/A";
    return `${value.toFixed(1)}${unit}`;
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-2xl mx-auto p-4 space-y-6 py-6">
        <Button
          variant="ghost"
          onClick={() => setLocation("/")}
          className="gap-2"
          data-testid="button-back"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Button>

        <Card className="p-6 md:p-8 space-y-6 shadow-lg" data-testid="card-product">
          <div className="flex flex-col md:flex-row gap-6">
            <div className="flex justify-center md:justify-start">
              {product.image_url ? (
                <img
                  src={product.image_url}
                  alt={product.product_name || "Product"}
                  className="w-32 h-32 md:w-40 md:h-40 rounded-xl object-cover flex-shrink-0 border border-card-border"
                  data-testid="img-product"
                />
              ) : (
                <div className="w-32 h-32 md:w-40 md:h-40 rounded-xl bg-muted flex items-center justify-center flex-shrink-0 border border-card-border">
                  <Package className="h-12 w-12 text-muted-foreground" />
                </div>
              )}
            </div>

            <div className="flex-1 space-y-3">
              <h1 className="text-2xl md:text-3xl font-bold" data-testid="text-product-name">
                {product.product_name || "Unknown Product"}
              </h1>
              {product.brands && (
                <p className="text-lg text-muted-foreground" data-testid="text-brand">
                  {product.brands}
                </p>
              )}
              {product.categories && (
                <div className="flex flex-wrap gap-2">
                  {product.categories
                    .split(",")
                    .slice(0, 3)
                    .map((cat, i) => (
                      <Badge key={i} variant="secondary" className="text-xs">
                        {cat.trim()}
                      </Badge>
                    ))}
                </div>
              )}
              {product.serving_size && (
                <p className="text-sm text-muted-foreground">
                  Serving size: {product.serving_size}
                </p>
              )}
            </div>
          </div>

          <div className="border-t border-border pt-6 space-y-6">
            <div>
              <h2 className="text-xl font-bold mb-4" data-testid="text-nutrition-header">
                Nutrition Facts
              </h2>
              <p className="text-sm text-muted-foreground mb-6">Per 100g</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-primary/5 rounded-xl p-4 border border-primary/20">
                <div className="text-sm font-medium uppercase tracking-wide text-muted-foreground mb-1">
                  Calories
                </div>
                <div className="text-3xl font-bold text-primary" data-testid="text-calories">
                  {formatValue(nutrients.energy_100g, " kcal")}
                </div>
              </div>

              <div className="bg-card rounded-xl p-4 border border-card-border">
                <div className="text-sm font-medium uppercase tracking-wide text-muted-foreground mb-1">
                  Proteins
                </div>
                <div className="text-2xl font-bold" data-testid="text-proteins">
                  {formatValue(nutrients.proteins_100g)}
                </div>
              </div>

              <div className="bg-card rounded-xl p-4 border border-card-border">
                <div className="text-sm font-medium uppercase tracking-wide text-muted-foreground mb-1">
                  Fats
                </div>
                <div className="text-2xl font-bold" data-testid="text-fats">
                  {formatValue(nutrients.fat_100g)}
                </div>
              </div>

              <div className="bg-card rounded-xl p-4 border border-card-border">
                <div className="text-sm font-medium uppercase tracking-wide text-muted-foreground mb-1">
                  Saturated Fats
                </div>
                <div className="text-xl font-bold" data-testid="text-saturated-fats">
                  {formatValue(nutrients.saturated_fat_100g)}
                </div>
              </div>

              <div className="bg-card rounded-xl p-4 border border-card-border">
                <div className="text-sm font-medium uppercase tracking-wide text-muted-foreground mb-1">
                  Carbohydrates
                </div>
                <div className="text-2xl font-bold" data-testid="text-carbs">
                  {formatValue(nutrients.carbohydrates_100g)}
                </div>
              </div>

              <div className="bg-card rounded-xl p-4 border border-card-border">
                <div className="text-sm font-medium uppercase tracking-wide text-muted-foreground mb-1">
                  Sugars
                </div>
                <div className="text-xl font-bold" data-testid="text-sugars">
                  {formatValue(nutrients.sugars_100g)}
                </div>
              </div>

              <div className="bg-card rounded-xl p-4 border border-card-border">
                <div className="text-sm font-medium uppercase tracking-wide text-muted-foreground mb-1">
                  Fiber
                </div>
                <div className="text-xl font-bold" data-testid="text-fiber">
                  {formatValue(nutrients.fiber_100g)}
                </div>
              </div>

              <div className="bg-card rounded-xl p-4 border border-card-border">
                <div className="text-sm font-medium uppercase tracking-wide text-muted-foreground mb-1">
                  Salt
                </div>
                <div className="text-xl font-bold" data-testid="text-salt">
                  {formatValue(nutrients.salt_100g)}
                </div>
              </div>
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              onClick={() => setLocation("/scanner")}
              className="flex-1"
              data-testid="button-scan-another"
            >
              Scan Another
            </Button>
            <Button
              variant="outline"
              onClick={() => setLocation("/")}
              className="flex-1"
              data-testid="button-view-history"
            >
              View History
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
