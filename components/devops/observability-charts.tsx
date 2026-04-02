'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { requestsData, deploymentData } from '@/lib/devops-data'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

export function RequestsChart() {
  return (
    <Card className="bg-card border-border">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div>
          <CardTitle className="text-base font-medium">Request Volume</CardTitle>
          <p className="text-xs text-muted-foreground mt-1">Last 24 hours</p>
        </div>
        <div className="flex items-center gap-4 text-xs">
          <div className="flex items-center gap-1.5">
            <div className="h-2 w-2 rounded-full bg-chart-1" />
            <span className="text-muted-foreground">2XX</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="h-2 w-2 rounded-full bg-chart-4" />
            <span className="text-muted-foreground">5XX</span>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-[200px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={requestsData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="requestsGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="oklch(0.65 0.20 250)" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="oklch(0.65 0.20 250)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.22 0 0)" vertical={false} />
              <XAxis 
                dataKey="time" 
                tick={{ fill: 'oklch(0.65 0 0)', fontSize: 10 }} 
                axisLine={{ stroke: 'oklch(0.22 0 0)' }}
                tickLine={false}
              />
              <YAxis 
                tick={{ fill: 'oklch(0.65 0 0)', fontSize: 10 }} 
                axisLine={false}
                tickLine={false}
                tickFormatter={(value) => `${value / 1000}K`}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'oklch(0.12 0 0)', 
                  border: '1px solid oklch(0.22 0 0)',
                  borderRadius: '6px',
                  fontSize: '12px'
                }}
                labelStyle={{ color: 'oklch(0.95 0 0)' }}
              />
              <Area
                type="monotone"
                dataKey="requests"
                stroke="oklch(0.65 0.20 250)"
                strokeWidth={2}
                fill="url(#requestsGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}

export function DeploymentsChart() {
  return (
    <Card className="bg-card border-border">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div>
          <CardTitle className="text-base font-medium">Deployment Activity</CardTitle>
          <p className="text-xs text-muted-foreground mt-1">This week</p>
        </div>
        <div className="flex items-center gap-4 text-xs">
          <div className="flex items-center gap-1.5">
            <div className="h-2 w-2 rounded-full bg-chart-2" />
            <span className="text-muted-foreground">Deploys</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="h-2 w-2 rounded-full bg-chart-4" />
            <span className="text-muted-foreground">Rollbacks</span>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-[200px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={deploymentData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.22 0 0)" vertical={false} />
              <XAxis 
                dataKey="day" 
                tick={{ fill: 'oklch(0.65 0 0)', fontSize: 10 }} 
                axisLine={{ stroke: 'oklch(0.22 0 0)' }}
                tickLine={false}
              />
              <YAxis 
                tick={{ fill: 'oklch(0.65 0 0)', fontSize: 10 }} 
                axisLine={false}
                tickLine={false}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'oklch(0.12 0 0)', 
                  border: '1px solid oklch(0.22 0 0)',
                  borderRadius: '6px',
                  fontSize: '12px'
                }}
                labelStyle={{ color: 'oklch(0.95 0 0)' }}
              />
              <Bar dataKey="deployments" fill="oklch(0.72 0.19 142)" radius={[4, 4, 0, 0]} />
              <Bar dataKey="rollbacks" fill="oklch(0.55 0.22 25)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}

export function LatencyChart() {
  const latencyData = [
    { time: '00:00', p50: 45, p95: 120, p99: 250 },
    { time: '04:00', p50: 42, p95: 115, p99: 230 },
    { time: '08:00', p50: 55, p95: 145, p99: 310 },
    { time: '12:00', p50: 68, p95: 180, p99: 380 },
    { time: '16:00', p50: 72, p95: 195, p99: 420 },
    { time: '20:00', p50: 58, p95: 155, p99: 340 },
  ]
  
  return (
    <Card className="bg-card border-border">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div>
          <CardTitle className="text-base font-medium">Response Latency</CardTitle>
          <p className="text-xs text-muted-foreground mt-1">Percentiles (ms)</p>
        </div>
        <div className="flex items-center gap-3 text-xs">
          <Badge variant="outline" className="text-chart-2 bg-chart-2/10 border-chart-2/30">
            p50: 58ms
          </Badge>
          <Badge variant="outline" className="text-chart-3 bg-chart-3/10 border-chart-3/30">
            p95: 155ms
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-[200px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={latencyData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="p99Gradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="oklch(0.55 0.22 25)" stopOpacity={0.2} />
                  <stop offset="100%" stopColor="oklch(0.55 0.22 25)" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="p95Gradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="oklch(0.80 0.18 85)" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="oklch(0.80 0.18 85)" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="p50Gradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="oklch(0.72 0.19 142)" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="oklch(0.72 0.19 142)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.22 0 0)" vertical={false} />
              <XAxis 
                dataKey="time" 
                tick={{ fill: 'oklch(0.65 0 0)', fontSize: 10 }} 
                axisLine={{ stroke: 'oklch(0.22 0 0)' }}
                tickLine={false}
              />
              <YAxis 
                tick={{ fill: 'oklch(0.65 0 0)', fontSize: 10 }} 
                axisLine={false}
                tickLine={false}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'oklch(0.12 0 0)', 
                  border: '1px solid oklch(0.22 0 0)',
                  borderRadius: '6px',
                  fontSize: '12px'
                }}
                labelStyle={{ color: 'oklch(0.95 0 0)' }}
              />
              <Area
                type="monotone"
                dataKey="p99"
                stroke="oklch(0.55 0.22 25)"
                strokeWidth={1}
                fill="url(#p99Gradient)"
              />
              <Area
                type="monotone"
                dataKey="p95"
                stroke="oklch(0.80 0.18 85)"
                strokeWidth={1}
                fill="url(#p95Gradient)"
              />
              <Area
                type="monotone"
                dataKey="p50"
                stroke="oklch(0.72 0.19 142)"
                strokeWidth={2}
                fill="url(#p50Gradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
