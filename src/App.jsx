import React from 'react'
import { Routes, Route } from 'react-router-dom'
import PageLayout from './components/PageLayout'
import Dashboard from './pages/Dashboard'
import AgentFleets from './pages/AgentFleets'
import DataPipelines from './pages/DataPipelines'
import Monitoring from './pages/Monitoring'
import CreateFleet from './pages/CreateFleet'

function App() {
  return (
    <PageLayout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/fleets" element={<AgentFleets />} />
        <Route path="/fleets/create" element={<CreateFleet />} />
        <Route path="/pipelines" element={<DataPipelines />} />
        <Route path="/monitoring" element={<Monitoring />} />
      </Routes>
    </PageLayout>
  )
}

export default App