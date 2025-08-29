export const mockAgents = [
  {
    id: '1',
    name: 'Data Processor Alpha',
    type: 'data_processor',
    status: 'active',
    lastUpdated: '2 mins ago',
    configuration: { batchSize: 1000, timeout: 30 }
  },
  {
    id: '2',
    name: 'Content Analyzer Beta',
    type: 'analyst',
    status: 'deploying',
    lastUpdated: '5 mins ago',
    configuration: { model: 'gpt-4', maxTokens: 2000 }
  },
  {
    id: '3',
    name: 'Document Scanner',
    type: 'data_processor',
    status: 'inactive',
    lastUpdated: '1 hour ago',
    configuration: { formats: ['pdf', 'docx'], ocr: true }
  }
]

export const mockFleets = [
  {
    id: '1',
    name: 'Financial Data Fleet',
    description: 'Processing financial documents and reports',
    agentCount: 25,
    activeAgents: 23,
    created: '2024-01-15',
    status: 'active'
  },
  {
    id: '2',
    name: 'Content Analysis Fleet',
    description: 'Analyzing social media and web content',
    agentCount: 50,
    activeAgents: 48,
    created: '2024-01-10',
    status: 'active'
  },
  {
    id: '3',
    name: 'Research Fleet',
    description: 'Academic paper processing and analysis',
    agentCount: 15,
    activeAgents: 0,
    created: '2024-01-20',
    status: 'inactive'
  }
]

export const mockPipelines = [
  {
    id: '1',
    name: 'Financial Reports Pipeline',
    description: 'Automated processing of quarterly reports',
    status: 'active',
    targetFleet: 'Financial Data Fleet',
    created: '2024-01-15',
    lastRun: '10 mins ago'
  },
  {
    id: '2',
    name: 'Social Media Ingestion',
    description: 'Real-time social media data collection',
    status: 'paused',
    targetFleet: 'Content Analysis Fleet',
    created: '2024-01-12',
    lastRun: '2 hours ago'
  },
  {
    id: '3',
    name: 'Research Paper Scanner',
    description: 'Academic database monitoring',
    status: 'error',
    targetFleet: 'Research Fleet',
    created: '2024-01-18',
    lastRun: '1 day ago'
  }
]

export const mockMetrics = {
  totalAgents: 1247,
  activeAgents: 1089,
  totalFleets: 15,
  totalPipelines: 8,
  processingRate: 15420,
  successRate: 99.2,
  avgResponseTime: 245,
  
  agentPerformance: [
    { time: '00:00', value: 95 },
    { time: '04:00', value: 97 },
    { time: '08:00', value: 99 },
    { time: '12:00', value: 96 },
    { time: '16:00', value: 98 },
    { time: '20:00', value: 94 }
  ],
  
  throughput: [
    { time: '00:00', value: 12000 },
    { time: '04:00', value: 15000 },
    { time: '08:00', value: 18000 },
    { time: '12:00', value: 22000 },
    { time: '16:00', value: 19000 },
    { time: '20:00', value: 16000 }
  ]
}