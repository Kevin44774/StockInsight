import { useQuery } from "@tanstack/react-query";
import { type PortfolioReturns, type EquityData } from "@shared/schema";
import ReturnsTable from "@/components/returns-table";
import EquityChart from "@/components/equity-chart";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export default function Portfolio() {
  const { data: returnsData, isLoading: returnsLoading, error: returnsError } = useQuery<PortfolioReturns[]>({
    queryKey: ["/api/portfolio-returns"],
  });

  const { data: equityData, isLoading: equityLoading, error: equityError } = useQuery<EquityData[]>({
    queryKey: ["/api/equity-data"],
  });

  if (returnsError || equityError) {
    return (
      <div className="p-8">
        <div className="text-center py-12">
          <p className="text-red-600">Failed to load portfolio data. Please try again later.</p>
        </div>
      </div>
    );
  }

  const isLoading = returnsLoading || equityLoading;
  const focused = returnsData?.find(r => r.name === "Focused");

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-foreground mb-8" data-testid="page-title">Trailing Returns</h1>
      
      {/* Returns Table */}
      <div className="mb-8">
        {isLoading ? (
          <Card>
            <CardContent className="p-6">
              <div className="animate-pulse space-y-4">
                <div className="h-12 bg-muted rounded"></div>
                <div className="h-16 bg-muted rounded"></div>
                <div className="h-16 bg-muted rounded"></div>
              </div>
            </CardContent>
          </Card>
        ) : (
          <ReturnsTable data={returnsData || []} />
        )}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          {isLoading ? (
            <Card>
              <CardContent className="p-6">
                <div className="animate-pulse">
                  <div className="h-8 bg-muted rounded w-48 mb-4"></div>
                  <div className="h-96 bg-muted rounded"></div>
                </div>
              </CardContent>
            </Card>
          ) : (
            <EquityChart data={equityData || []} />
          )}
        </div>
        
        <div className="space-y-6">
          <Card>
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Portfolio Metrics</h3>
              {isLoading ? (
                <div className="animate-pulse space-y-4">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className="flex justify-between">
                      <div className="h-4 bg-muted rounded w-24"></div>
                      <div className="h-4 bg-muted rounded w-16"></div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Total Return (5Y)</span>
                    <span className="font-medium text-green-600">+258.39%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Annualized Return</span>
                    <span className="font-medium text-green-600">+28.9%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">vs NIFTY50 (5Y)</span>
                    <span className="font-medium text-green-600">+243.19%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Current Value</span>
                    <span className="font-medium">₹535.98</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Max Drawdown</span>
                    <span className="font-medium text-red-600">-36.24%</span>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Recent Performance</h3>
              {isLoading ? (
                <div className="animate-pulse space-y-3">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="flex justify-between">
                      <div className="h-4 bg-muted rounded w-20"></div>
                      <div className="h-4 bg-muted rounded w-12"></div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Last Month</span>
                    <span className={cn(
                      "font-medium",
                      focused?.oneMonth && focused.oneMonth > 0 ? "text-green-600" : "text-red-600"
                    )}>
                      {focused?.oneMonth && focused.oneMonth > 0 ? "+" : ""}{focused?.oneMonth}%
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Last Quarter</span>
                    <span className={cn(
                      "font-medium",
                      focused?.threeMonth && focused.threeMonth > 0 ? "text-green-600" : "text-red-600"
                    )}>
                      {focused?.threeMonth && focused.threeMonth > 0 ? "+" : ""}{focused?.threeMonth}%
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">YTD</span>
                    <span className={cn(
                      "font-medium",
                      focused?.ytd && focused.ytd > 0 ? "text-green-600" : "text-red-600"
                    )}>
                      {focused?.ytd && focused.ytd > 0 ? "+" : ""}{focused?.ytd}%
                    </span>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
