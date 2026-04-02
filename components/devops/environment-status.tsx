'use client'

import { CheckCircle2, Clock, Server, AlertTriangle, Rocket } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'

interface Environment {
  name: string
  status: 'healthy' | 'deploying' | 'warning'
  version: string
  lastDeploy: string
  uptime: string
  replicas: { running: number; total: number }
  region: string
}

const environments: Environment[] = [
  {
    name: 'Production',
    status: 'healthy',
    version: 'v3.2.1',
    lastDeploy: '2h ago',
    uptime: '99.99%',
    replicas: { running: 24, total: 24 },
    region: 'us-east-1',
  },
  {
    name: 'Staging',
    status: 'deploying',
    version: 'v3.3.0-rc1',
    lastDeploy: 'now',
    uptime: '99.95%',
    replicas: { running: 6, total: 8 },
    region: 'us-east-1',
  },
  {
    name: 'Development',
    status: 'warning',
    version: 'v3.3.0-dev',
    lastDeploy: '15m ago',
    uptime: '98.50%',
    replicas: { running: 2, total: 4 },
    region: 'us-west-2',
  },
]

const statusConfig: Record<Environment['status'], { icon: React.ReactNode; color: string; bg: string }> = {
  healthy: {
    icon: <CheckCircle2 className="h-4 w-4" />,
    color: 'text-chart-2',
    bg: 'bg-chart-2',
  },
  deploying: {
    icon: <Rocket className="h-4 w-4 animate-pulse" />,
    color: 'text-chart-1',
    bg: 'bg-chart-1',
  },
  warning: {
    icon: <AlertTriangle className="h-4 w-4" />,
    color: 'text-chart-3',
    bg: 'bg-chart-3',
  },
}

function EnvironmentCard({ env }: { env: Environment }) {
  const config = statusConfig[env.status]
  const replicaPercent = (env.replicas.running / env.replicas.total) * 100
  
  return (
    <Card className="bg-secondary/30 border-border">
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${config.bg}/20 ${config.color}`}>
              <Server className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-semibold">{env.name}</span>
                <div className={`h-2 w-2 rounded-full ${config.bg}`} />
              </div>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span className="font-mono">{env.version}</span>
                <span>|</span>
                <span>{env.region}</span>
              </div>
            </div>
          </div>
          <Button variant="outline" size="sm">
            Details
          </Button>
        </div>
        
        <div className="mt-4 grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-lg font-semibold">{env.uptime}</div>
            <div className="text-xs text-muted-foreground">Uptime</div>
          </div>
          <div>
            <div className="text-lg font-semibold">{env.replicas.running}/{env.replicas.total}</div>
            <div className="text-xs text-muted-foreground">Replicas</div>
          </div>
          <div>
            <div className="flex items-center justify-center gap-1 text-lg font-semibold">
              <Clock className="h-4 w-4 text-muted-foreground" />
              {env.lastDeploy}
            </div>
            <div className="text-xs text-muted-foreground">Last Deploy</div>
          </div>
        </div>
        
        <div className="mt-4">
          <div className="flex items-center justify-between text-xs mb-1">
            <span className="text-muted-foreground">Replica Health</span>
            <span className={replicaPercent < 100 ? 'text-chart-3' : 'text-chart-2'}>{replicaPercent.toFixed(0)}%</span>
          </div>
          <Progress value={replicaPercent} className="h-1.5" />
        </div>
      </CardContent>
    </Card>
  )
}

export function EnvironmentStatus() {
  return (
    <Card className="bg-card border-border">
      <CardHeader className="flex flex-row items-center justify-between pb-4">
        <CardTitle className="text-lg font-medium">Environments</CardTitle>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="text-chart-2 bg-chart-2/10 border-chart-2/30">
            <CheckCircle2 className="mr-1 h-3 w-3" />
            Production healthy
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4 lg:grid-cols-3">
          {environments.map((env) => (
            <EnvironmentCard key={env.name} env={env} />
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
