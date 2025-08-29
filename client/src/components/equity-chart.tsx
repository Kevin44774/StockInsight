import { type EquityData } from "@shared/schema";
import { Card, CardContent } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ReferenceLine } from 'recharts';

interface EquityChartProps {
  data: EquityData[];
}

export default function EquityChart({ data }: EquityChartProps) {
  const chartData = data.map(item => ({
    date: item.date,
    focused: Math.round(item.portfolioValue * 100) / 100,
    nifty: Math.round(item.niftyValue * 100) / 100,
    drawdown: Math.round(item.drawdown * 100) / 100
  }));

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-4 border border-border rounded-lg shadow-lg">
          <p className="text-sm font-medium mb-2">{`Date: ${label}`}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {`${entry.dataKey === 'focused' ? 'Focused Portfolio' : 
                 entry.dataKey === 'nifty' ? 'NIFTY50' : 'Drawdown'}: ${entry.value}${entry.dataKey === 'drawdown' ? '%' : ''}`}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <Card className="chart-container" data-testid="equity-chart">
      <CardContent className="p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-foreground">Equity curve</h2>
          <div className="flex items-center space-x-4 text-sm">
            <div className="flex items-center space-x-2">
              <span className="text-muted-foreground">From date</span>
              <span className="font-medium">2015-05-25</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-muted-foreground">To date</span>
              <span className="font-medium">2024-04-24</span>
            </div>
          </div>
        </div>
        <div className="text-sm text-muted-foreground mb-4">
          Live since 2015-05-25 · {data.length} items · Quant Active Fund
        </div>
        
        <div className="h-96">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis 
                dataKey="date" 
                stroke="#888888"
                fontSize={12}
                tickFormatter={(value) => value.slice(0, 7)}
              />
              <YAxis 
                stroke="#888888"
                fontSize={12}
                yAxisId="left"
              />
              <YAxis 
                stroke="#888888"
                fontSize={12}
                yAxisId="right"
                orientation="right"
                domain={[-50, 0]}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Line
                yAxisId="left"
                type="monotone"
                dataKey="focused"
                stroke="#16a34a"
                strokeWidth={2}
                dot={false}
                name="Focused Portfolio"
                connectNulls
              />
              <Line
                yAxisId="left"
                type="monotone"
                dataKey="nifty"
                stroke="#3b82f6"
                strokeWidth={2}
                dot={false}
                name="NIFTY50"
                connectNulls
              />
              <Line
                yAxisId="right"
                type="monotone"
                dataKey="drawdown"
                stroke="#ef4444"
                strokeWidth={1}
                dot={false}
                name="Drawdown (%)"
                fill="rgba(239, 68, 68, 0.2)"
                connectNulls
              />
              <ReferenceLine yAxisId="right" y={0} stroke="#888888" strokeDasharray="2 2" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
