export type PipelineStatus = 'success' | 'running' | 'failed' | 'pending' | 'cancelled'
export type Environment = 'development' | 'staging' | 'production'

export interface Pipeline {
  id: string
  name: string
  branch: string
  commit: string
  commitMessage: string
  status: PipelineStatus
  environment: Environment
  duration: string
  timestamp: string
  author: string
  authorAvatar: string
  stages: PipelineStage[]
}

export interface PipelineStage {
  name: string
  status: PipelineStatus
  duration?: string
}

export interface Microservice {
  id: string
  name: string
  status: 'healthy' | 'degraded' | 'down' | 'deploying'
  version: string
  instances: number
  cpu: number
  memory: number
  requests: number
  errors: number
  latency: number
  environment: Environment
}

export interface Metric {
  name: string
  value: number
  unit: string
  change: number
  trend: 'up' | 'down' | 'stable'
}

export interface LogEntry {
  id: string
  timestamp: string
  level: 'info' | 'warn' | 'error' | 'debug'
  service: string
  message: string
}

// Mock Data
export const pipelines: Pipeline[] = [
  {
    id: 'pl-001',
    name: 'api-gateway',
    branch: 'main',
    commit: 'a3f8c2d',
    commitMessage: 'feat: add rate limiting middleware',
    status: 'success',
    environment: 'production',
    duration: '4m 23s',
    timestamp: '2m ago',
    author: 'Sarah Chen',
    authorAvatar: 'SC',
    stages: [
      { name: 'Build', status: 'success', duration: '1m 12s' },
      { name: 'Test', status: 'success', duration: '2m 05s' },
      { name: 'Security', status: 'success', duration: '45s' },
      { name: 'Deploy', status: 'success', duration: '21s' },
    ],
  },
  {
    id: 'pl-002',
    name: 'user-service',
    branch: 'feature/oauth-integration',
    commit: 'b7e9d1a',
    commitMessage: 'refactor: migrate to OAuth 2.0',
    status: 'running',
    environment: 'staging',
    duration: '2m 15s',
    timestamp: '5m ago',
    author: 'Alex Kumar',
    authorAvatar: 'AK',
    stages: [
      { name: 'Build', status: 'success', duration: '58s' },
      { name: 'Test', status: 'running' },
      { name: 'Security', status: 'pending' },
      { name: 'Deploy', status: 'pending' },
    ],
  },
  {
    id: 'pl-003',
    name: 'recommendation-engine',
    branch: 'main',
    commit: 'c4d5e6f',
    commitMessage: 'fix: memory leak in batch processor',
    status: 'failed',
    environment: 'staging',
    duration: '3m 45s',
    timestamp: '12m ago',
    author: 'Maria Garcia',
    authorAvatar: 'MG',
    stages: [
      { name: 'Build', status: 'success', duration: '1m 30s' },
      { name: 'Test', status: 'failed', duration: '2m 15s' },
      { name: 'Security', status: 'cancelled' },
      { name: 'Deploy', status: 'cancelled' },
    ],
  },
  {
    id: 'pl-004',
    name: 'content-delivery',
    branch: 'release/v2.4.0',
    commit: 'd8f2g3h',
    commitMessage: 'release: version 2.4.0',
    status: 'success',
    environment: 'production',
    duration: '5m 12s',
    timestamp: '25m ago',
    author: 'James Wilson',
    authorAvatar: 'JW',
    stages: [
      { name: 'Build', status: 'success', duration: '1m 45s' },
      { name: 'Test', status: 'success', duration: '2m 30s' },
      { name: 'Security', status: 'success', duration: '35s' },
      { name: 'Deploy', status: 'success', duration: '22s' },
    ],
  },
  {
    id: 'pl-005',
    name: 'billing-service',
    branch: 'hotfix/payment-retry',
    commit: 'e9a1b2c',
    commitMessage: 'hotfix: payment retry logic',
    status: 'pending',
    environment: 'development',
    duration: '-',
    timestamp: '1m ago',
    author: 'Emily Davis',
    authorAvatar: 'ED',
    stages: [
      { name: 'Build', status: 'pending' },
      { name: 'Test', status: 'pending' },
      { name: 'Security', status: 'pending' },
      { name: 'Deploy', status: 'pending' },
    ],
  },
  {
    id: 'pl-006',
    name: 'analytics-service',
    branch: 'main',
    commit: 'f3g4h5i',
    commitMessage: 'perf: optimize query performance',
    status: 'success',
    environment: 'production',
    duration: '3m 58s',
    timestamp: '45m ago',
    author: 'David Park',
    authorAvatar: 'DP',
    stages: [
      { name: 'Build', status: 'success', duration: '1m 10s' },
      { name: 'Test', status: 'success', duration: '1m 55s' },
      { name: 'Security', status: 'success', duration: '28s' },
      { name: 'Deploy', status: 'success', duration: '25s' },
    ],
  },
]

