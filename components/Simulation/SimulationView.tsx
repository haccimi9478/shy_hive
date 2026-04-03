'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useRouter, useSearchParams } from 'next/navigation'
import { ChevronLeft, Play, Pause, RotateCcw, Battery, Wind, Mountain, Building2, Zap } from 'lucide-react'

interface Environment {
  id: string
  name: string
  nameEn: string
  description: string
  windSpeed: string
  difficulty: string
  difficultyColor: string
  gradient: string
}

const environments: Environment[] = [
  {
    id: 'urban',
    name: '城市峡谷',
    nameEn: 'UrbanCanyon',
    description: '在高楼林立的密集区域飞行,信号干扰强',
    windSpeed: '阵风15km/h',
    difficulty: '困难',
    difficultyColor: '#793436',
    gradient: 'linear-gradient(154deg, rgba(57, 154, 240, 1) 6%, rgba(0, 0, 0, 0) 100%), linear-gradient(1deg, rgba(34, 41, 55, 0.54) 48%, rgba(48, 61, 87, 1) 94%), linear-gradient(0deg, rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0) 32%)',
  },
  {
    id: 'cyber',
    name: '赛博夜航',
    nameEn: 'CyberCity',
    description: '低光照环境,测试传感器灵敏度',
    windSpeed: '微风5km/h',
    difficulty: '简单',
    difficultyColor: '#356748',
    gradient: 'linear-gradient(154deg, rgba(169, 51, 0, 1) 4%, rgba(0, 0, 0, 0) 100%), linear-gradient(4deg, rgba(34, 41, 55, 0.54) 6%, rgba(120, 73, 230, 0.5) 100%), linear-gradient(0deg, rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0) 32%)',
  },
  {
    id: 'alpine',
    name: '高山之巅',
    nameEn: 'Alpine Peaks',
    description: '高海拔稀薄空气环境,伴有上升气流',
    windSpeed: '恒定25km/h',
    difficulty: '中等',
    difficultyColor: '#786432',
    gradient: 'linear-gradient(162deg, rgba(38, 71, 19, 1) 23%, rgba(0, 0, 0, 0) 100%), linear-gradient(13deg, rgba(38, 78, 61, 0.12) 48%, rgba(53, 81, 69, 1) 100%), linear-gradient(0deg, rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0) 32%)',
  },
]

interface FlightData {
  altitude: number
  speed: number
  battery: number
  signal: number
  temperature: number
  windEffect: number
  stability: number
}

interface SimulationState {
  isSimulating: boolean
  startTime: number | null
  faults: string[]
  score: number
}

