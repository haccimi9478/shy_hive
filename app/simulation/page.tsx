import { Suspense } from 'react'
import SimulationView from '@/components/Simulation/SimulationView'

function SimulationPageContent() {
  return <SimulationView />
}

export default function SimulationPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <SimulationPageContent />
    </Suspense>
  )
}