'use client'

import { Activity, AlertTriangle, CheckCircle2, Server, XCircle, RefreshCw } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { microservices, type Microservice } from '@/lib/devops-data'

const statusConfig: Record<Microservice['status'], { icon: React.ReactNode; color: string; bg: string; label: string }> = {
  healthy: {
    icon: <CheckCircle2 className="h-3 w-3" />,
    color: 'text-chart-2',
    bg: 'bg-chart-2/20',
    label: 'Healthy',
  },
  degraded: {
    icon: <AlertTriangle className="h-3 w-3" />,
    color: 'text-chart-3',
    bg: 'bg-chart-3/20',
    label: 'Degraded',
  },
  down: {
    icon: <XCircle className="h-3 w-3" />,
    color: 'text-chart-4',
    bg: 'bg-chart-4/20',
    label: 'Down',
  },
  deploying: {
    icon: <RefreshCw className="h-3 w-3 animate-spin" />,
    color: 'text-chart-1',
    bg: 'bg-chart-1/20',
    label: 'Deploying',
  },
}

function ServiceCard({ service }: { service: Microservice }) {
  const config = statusConfig[service.status]
  
  return (
    <Card className="bg-card border-border hover:border-chart-1/50 transition-colors">
      <CardContent className="p-4">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2">
            <Server className="h-4 w-4 text-muted-foreground" />
            <span className="font-medium">{service.name}</span>
          </div>
          <Badge variant="outline" className={`${config.bg} ${config.color} border-0 text-[10px]`}>
            {config.icon}
            <span className="ml-1">{config.label}</span>
          </Badge>
        </div>
        
        <div className="mt-3 flex items-center gap-3 text-xs text-muted-foreground">
          <span className="font-mono">{service.version}</span>
          <span>{service.instances} instances</span>
        </div>
        
        {service.status !== 'down' && (
          <div className="mt-4 space-y-3">
            <div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">CPU</span>
                <span className={service.cpu > 80 ? 'text-chart-4' : 'text-foreground'}>{service.cpu}%</span>
              </div>
              <Progress 
                value={service.cpu} 
                className="mt-1 h-1.5" 
              />
            </div>
            <div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Memory</span>
                <span className={service.memory > 80 ? 'text-chart-4' : 'text-foreground'}>{service.memory}%</span>
              </div>
              <Progress 
                value={service.memory} 
                className="mt-1 h-1.5"
              />
            </div>
          </div>
        )}
        
        <div className="mt-4 flex items-center justify-between border-t border-border pt-3 text-xs">
          <div className="flex items-center gap-1 text-muted-foreground">
            <Activity className="h-3 w-3" />
            <span>{service.requests.toLocaleString()} req/m</span>
          </div>
          <div className="flex items-center gap-3">
            <span className={service.errors > 100 ? 'text-chart-4' : 'text-muted-foreground'}>
              {service.errors} errors
            </span>
            <span className="text-muted-foreground">{service.latency}ms</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export function ServicesGrid() {
  const healthyCount = microservices.filter(s => s.status === 'healthy').length
  const totalCount = microservices.length
  
  return (
    <Card className="bg-card border-border">
      <CardHeader className="flex flex-row items-center justify-between pb-4">
        <div className="flex items-center gap-3">
          <CardTitle className="text-lg font-medium">Microservices</CardTitle>
          <Badge variant="outline" className="text-chart-2 bg-chart-2/10 border-chart-2/30">
            {healthyCount}/{totalCount} healthy
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {microservices.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
