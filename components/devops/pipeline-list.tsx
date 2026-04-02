'use client'

import { useState } from 'react'
import { GitBranch, GitCommit, MoreHorizontal, RefreshCw, Play, XCircle, Clock, CheckCircle2, AlertCircle, Circle, Filter } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { pipelines, type Pipeline, type PipelineStatus } from '@/lib/devops-data'

const statusConfig: Record<PipelineStatus, { icon: React.ReactNode; color: string; bg: string }> = {
  success: { 
    icon: <CheckCircle2 className="h-4 w-4" />, 
    color: 'text-chart-2', 
    bg: 'bg-chart-2/10' 
  },
  running: { 
    icon: <RefreshCw className="h-4 w-4 animate-spin" />, 
    color: 'text-chart-1', 
    bg: 'bg-chart-1/10' 
  },
  failed: { 
    icon: <XCircle className="h-4 w-4" />, 
    color: 'text-chart-4', 
    bg: 'bg-chart-4/10' 
  },
  pending: { 
    icon: <Clock className="h-4 w-4" />, 
    color: 'text-muted-foreground', 
    bg: 'bg-muted' 
  },
  cancelled: { 
    icon: <Circle className="h-4 w-4" />, 
    color: 'text-muted-foreground', 
    bg: 'bg-muted' 
  },
}

const environmentColors: Record<string, string> = {
  production: 'bg-chart-2/20 text-chart-2 border-chart-2/30',
  staging: 'bg-chart-3/20 text-chart-3 border-chart-3/30',
  development: 'bg-chart-1/20 text-chart-1 border-chart-1/30',
}

function PipelineStages({ pipeline }: { pipeline: Pipeline }) {
  return (
    <div className="flex items-center gap-1">
      {pipeline.stages.map((stage, index) => {
        const config = statusConfig[stage.status]
        return (
          <div key={stage.name} className="flex items-center">
            <div 
              className={`flex h-6 items-center gap-1.5 rounded px-2 ${config.bg} ${config.color}`}
              title={`${stage.name}: ${stage.status}${stage.duration ? ` (${stage.duration})` : ''}`}
            >
              {config.icon}
              <span className="hidden text-xs font-medium sm:inline">{stage.name}</span>
            </div>
            {index < pipeline.stages.length - 1 && (
              <div className="h-px w-2 bg-border" />
            )}
          </div>
        )
      })}
    </div>
  )
}

function PipelineRow({ pipeline }: { pipeline: Pipeline }) {
  const config = statusConfig[pipeline.status]
  
  return (
    <div className="flex flex-col gap-3 border-b border-border p-4 last:border-0 hover:bg-secondary/50 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex items-start gap-3">
        <div className={`mt-0.5 flex h-8 w-8 items-center justify-center rounded ${config.bg} ${config.color}`}>
          {config.icon}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-medium">{pipeline.name}</span>
            <Badge variant="outline" className={`text-[10px] ${environmentColors[pipeline.environment]}`}>
              {pipeline.environment}
            </Badge>
          </div>
          <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <GitBranch className="h-3 w-3" />
              {pipeline.branch}
            </span>
            <span className="flex items-center gap-1">
              <GitCommit className="h-3 w-3" />
              {pipeline.commit}
            </span>
            <span className="truncate max-w-[200px]" title={pipeline.commitMessage}>
              {pipeline.commitMessage}
            </span>
          </div>
        </div>
      </div>
      
      <div className="flex flex-col items-start gap-3 lg:flex-row lg:items-center">
        <div className="overflow-x-auto">
          <PipelineStages pipeline={pipeline} />
        </div>
        
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="h-3 w-3" />
            <span>{pipeline.duration}</span>
          </div>
          
          <div className="flex items-center gap-2">
            <Avatar className="h-6 w-6">
              <AvatarFallback className="text-[10px] bg-secondary">
                {pipeline.authorAvatar}
              </AvatarFallback>
            </Avatar>
            <span className="hidden text-sm text-muted-foreground xl:inline">{pipeline.timestamp}</span>
          </div>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>
                <Play className="mr-2 h-4 w-4" />
                Restart Pipeline
              </DropdownMenuItem>
              <DropdownMenuItem>
                <AlertCircle className="mr-2 h-4 w-4" />
                View Logs
              </DropdownMenuItem>
              <DropdownMenuItem>
                <XCircle className="mr-2 h-4 w-4" />
                Cancel
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </div>
  )
}

export function PipelineList() {
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [envFilter, setEnvFilter] = useState<string>('all')
  
  const filteredPipelines = pipelines.filter(p => {
    if (statusFilter !== 'all' && p.status !== statusFilter) return false
    if (envFilter !== 'all' && p.environment !== envFilter) return false
    return true
  })
  
  return (
    <Card className="bg-card border-border">
      <CardHeader className="flex flex-col gap-4 space-y-0 pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <CardTitle className="text-lg font-medium">Recent Pipelines</CardTitle>
          <Badge variant="secondary" className="font-mono">{filteredPipelines.length}</Badge>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="h-8 w-[130px]">
              <Filter className="mr-2 h-3 w-3" />
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="success">Success</SelectItem>
              <SelectItem value="running">Running</SelectItem>
              <SelectItem value="failed">Failed</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
            </SelectContent>
          </Select>
          <Select value={envFilter} onValueChange={setEnvFilter}>
            <SelectTrigger className="h-8 w-[140px]">
              <SelectValue placeholder="Environment" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Environments</SelectItem>
              <SelectItem value="production">Production</SelectItem>
              <SelectItem value="staging">Staging</SelectItem>
              <SelectItem value="development">Development</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="sm">
            <RefreshCw className="mr-2 h-3 w-3" />
            Refresh
          </Button>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="divide-y divide-border">
          {filteredPipelines.map((pipeline) => (
            <PipelineRow key={pipeline.id} pipeline={pipeline} />
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
