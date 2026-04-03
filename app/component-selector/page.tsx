'use client'

import { Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import ComponentSelector from '@/components/Assembly/ComponentSelector'

function ComponentSelectorContent() {
  const searchParams = useSearchParams()
  const type = (searchParams.get('type') || 'frame') as 'frame' | 'propeller' | 'motor' | 'battery' | 'sensor' | 'camera'

  const titles: Record<string, string> = {
    frame: '选择机架',
    propeller: '选择螺旋桨',
    motor: '选择电机',
    battery: '选择电池',
    sensor: '选择传感器',
    camera: '选择相机',
  }

  return <ComponentSelector type={type} title={titles[type] || '选择组件'} />
}

export default function ComponentSelectorPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ComponentSelectorContent />
    </Suspense>
  )
}

