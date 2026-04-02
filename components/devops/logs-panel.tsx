'use client'

import { useState } from 'react'
import { AlertCircle, AlertTriangle, Bug, Info, Search, Filter } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { recentLogs, type LogEntry } from '@/lib/devops-data'

const levelConfig: Record<LogEntry['level'], { icon: React.ReactNode; color: string; bg: string }> = {
  info: {
    icon: <Info className="h-3 w-3" />,
    color: 'text-chart-1',
    bg: 'bg-chart-1/20',
  },
  warn: {
    icon: <AlertTriangle className="h-3 w-3" />,
    color: 'text-chart-3',
    bg: 'bg-chart-3/20',
  },
  error: {
    icon: <AlertCircle className="h-3 w-3" />,
    color: 'text-chart-4',
    bg: 'bg-chart-4/20',
  },
  debug: {
    icon: <Bug className="h-3 w-3" />,
    color: 'text-muted-foreground',
    bg: 'bg-muted',
  },
}

function LogRow({ log }: { log: LogEntry }) {
  const config = levelConfig[log.level]
  
  return (
    <div className="flex items-start gap-3 py-2 px-3 hover:bg-secondary/50 font-mono text-xs">
      <span className="text-muted-foreground whitespace-nowrap">{log.timestamp}</span>
      <Badge variant="outline" className={`${config.bg} ${config.color} border-0 text-[10px] uppercase`}>
        {config.icon}
        <span className="ml-1">{log.level}</span>
      </Badge>
      <span className="text-chart-1 whitespace-nowrap">[{log.service}]</span>
      <span className="text-foreground flex-1 break-all">{log.message}</span>
    </div>
  )
}

export function LogsPanel() {
  const [search, setSearch] = useState('')
  const [levelFilter, setLevelFilter] = useState<string>('all')
  
  const filteredLogs = recentLogs.filter(log => {
    if (levelFilter !== 'all' && log.level !== levelFilter) return false
    if (search && !log.message.toLowerCase().includes(search.toLowerCase()) && 
        !log.service.toLowerCase().includes(search.toLowerCase())) return false
    return true
  })
  
  return (
    <Card className="bg-card border-border">
      <CardHeader className="flex flex-col gap-4 space-y-0 pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <CardTitle className="text-lg font-medium">Live Logs</CardTitle>
          <div className="flex h-2 w-2 animate-pulse rounded-full bg-chart-2" />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 h-3 w-3 -translate-y-1/2 text-muted-foreground" />
            <Input 
              placeholder="Search logs..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="h-8 w-48 bg-secondary pl-8 text-xs"
            />
          </div>
          <Select value={levelFilter} onValueChange={setLevelFilter}>
            <SelectTrigger className="h-8 w-[110px]">
              <Filter className="mr-2 h-3 w-3" />
              <SelectValue placeholder="Level" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Levels</SelectItem>
              <SelectItem value="error">Error</SelectItem>
              <SelectItem value="warn">Warning</SelectItem>
              <SelectItem value="info">Info</SelectItem>
              <SelectItem value="debug">Debug</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <ScrollArea className="h-[280px]">
          <div className="divide-y divide-border/50">
            {filteredLogs.map((log) => (
              <LogRow key={log.id} log={log} />
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}
