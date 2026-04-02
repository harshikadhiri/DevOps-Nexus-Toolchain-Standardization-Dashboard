'use client'

import { ArrowDown, ArrowUp, Minus, Rocket, Timer, CheckCircle2, Activity } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { metrics } from '@/lib/devops-data'

const iconMap: Record<string, React.ReactNode> = {
  'Deployments Today': <Rocket className="h-4 w-4" />,
  'Success Rate': <CheckCircle2 className="h-4 w-4" />,
  'Avg Build Time': <Timer className="h-4 w-4" />,
  'Active Pipelines': <Activity className="h-4 w-4" />,
}

export function MetricsOverview() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {metrics.map((metric) => (
        <Card key={metric.name} className="bg-card border-border">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-muted-foreground">
                {iconMap[metric.name]}
                <span className="text-sm">{metric.name}</span>
              </div>
              <div className={`flex items-center gap-1 text-xs ${
                metric.trend === 'up' ? 'text-chart-2' : 
                metric.trend === 'down' ? 'text-chart-4' : 
                'text-muted-foreground'
              }`}>
                {metric.trend === 'up' && <ArrowUp className="h-3 w-3" />}
                {metric.trend === 'down' && <ArrowDown className="h-3 w-3" />}
                {metric.trend === 'stable' && <Minus className="h-3 w-3" />}
                <span>{metric.change > 0 ? '+' : ''}{metric.change}{metric.unit === '%' ? '%' : ''}</span>
              </div>
            </div>
            <div className="mt-2">
              <span className="text-3xl font-bold">{metric.value}</span>
              {metric.unit && <span className="ml-1 text-sm text-muted-foreground">{metric.unit}</span>}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
