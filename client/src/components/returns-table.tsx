import { type PortfolioReturns } from "@shared/schema";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface ReturnsTableProps {
  data: PortfolioReturns[];
}

export default function ReturnsTable({ data }: ReturnsTableProps) {
  const formatPercentage = (value: number) => {
    return value > 0 ? `+${value}%` : `${value}%`;
  };

  const getPerformanceColor = (value: number) => {
    return value > 0 ? "text-green-600" : "text-red-600";
  };

  return (
    <Card className="overflow-hidden" data-testid="returns-table">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted">
            <tr>
              <th className="px-6 py-4 text-left text-sm font-medium text-muted-foreground uppercase tracking-wider">
                NAME
              </th>
              <th className="px-6 py-4 text-center text-sm font-medium text-muted-foreground uppercase tracking-wider">
                YTD
              </th>
              <th className="px-6 py-4 text-center text-sm font-medium text-muted-foreground uppercase tracking-wider">
                1D
              </th>
              <th className="px-6 py-4 text-center text-sm font-medium text-muted-foreground uppercase tracking-wider">
                1W
              </th>
              <th className="px-6 py-4 text-center text-sm font-medium text-muted-foreground uppercase tracking-wider">
                1M
              </th>
              <th className="px-6 py-4 text-center text-sm font-medium text-muted-foreground uppercase tracking-wider">
                3M
              </th>
              <th className="px-6 py-4 text-center text-sm font-medium text-muted-foreground uppercase tracking-wider">
                6M
              </th>
              <th className="px-6 py-4 text-center text-sm font-medium text-muted-foreground uppercase tracking-wider">
                1Y
              </th>
              <th className="px-6 py-4 text-center text-sm font-medium text-muted-foreground uppercase tracking-wider">
                3Y
              </th>
              <th className="px-6 py-4 text-center text-sm font-medium text-muted-foreground uppercase tracking-wider">
                5Y
              </th>
              <th className="px-6 py-4 text-center text-sm font-medium text-muted-foreground uppercase tracking-wider">
                DD
              </th>
              <th className="px-6 py-4 text-center text-sm font-medium text-muted-foreground uppercase tracking-wider">
                MAX DD
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-border">
            {data.map((row) => (
              <tr key={row.id} data-testid={`returns-row-${row.name.toLowerCase()}`}>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-foreground">
                  {row.name}
                </td>
                <td className={cn("px-6 py-4 whitespace-nowrap text-sm text-center", getPerformanceColor(row.ytd))}>
                  {formatPercentage(row.ytd)}
                </td>
                <td className={cn("px-6 py-4 whitespace-nowrap text-sm text-center", getPerformanceColor(row.oneDay))}>
                  {formatPercentage(row.oneDay)}
                </td>
                <td className={cn("px-6 py-4 whitespace-nowrap text-sm text-center", getPerformanceColor(row.oneWeek))}>
                  {formatPercentage(row.oneWeek)}
                </td>
                <td className={cn("px-6 py-4 whitespace-nowrap text-sm text-center", getPerformanceColor(row.oneMonth))}>
                  {formatPercentage(row.oneMonth)}
                </td>
                <td className={cn("px-6 py-4 whitespace-nowrap text-sm text-center", getPerformanceColor(row.threeMonth))}>
                  {formatPercentage(row.threeMonth)}
                </td>
                <td className={cn("px-6 py-4 whitespace-nowrap text-sm text-center", getPerformanceColor(row.sixMonth))}>
                  {formatPercentage(row.sixMonth)}
                </td>
                <td className={cn("px-6 py-4 whitespace-nowrap text-sm text-center", getPerformanceColor(row.oneYear))}>
                  {formatPercentage(row.oneYear)}
                </td>
                <td className={cn("px-6 py-4 whitespace-nowrap text-sm text-center", getPerformanceColor(row.threeYear))}>
                  {formatPercentage(row.threeYear)}
                </td>
                <td className={cn("px-6 py-4 whitespace-nowrap text-sm text-center", getPerformanceColor(row.fiveYear))}>
                  {formatPercentage(row.fiveYear)}
                </td>
                <td className={cn("px-6 py-4 whitespace-nowrap text-sm text-center", getPerformanceColor(row.dd))}>
                  {formatPercentage(row.dd)}
                </td>
                <td className={cn("px-6 py-4 whitespace-nowrap text-sm text-center", getPerformanceColor(row.maxDD))}>
                  {formatPercentage(row.maxDD)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <CardContent className="px-6 py-3 bg-muted">
        <p className="text-xs text-muted-foreground">
          Net Returns since 1 year are annualized
        </p>
      </CardContent>
    </Card>
  );
}
