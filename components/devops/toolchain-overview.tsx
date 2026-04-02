'use client'

import { CheckCircle2, ExternalLink, GitBranch, Container, Cloud, Lock, Monitor, Database, Zap } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

interface Tool {
  name: string
  category: string
  status: 'active' | 'configured' | 'pending'
  version: string
  icon: React.ReactNode
}

const tools: Tool[] = [
  { name: 'GitHub Actions', category: 'CI/CD', status: 'active', version: 'v2.3', icon: <GitBranch className="h-4 w-4" /> },
  { name: 'Docker', category: 'Containers', status: 'active', version: '24.0', icon: <Container className="h-4 w-4" /> },
  { name: 'Kubernetes', category: 'Orchestration', status: 'active', version: 'v1.28', icon: <Cloud className="h-4 w-4" /> },
  { name: 'Vault', category: 'Secrets', status: 'active', version: '1.15', icon: <Lock className="h-4 w-4" /> },
  { name: 'Datadog', category: 'Monitoring', status: 'active', version: 'v7', icon: <Monitor className="h-4 w-4" /> },
  { name: 'PostgreSQL', category: 'Database', status: 'active', version: '16.1', icon: <Database className="h-4 w-4" /> },
  { name: 'Redis', category: 'Cache', status: 'active', version: '7.2', icon: <Zap className="h-4 w-4" /> },
  { name: 'Terraform', category: 'IaC', status: 'configured', version: '1.6', icon: <Cloud className="h-4 w-4" /> },
]

const statusColors: Record<Tool['status'], string> = {
  active: 'bg-chart-2/20 text-chart-2 border-chart-2/30',
  configured: 'bg-chart-1/20 text-chart-1 border-chart-1/30',
  pending: 'bg-chart-3/20 text-chart-3 border-chart-3/30',
}

function ToolCard({ tool }: { tool: Tool }) {
  return (
    <div className="flex items-center justify-between rounded-lg border border-border bg-secondary/30 p-3 hover:bg-secondary/50 transition-colors">
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-md bg-secondary">
          {tool.icon}
        </div>
        <div>
          <div className="flex items-center gap-2">
            <span className="font-medium text-sm">{tool.name}</span>
            <span className="text-xs text-muted-foreground">{tool.version}</span>
          </div>
          <span className="text-xs text-muted-foreground">{tool.category}</span>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <Badge variant="outline" className={`text-[10px] ${statusColors[tool.status]}`}>
          {tool.status === 'active' && <CheckCircle2 className="mr-1 h-2.5 w-2.5" />}
          {tool.status}
        </Badge>
        <Button variant="ghost" size="icon" className="h-7 w-7">
          <ExternalLink className="h-3 w-3" />
        </Button>
      </div>
    </div>
  )
}

export function ToolchainOverview() {
  const activeCount = tools.filter(t => t.status === 'active').length
  
  return (
    <Card className="bg-card border-border">
      <CardHeader className="flex flex-row items-center justify-between pb-4">
        <div className="flex items-center gap-3">
          <CardTitle className="text-lg font-medium">Toolchain</CardTitle>
          <Badge variant="outline" className="text-chart-2 bg-chart-2/10 border-chart-2/30">
            {activeCount} active
          </Badge>
        </div>
        <Button variant="outline" size="sm">
          Configure
        </Button>
      </CardHeader>
      <CardContent>
        <div className="grid gap-2 sm:grid-cols-2">
          {tools.map((tool) => (
            <ToolCard key={tool.name} tool={tool} />
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
