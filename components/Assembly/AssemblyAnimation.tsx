'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useRouter, usePathname } from 'next/navigation'
import { ChevronRight, ChevronLeft, Activity, RotateCcw } from 'lucide-react'
import Image from 'next/image'

interface Component {
  id: string
  name: string
  icon: string
  selected: boolean
  type: string
}

const components: Component[] = [
  { id: 'frame', name: '机架', icon: '/assets/materials/assembly/Group 36.svg', selected: true, type: 'Racing' },
  { id: 'propeller', name: '螺旋桨', icon: '/assets/materials/assembly/Group 66.svg', selected: false, type: 'Racing' },
  { id: 'motor', name: '电机', icon: '/assets/materials/assembly/Group 40.svg', selected: false, type: 'Racing' },
  { id: 'battery', name: '电池', icon: '/assets/materials/assembly/Group 45.svg', selected: false, type: 'Long-range' },
  { id: 'sensor', name: '传感器', icon: '/assets/materials/assembly/Group 67.svg', selected: false, type: 'Precision' },
  { id: 'camera', name: '相机', icon: '/assets/materials/assembly/Group 37.svg', selected: false, type: 'Filming' },
]

export default function AssemblyAnimation() {
  const router = useRouter()
  const pathname = usePathname()
  const [selectedComponents, setSelectedComponents] = useState<string[]>(() => {
    // 从 localStorage 读取已选择的组件，默认包含机架
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('selectedComponents')
      const parsed = saved ? JSON.parse(saved) : null
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed
      }
    }
    return ['frame']
  })
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [currentStep, setCurrentStep] = useState(0)
  const [isAssembling, setIsAssembling] = useState(false)
  const [showAssemblyComplete, setShowAssemblyComplete] = useState(false)

  // 监听组件选择变化，保存到 localStorage
  useEffect(() => {
    localStorage.setItem('selectedComponents', JSON.stringify(selectedComponents))
  }, [selectedComponents])

  useEffect(() => {
    if (typeof window === 'undefined') return
    const saved = localStorage.getItem('selectedComponents')
    if (saved) {
      const parsed = JSON.parse(saved)
      if (Array.isArray(parsed) && parsed.length > 0) {
        setSelectedComponents(parsed)
      }
    }
  }, [pathname])

  const handleComponentClick = (id: string) => {
    // 导航到组件选择页面
    const typeMap: Record<string, string> = {
      frame: 'frame',
      propeller: 'propeller',
      motor: 'motor',
      battery: 'battery',
      sensor: 'sensor',
      camera: 'camera',
    }
    // 保存当前选择状态，以便返回时恢复
    router.push(`/component-selector?type=${typeMap[id]}`)
  }

  const handleStartAssembly = () => {
    if (selectedCount !== 6) return
    
    setIsAssembling(true)
    setShowAssemblyComplete(false)
    setCurrentStep(0)
    
    // 模拟装配过程
    const interval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev >= selectedComponents.length - 1) {
          clearInterval(interval)
          setIsAssembling(false)
          setShowAssemblyComplete(true)
          setIsAnalyzing(true)
          setTimeout(() => {
            setIsAnalyzing(false)
          }, 2000)
          return prev
        }
        return prev + 1
      })
    }, 1500)
  }

  const handleReset = () => {
    setIsAssembling(false)
    setCurrentStep(0)
    setIsAnalyzing(false)
    setShowAssemblyComplete(false)
    setSelectedComponents([])
    localStorage.removeItem('selectedComponents')
  }

  const handleNext = () => {
    router.push('/environment')
  }

  const selectedCount = selectedComponents.length
  const isAssemblyReady = selectedCount === 6 && !isAssembling
  const isAssemblyCompleted = showAssemblyComplete && !isAnalyzing

  const isSelected = (id: string) => selectedComponents.includes(id)

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.2 }}
      className="bg-black relative overflow-hidden w-[393px] h-[852px] mx-auto"
    >
      {/* 状态栏占位 */}
      <div className="absolute top-0 left-0 w-full h-[44px]" />

      {/* 标题区域 */}
      <div className="absolute top-[61.49px] left-[27.2px]">
        <h1
          className="text-white"
          style={{
            fontFamily: 'PingFang SC',
            fontWeight: 500,
            fontSize: '24px',
            lineHeight: '33.6px',
            letterSpacing: '-1.25%',
          }}
        >
          组件装配
        </h1>
        <p
          className="text-gray mt-2"
          style={{
            fontFamily: 'PingFang SC',
            fontWeight: 400,
            fontSize: '10px',
            lineHeight: '14px',
            letterSpacing: '-3%',
          }}
        >
          定制你的飞行器
        </p>
      </div>

      {/* 进度显示 */}
      <div className="absolute top-[77.49px] right-[30.14px]">
        <div
          className="text-gray text-right"
          style={{
            fontFamily: 'PingFang SC',
            fontWeight: 600,
            fontSize: '14px',
            lineHeight: '19.6px',
          }}
        >
          {selectedCount}/6
        </div>
      </div>

      {/* 3D 预览区域 - Group 20 - Ellipse 67 */}
      <div className="absolute top-[205.22px] left-[35.57px] w-[321.87px] h-[407.19px] flex items-center justify-center pointer-events-none z-0">
        <div className="relative w-[365.02px] h-[365.02px] rounded-full">
          {/* Group 20.svg - 底层背景 */}
          <div className="absolute inset-0 flex items-center justify-center" style={{ zIndex: 0 }}>
            <Image
              src="/assets/materials/assembly/Group 20.svg"
              alt="Drone Preview Background"
              width={321.87}
              height={407.19}
              priority
              className="w-full h-full object-contain"
            />
          </div>

          {/* 中心预览内容 */}
          <div className="absolute inset-0 flex items-center justify-center z-10">
            <AnimatePresence mode="wait">
              {isAssembling && currentStep < selectedComponents.length ? (
                <motion.div
                  key={selectedComponents[currentStep]}
                  initial={{ opacity: 0, scale: 0, rotate: -180 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, scale: 0, rotate: 180 }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                  className="w-32 h-32 flex items-center justify-center"
                >
                  <Image
                    src={components.find((c) => c.id === selectedComponents[currentStep])?.icon || ''}
                    alt={components.find((c) => c.id === selectedComponents[currentStep])?.name || ''}
                    width={128}
                    height={128}
                    className="w-full h-full object-contain"
                  />
                </motion.div>
              ) : showAssemblyComplete ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5, type: 'spring', stiffness: 200 }}
                  className="text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.7, type: 'spring', stiffness: 200 }}
                    className="w-32 h-32 mb-4 flex items-center justify-center"
                  >
                    <div className="text-6xl">✓</div>
                  </motion.div>
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.9 }}
                    className="text-white text-2xl font-bold"
                    style={{ fontFamily: 'PingFang SC' }}
                  >
                    装配完成！
                  </motion.div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* 组件选择区域 - Group 46 */}
      {/* 根据 Figma: Group 46 位置 x: 58.57, y: 129.9 */}
      
      {/* 螺旋桨 - Group 66 */}
      {/* 绝对位置: x: 58.57 (Group 46.x + Group 41.x + Group 66.x), y: 181.38 (Group 46.y + Group 41.y + Group 66.y) */}
      <motion.button
        onClick={() => handleComponentClick('propeller')}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={`absolute transition-all duration-300 z-20 ${isSelected('propeller') ? 'ring-2 ring-purple-500 rounded-lg' : ''}`}
        style={{
          left: '58.57px',
          top: '181.38px',
          width: '54.29px',
          height: '54.29px',
        }}
      >
        {/* Group 66.svg - 整体使用，尺寸 54.29×54.29 */}
        <motion.div
          className="absolute flex items-center justify-center"
          style={{
            left: '0px',
            top: '0px',
            width: '54.29px',
            height: '54.29px',
          }}
          animate={{
            rotate: isAssembling && selectedComponents[currentStep] === 'propeller' ? 360 : 0,
          }}
          transition={isAssembling && selectedComponents[currentStep] === 'propeller' ? { duration: 2, repeat: Infinity, ease: 'linear' } : { duration: 0 }}
        >
          <Image
            src="/assets/materials/assembly/Group 66.svg"
            alt="螺旋桨"
            width={54.29}
            height={54.29}
            className="w-full h-full object-contain"
          />
        </motion.div>
      </motion.button>

      {/* 电机 - Group 40 */}
      {/* 绝对位置: x: 280.14 (Group 46.x + Group 41.x + Group 40.x), y: 181.38 (Group 46.y + Group 41.y + Group 40.y) */}
      <motion.button
        onClick={() => handleComponentClick('motor')}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={`absolute transition-all duration-300 z-20 ${isSelected('motor') ? 'ring-2 ring-purple-500 rounded-lg' : ''}`}
        style={{
          left: '280.14px',
          top: '181.38px',
          width: '54.29px',
          height: '54.29px',
        }}
      >
        {/* Group 40.svg - 整体使用，尺寸 54.29×54.29 */}
        <motion.div
          className="absolute flex items-center justify-center"
          style={{
            left: '0px',
            top: '0px',
            width: '54.29px',
            height: '54.29px',
          }}
          animate={{ rotate: isAssembling && selectedComponents[currentStep] === 'motor' ? 360 : 0 }}
          transition={isAssembling && selectedComponents[currentStep] === 'motor' ? { duration: 2, repeat: Infinity, ease: 'linear' } : { duration: 0 }}
        >
          <Image
            src="/assets/materials/assembly/Group 40.svg"
            alt="电机"
            width={54.29}
            height={54.29}
            className="w-full h-full object-contain"
          />
        </motion.div>
      </motion.button>

      {/* 电池 - Group 45 */}
      {/* 绝对位置: x: 58.57 (Group 46.x + Group 44.x + Group 45.x), y: 543.92 (Group 46.y + Group 44.y + Group 45.y) */}
      <motion.button
        onClick={() => handleComponentClick('battery')}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={`absolute transition-all duration-300 ${isSelected('battery') ? 'ring-2 ring-purple-500 rounded-lg' : ''}`}
        style={{
          left: '58.57px',
          top: '543.92px',
          width: '54.29px',
          height: '54.29px',
        }}
      >
        {/* Group 45.svg - 整体使用，尺寸 54.29×54.29 */}
        <motion.div
          className="absolute flex items-center justify-center"
          style={{
            left: '0px',
            top: '0px',
            width: '54.29px',
            height: '54.29px',
          }}
          animate={{ rotate: isSelected('battery') ? [0, 7, -7, 0] : 0 }}
          transition={{ duration: 1.5, repeat: isSelected('battery') ? Infinity : 0, ease: 'easeInOut' }}
        >
          <Image
            src="/assets/materials/assembly/Group 45.svg"
            alt="电池"
            width={54.29}
            height={54.29}
            className="w-full h-full object-contain"
          />
        </motion.div>
      </motion.button>

      {/* 传感器 - Group 67 */}
      {/* 绝对位置: x: 280.14 (Group 46.x + Group 44.x + Group 67.x), y: 543.92 (Group 46.y + Group 44.y + Group 67.y) */}
      <motion.button
        onClick={() => handleComponentClick('sensor')}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={`absolute transition-all duration-300 ${isSelected('sensor') ? 'ring-2 ring-purple-500 rounded-lg' : ''}`}
        style={{
          left: '280.14px',
          top: '543.92px',
          width: '54.29px',
          height: '54.29px',
        }}
      >
        {/* Group 67.svg - 整体使用，尺寸 54.29×54.29 */}
        <motion.div
          className="absolute flex items-center justify-center"
          style={{
            left: '0px',
            top: '0px',
            width: '54.29px',
            height: '54.29px',
          }}
          animate={{ rotate: isSelected('sensor') ? [0, 4, -4, 0] : 0 }}
          transition={{ duration: 1.5, repeat: isSelected('sensor') ? Infinity : 0, ease: 'easeInOut' }}
        >
          <Image
            src="/assets/materials/assembly/Group 67.svg"
            alt="传感器"
            width={54.29}
            height={54.29}
            className="w-full h-full object-contain"
          />
        </motion.div>
      </motion.button>

      {/* 机架 - Group 36 */}
      {/* 绝对位置: x: 169 (Group 46.x + Group 38.x + Group 36.x), y: 129.9 (Group 46.y + Group 38.y + Group 36.y) */}
      <motion.button
        onClick={() => handleComponentClick('frame')}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={`absolute transition-all duration-300 z-20 ${isSelected('frame') ? 'ring-2 ring-purple-500 rounded-lg' : ''}`}
        style={{
          left: '169px',
          top: '129.9px',
          width: '54.29px',
          height: '54.29px',
        }}
      >
        {/* Group 36.svg - 整体使用，尺寸 54.29×54.29 */}
        <motion.div
          className="absolute flex items-center justify-center"
          style={{
            left: '0px',
            top: '0px',
            width: '54.29px',
            height: '54.29px',
          }}
          animate={{ rotate: isAssembling && selectedComponents[currentStep] === 'frame' ? 360 : 0 }}
          transition={isAssembling && selectedComponents[currentStep] === 'frame' ? { duration: 2, repeat: Infinity, ease: 'linear' } : { duration: 0 }}
        >
          <Image
            src="/assets/materials/assembly/Group 36.svg"
            alt="机架"
            width={54.29}
            height={54.29}
            className="w-full h-full object-contain"
          />
        </motion.div>
      </motion.button>

      {/* 相机 - Group 37 */}
      {/* 绝对位置: x: 169.36 (Group 46.x + Group 38.x + Group 37.x), y: 593.49 (Group 46.y + Group 38.y + Group 37.y) */}
      <motion.button
        onClick={() => handleComponentClick('camera')}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={`absolute transition-all duration-300 z-20 ${isSelected('camera') ? 'ring-2 ring-purple-500 rounded-lg' : ''}`}
        style={{
          left: '169.36px',
          top: '593.49px',
          width: '54.29px',
          height: '54.29px',
        }}
      >
        {/* Group 37.svg - 整体使用，尺寸 54.29×54.29 */}
        <motion.div
          className="absolute flex items-center justify-center"
          style={{
            left: '0px',
            top: '0px',
            width: '54.29px',
            height: '54.29px',
          }}
          animate={{ rotate: isAssembling && selectedComponents[currentStep] === 'camera' ? 360 : 0 }}
          transition={isAssembling && selectedComponents[currentStep] === 'camera' ? { duration: 2, repeat: Infinity, ease: 'linear' } : { duration: 0 }}
        >
          <Image
            src="/assets/materials/assembly/Group 37.svg"
            alt="相机"
            width={54.29}
            height={54.29}
            className="w-full h-full object-contain"
          />
        </motion.div>
      </motion.button>

      {/* AI 分析状态 - Group 68 */}
      {/* 根据 Figma: Group 68 位置 x: 30, y: 687, 尺寸 333×39 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="absolute group-68-container"
        style={{
          left: '30px',
          top: '687px',
          width: '333px',
          height: '39px',
        }}
      >
        {/* 流动光效边框 */}
        <div className="group-68-glow-border">
          <div className="group-68-glow-line group-68-glow-line-1" />
          <div className="group-68-glow-line group-68-glow-line-2" />
        </div>
        {/* SVG 内容 */}
        <div className="relative z-10 w-full h-full">
          <Image
            src="/assets/materials/assembly/Group 68.svg"
            alt="AI分析状态"
            width={333}
            height={39}
            priority
            className="w-full h-full object-contain"
          />
        </div>
      </motion.div>

      {/* 底部按钮 */}
      <div className="absolute bottom-[35.07px] left-[35.07px] right-[35.07px] flex items-center gap-4">
        {/* 返回/重置按钮 - Group 48 */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleReset}
          className="w-[54.39px] h-[54.39px] rounded-full border border-dark-border flex items-center justify-center"
          style={{
            backgroundColor: '#0B0B0B',
          }}
        >
          <RotateCcw className="w-6 h-6 text-[#9D9DA3]" />
        </motion.button>

        {/* 下一步按钮 - Component 4 */}
        <motion.button
          onClick={() => {
            if (isAssemblyReady && !showAssemblyComplete) {
              handleStartAssembly()
            } else if (isAssemblyCompleted) {
              handleNext()
            }
          }}
          disabled={!isAssemblyReady && !isAssemblyCompleted}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="flex-1 h-[55.87px] rounded-[34.35px] flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
          style={{
            backgroundColor: 
              isAssemblyReady || isAssemblyCompleted ? '#383838' : '#1A1A1A',
            border: '1px solid #333333',
          }}
        >
          {isAssembling ? (
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
              className="w-5 h-5 border-2 border-gray-dark border-t-transparent rounded-full"
            />
          ) : isAssemblyCompleted ? (
            <>
              <span
                className="text-gray-dark"
                style={{
                  fontFamily: 'PingFang SC',
                  fontWeight: 600,
                  fontSize: '16px',
                  lineHeight: '22.4px',
                }}
              >
                下一步，场景仿真
              </span>
              <ChevronRight className="w-5 h-5 text-gray-dark" />
            </>
          ) : isAssemblyReady ? (
            <>
              <span
                className="text-gray-dark"
                style={{
                  fontFamily: 'PingFang SC',
                  fontWeight: 600,
                  fontSize: '16px',
                  lineHeight: '22.4px',
                }}
              >
                开始装配
              </span>
              <ChevronRight className="w-5 h-5 text-gray-dark" />
            </>
          ) : (
            <span
              className="text-gray-dark"
              style={{
                fontFamily: 'PingFang SC',
                fontWeight: 600,
                fontSize: '16px',
                lineHeight: '22.4px',
              }}
            >
              请选择所有组件({selectedCount}/6)
            </span>
          )}
        </motion.button>
      </div>
    </motion.div>
  )
}
