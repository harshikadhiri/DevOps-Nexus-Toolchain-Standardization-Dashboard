'use client'

import { useState } from 'react'
import { Header } from '@/components/devops/header'
import { MetricsOverview } from '@/components/devops/metrics-overview'
import { PipelineList } from '@/components/devops/pipeline-list'
import { ServicesGrid } from '@/components/devops/services-grid'
import { RequestsChart, DeploymentsChart, LatencyChart } from '@/components/devops/observability-charts'
import { LogsPanel } from '@/components/devops/logs-panel'
import { ToolchainOverview } from '@/components/devops/toolchain-overview'
import { EnvironmentStatus } from '@/components/devops/environment-status'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { GitBranch, Layers, Activity, Settings2 } from 'lucide-react'

export default function DevOpsDashboard() {
  const [activeTab, setActiveTab] = useState('pipelines')

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="p-4 lg:p-6">
        <div className="mx-auto max-w-[1600px] space-y-6">
          {/* Metrics Overview */}
          <MetricsOverview />
          
          {/* Main Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="bg-secondary">
              <TabsTrigger value="pipelines" className="gap-2">
                <GitBranch className="h-4 w-4" />
                <span className="hidden sm:inline">Pipelines</span>
              </TabsTrigger>
              <TabsTrigger value="services" className="gap-2">
                <Layers className="h-4 w-4" />
                <span className="hidden sm:inline">Services</span>
              </TabsTrigger>
              <TabsTrigger value="observability" className="gap-2">
                <Activity className="h-4 w-4" />
                <span className="hidden sm:inline">Observability</span>
              </TabsTrigger>
              <TabsTrigger value="toolchain" className="gap-2">
                <Settings2 className="h-4 w-4" />
                <span className="hidden sm:inline">Toolchain</span>
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="pipelines" className="space-y-6">
              <EnvironmentStatus />
              <PipelineList />
            </TabsContent>
            
            <TabsContent value="services" className="space-y-6">
              <ServicesGrid />
              <div className="grid gap-6 lg:grid-cols-2">
                <RequestsChart />
                <LatencyChart />
              </div>
            </TabsContent>
            
            <TabsContent value="observability" className="space-y-6">
              <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
                <RequestsChart />
                <DeploymentsChart />
                <LatencyChart />
              </div>
              <LogsPanel />
            </TabsContent>
            
            <TabsContent value="toolchain" className="space-y-6">
              <ToolchainOverview />
              <div className="grid gap-6 lg:grid-cols-2">
                <DeploymentsChart />
                <LogsPanel />
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  )
}