export default function SimulationView() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const selectedEnvId = searchParams?.get('env') || 'urban'

  const [isSimulating, setIsSimulating] = useState(false)
  const [simulationState, setSimulationState] = useState<SimulationState>({
    isSimulating: false,
    startTime: null,
    faults: [],
    score: 100
  })
  const [flightData, setFlightData] = useState<FlightData>({
    altitude: 0,
    speed: 0,
    battery: 100,
    signal: 100,
    temperature: 25,
    windEffect: 0,
    stability: 100
  })

  const selectedEnvironment = environments.find(env => env.id === selectedEnvId) || environments[0]

  // 模拟飞行数据更新
  useEffect(() => {
    if (!isSimulating) return

    const interval = setInterval(() => {
      setFlightData(prev => {
        const env = selectedEnvironment

        // 环境影响计算
        const windSpeed = parseFloat(env.windSpeed.split('km/h')[0]) || 0
        const difficultyMultiplier = env.difficulty === '困难' ? 1.5 : env.difficulty === '中等' ? 1.2 : 1.0

        // 风力影响
        const windEffect = (Math.random() - 0.5) * windSpeed * 0.1
        const stabilityLoss = Math.abs(windEffect) * difficultyMultiplier

        // 信号干扰（城市环境更严重）
        const signalLoss = env.id === 'urban' ? Math.random() * 5 : Math.random() * 2

        // 温度变化（高山环境更冷）
        const tempChange = env.id === 'alpine' ? (Math.random() - 0.6) * 2 : (Math.random() - 0.5) * 1

        // 随机故障
        const randomFault = Math.random()
        let newFaults = [...simulationState.faults]

        if (randomFault < 0.01 && !newFaults.includes('电机过热')) {
          newFaults.push('电机过热')
        } else if (randomFault < 0.02 && !newFaults.includes('信号干扰')) {
          newFaults.push('信号干扰')
        }

        // 更新分数
        const faultPenalty = newFaults.length * 10
        const stabilityPenalty = Math.max(0, 100 - prev.stability) * 0.5

        setSimulationState(prevState => ({
          ...prevState,
          faults: newFaults,
          score: Math.max(0, 100 - faultPenalty - stabilityPenalty)
        }))

        return {
          altitude: Math.min(prev.altitude + Math.random() * 5 - windEffect, 500),
          speed: Math.max(0, prev.speed + (Math.random() - 0.5) * 10 - windEffect * 2),
          battery: Math.max(0, prev.battery - Math.random() * 0.8 * difficultyMultiplier),
          signal: Math.max(0, Math.min(100, prev.signal - signalLoss + Math.random() * 2)),
          temperature: prev.temperature + tempChange,
          windEffect: windEffect,
          stability: Math.max(0, prev.stability - stabilityLoss + Math.random() * 2)
        }
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [isSimulating, selectedEnvironment, simulationState.faults])

  const handleStartSimulation = () => {
    setIsSimulating(true)
    setSimulationState(prev => ({
      ...prev,
      isSimulating: true,
      startTime: Date.now(),
      faults: [],
      score: 100
    }))
  }

  const handleStopSimulation = () => {
    setIsSimulating(false)
    setSimulationState(prev => ({
      ...prev,
      isSimulating: false
    }))
  }

  const handleReset = () => {
    setIsSimulating(false)
    setFlightData({
      altitude: 0,
      speed: 0,
      battery: 100,
      signal: 100,
      temperature: 25,
      windEffect: 0,
      stability: 100
    })
    setSimulationState({
      isSimulating: false,
      startTime: null,
      faults: [],
      score: 100
    })
  }

  const getEnvironmentIcon = (id: string) => {
    switch (id) {
      case 'urban': return <Building2 className="w-6 h-6" />
      case 'cyber': return <Zap className="w-6 h-6" />
      case 'alpine': return <Mountain className="w-6 h-6" />
      default: return <Building2 className="w-6 h-6" />
    }
  }

  return (
    <div className="bg-black relative overflow-hidden w-[393px] h-[852px] mx-auto">
      {/* 状态栏占位 */}
      <div className="absolute top-0 left-0 w-full h-[44px]" />

      {/* 返回按钮 */}
      <motion.button
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => router.push('/environment')}
        className="absolute top-[50px] left-[20px] z-10 p-2 rounded-full bg-white/10 backdrop-blur-sm"
      >
        <ChevronLeft className="w-5 h-5 text-white" />
      </motion.button>

      {/* 标题区域 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="absolute top-[61.49px] left-[60px]"
      >
        <div className="flex items-center gap-2 mb-2">
          {getEnvironmentIcon(selectedEnvironment.id)}
          <h1
            className="text-white"
            style={{
              fontFamily: 'PingFang SC',
              fontWeight: 500,
              fontSize: '20px',
              lineHeight: '28px',
            }}
          >
            {selectedEnvironment.name}
          </h1>
        </div>
        <p
          className="text-gray-400 text-sm"
          style={{
            fontFamily: 'PingFang SC',
            fontWeight: 400,
            fontSize: '12px',
            lineHeight: '16px',
          }}
        >
          {selectedEnvironment.description}
        </p>
      </motion.div>

      {/* 环境背景 */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="absolute inset-0"
        style={{
          background: selectedEnvironment.gradient,
        }}
      />

      {/* 飞行可视化区域 */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.6 }}
        className="absolute top-[150px] left-[20px] right-[20px] h-[300px] bg-black/20 backdrop-blur-sm rounded-2xl border border-white/10"
      >
        <div className="p-6 h-full flex flex-col items-center justify-center">
          <motion.div
            animate={isSimulating ? {
              y: [0, -20, 0],
              rotate: [0, 5, -5, 0]
            } : {}}
            transition={{
              duration: 2,
              repeat: isSimulating ? Infinity : 0,
              ease: "easeInOut"
            }}
            className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mb-4"
          >
            <div className="w-8 h-8 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full flex items-center justify-center">
              <div className="w-3 h-3 bg-white rounded-full"></div>
            </div>
          </motion.div>

          <motion.p
            animate={{ opacity: isSimulating ? [0.5, 1, 0.5] : 0.5 }}
            transition={{ duration: 1, repeat: isSimulating ? Infinity : 0 }}
            className="text-white/70 text-sm"
          >
            {isSimulating ? '飞行中...' : '准备就绪'}
          </motion.p>
        </div>
      </motion.div>

      {/* 飞行数据面板 */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="absolute top-[480px] left-[20px] right-[20px]"
      >
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="bg-black/20 backdrop-blur-sm rounded-xl p-4 border border-white/10">
            <div className="flex items-center gap-2 mb-2">
              <Mountain className="w-4 h-4 text-blue-400" />
              <span className="text-white/70 text-xs">高度</span>
            </div>
            <div className="text-white text-lg font-semibold">{flightData.altitude.toFixed(0)}m</div>
          </div>

          <div className="bg-black/20 backdrop-blur-sm rounded-xl p-4 border border-white/10">
            <div className="flex items-center gap-2 mb-2">
              <Wind className="w-4 h-4 text-green-400" />
              <span className="text-white/70 text-xs">速度</span>
            </div>
            <div className="text-white text-lg font-semibold">{flightData.speed.toFixed(1)}km/h</div>
          </div>

          <div className="bg-black/20 backdrop-blur-sm rounded-xl p-4 border border-white/10">
            <div className="flex items-center gap-2 mb-2">
              <Battery className="w-4 h-4 text-yellow-400" />
              <span className="text-white/70 text-xs">电池</span>
            </div>
            <div className="text-white text-lg font-semibold">{flightData.battery.toFixed(0)}%</div>
          </div>

          <div className="bg-black/20 backdrop-blur-sm rounded-xl p-4 border border-white/10">
            <div className="flex items-center gap-2 mb-2">
              <Zap className="w-4 h-4 text-purple-400" />
              <span className="text-white/70 text-xs">信号</span>
            </div>
            <div className="text-white text-lg font-semibold">{flightData.signal.toFixed(0)}%</div>
          </div>

          <div className="bg-black/20 backdrop-blur-sm rounded-xl p-4 border border-white/10">
            <div className="flex items-center gap-2 mb-2">
              <Wind className="w-4 h-4 text-cyan-400" />
              <span className="text-white/70 text-xs">风力影响</span>
            </div>
            <div className="text-white text-lg font-semibold">{flightData.windEffect.toFixed(1)}m/s</div>
          </div>

          <div className="bg-black/20 backdrop-blur-sm rounded-xl p-4 border border-white/10">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-4 h-4 rounded-full bg-gradient-to-r from-green-400 to-red-400" />
              <span className="text-white/70 text-xs">稳定性</span>
            </div>
            <div className="text-white text-lg font-semibold">{flightData.stability.toFixed(0)}%</div>
          </div>
        </div>

        {/* 故障和分数显示 */}
        {simulationState.faults.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-4 p-4 bg-red-500/20 backdrop-blur-sm rounded-xl border border-red-500/30"
          >
            <div className="flex items-center gap-2 mb-2">
              <div className="w-4 h-4 rounded-full bg-red-500" />
              <span className="text-red-400 text-sm font-semibold">系统故障</span>
            </div>
            <div className="space-y-1">
              {simulationState.faults.map((fault, index) => (
                <div key={index} className="text-red-300 text-xs">• {fault}</div>
              ))}
            </div>
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 bg-black/20 backdrop-blur-sm rounded-xl border border-white/10"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-gradient-to-r from-yellow-400 to-orange-400" />
              <span className="text-white/70 text-sm">飞行分数</span>
            </div>
            <div className="text-white text-xl font-bold">{simulationState.score.toFixed(0)}</div>
          </div>
        </motion.div>
      </motion.div>

      {/* 控制面板 */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        className="absolute bottom-[100px] left-[20px] right-[20px]"
      >
        <div className="flex gap-4">
          {!isSimulating ? (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleStartSimulation}
              className="flex-1 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full py-4 flex items-center justify-center gap-2"
            >
              <Play className="w-5 h-5" />
              <span className="text-white font-semibold">开始仿真</span>
            </motion.button>
          ) : (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleStopSimulation}
              className="flex-1 bg-red-500 rounded-full py-4 flex items-center justify-center gap-2"
            >
              <Pause className="w-5 h-5" />
              <span className="text-white font-semibold">停止仿真</span>
            </motion.button>
          )}

          {!isSimulating && simulationState.startTime && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                const params = new URLSearchParams({
                  env: selectedEnvId,
                  score: simulationState.score.toString(),
                  faults: simulationState.faults.join(','),
                  stability: flightData.stability.toString()
                })
                router.push(`/ai-evaluation?${params.toString()}`)
              }}
              className="flex-1 bg-gradient-to-r from-green-500 to-blue-500 rounded-full py-4 flex items-center justify-center gap-2"
            >
              <div className="w-5 h-5 rounded-full bg-white" />
              <span className="text-white font-semibold">完成仿真</span>
            </motion.button>
          )}

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleReset}
            className="bg-white/10 backdrop-blur-sm rounded-full p-4 border border-white/20"
          >
            <RotateCcw className="w-5 h-5 text-white" />
          </motion.button>
        </div>
      </motion.div>

      {/* 底部装饰 */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-0 left-0 w-full h-[100px] bg-gradient-to-t from-black/50 to-transparent"
      />
    </div>
  )
}