export const microservices: Microservice[] = [
  {
    id: 'ms-001',
    name: 'api-gateway',
    status: 'healthy',
    version: 'v3.2.1',
    instances: 8,
    cpu: 42,
    memory: 68,
    requests: 125000,
    errors: 12,
    latency: 45,
    environment: 'production',
  },
  {
    id: 'ms-002',
    name: 'user-service',
    status: 'healthy',
    version: 'v2.8.0',
    instances: 5,
    cpu: 35,
    memory: 52,
    requests: 45000,
    errors: 3,
    latency: 28,
    environment: 'production',
  },
  {
    id: 'ms-003',
    name: 'content-delivery',
    status: 'healthy',
    version: 'v2.4.0',
    instances: 12,
    cpu: 78,
    memory: 85,
    requests: 890000,
    errors: 45,
    latency: 12,
    environment: 'production',
  },
  {
    id: 'ms-004',
    name: 'recommendation-engine',
    status: 'degraded',
    version: 'v1.9.2',
    instances: 6,
    cpu: 92,
    memory: 88,
    requests: 67000,
    errors: 234,
    latency: 156,
    environment: 'production',
  },
  {
    id: 'ms-005',
    name: 'billing-service',
    status: 'healthy',
    version: 'v4.1.0',
    instances: 4,
    cpu: 28,
    memory: 45,
    requests: 12000,
    errors: 0,
    latency: 89,
    environment: 'production',
  },
  {
    id: 'ms-006',
    name: 'analytics-service',
    status: 'deploying',
    version: 'v2.0.1',
    instances: 3,
    cpu: 55,
    memory: 62,
    requests: 34000,
    errors: 8,
    latency: 67,
    environment: 'production',
  },
  {
    id: 'ms-007',
    name: 'notification-service',
    status: 'healthy',
    version: 'v1.5.3',
    instances: 3,
    cpu: 22,
    memory: 38,
    requests: 28000,
    errors: 2,
    latency: 34,
    environment: 'production',
  },
  {
    id: 'ms-008',
    name: 'search-service',
    status: 'down',
    version: 'v3.0.0',
    instances: 0,
    cpu: 0,
    memory: 0,
    requests: 0,
    errors: 0,
    latency: 0,
    environment: 'production',
  },
]

export const metrics: Metric[] = [
  { name: 'Deployments Today', value: 47, unit: '', change: 12, trend: 'up' },
  { name: 'Success Rate', value: 98.5, unit: '%', change: 0.3, trend: 'up' },
  { name: 'Avg Build Time', value: 3.2, unit: 'min', change: -0.4, trend: 'down' },
  { name: 'Active Pipelines', value: 12, unit: '', change: 3, trend: 'up' },
]

export const recentLogs: LogEntry[] = [
  { id: 'log-001', timestamp: '14:32:15', level: 'info', service: 'api-gateway', message: 'Health check passed for all instances' },
  { id: 'log-002', timestamp: '14:32:10', level: 'warn', service: 'recommendation-engine', message: 'High memory usage detected: 88%' },
  { id: 'log-003', timestamp: '14:31:58', level: 'error', service: 'search-service', message: 'Connection timeout to elasticsearch cluster' },
  { id: 'log-004', timestamp: '14:31:45', level: 'info', service: 'user-service', message: 'Deployment completed successfully' },
  { id: 'log-005', timestamp: '14:31:32', level: 'debug', service: 'billing-service', message: 'Cache refresh triggered' },
  { id: 'log-006', timestamp: '14:31:20', level: 'info', service: 'content-delivery', message: 'CDN cache invalidated for region: us-east-1' },
  { id: 'log-007', timestamp: '14:31:05', level: 'warn', service: 'analytics-service', message: 'Queue depth exceeding threshold' },
  { id: 'log-008', timestamp: '14:30:55', level: 'info', service: 'notification-service', message: 'Email batch processed: 5,234 messages' },
]

export const requestsData = [
  { time: '00:00', requests: 45000, errors: 120 },
  { time: '02:00', requests: 32000, errors: 85 },
  { time: '04:00', requests: 28000, errors: 65 },
  { time: '06:00', requests: 42000, errors: 95 },
  { time: '08:00', requests: 78000, errors: 180 },
  { time: '10:00', requests: 125000, errors: 320 },
  { time: '12:00', requests: 145000, errors: 380 },
  { time: '14:00', requests: 138000, errors: 290 },
  { time: '16:00', requests: 152000, errors: 410 },
  { time: '18:00', requests: 168000, errors: 450 },
  { time: '20:00', requests: 142000, errors: 320 },
  { time: '22:00', requests: 98000, errors: 210 },
]

export const deploymentData = [
  { day: 'Mon', deployments: 42, rollbacks: 2 },
  { day: 'Tue', deployments: 38, rollbacks: 1 },
  { day: 'Wed', deployments: 55, rollbacks: 3 },
  { day: 'Thu', deployments: 47, rollbacks: 0 },
  { day: 'Fri', deployments: 62, rollbacks: 4 },
  { day: 'Sat', deployments: 18, rollbacks: 0 },
  { day: 'Sun', deployments: 12, rollbacks: 1 },
]
