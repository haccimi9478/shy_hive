'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface ComponentOption {
  id: string
  name: string
  description: string
  weight: string
  tags: string[]
  selected: boolean
}

interface ComponentSelectorProps {
  type: 'frame' | 'propeller' | 'motor' | 'battery' | 'sensor' | 'camera'
  title: string
}

const componentOptions: Record<string, ComponentOption[]> = {
  frame: [
    {
      id: 'heavy-h6',
      name: 'NB-HeavyLift-H6(重载六轴)',
      description: '重型六轴机架,适合搭载专业摄影设备',
      weight: '120g',
      tags: ['Racing', 'Light'],
      selected: false,
    },
    {
      id: 'carbon-h6',
      name: 'NB-Carbon-H6(碳纤维竞速)',
      description: '重型六轴机架,适合搭载专业摄影设备',
      weight: '120g',
      tags: ['Racing', 'Light'],
      selected: false,
    },
    {
      id: 'carbon-x4',
      name: 'NB-Carbon-X4(碳纤维竞速)',
      description: '超轻碳纤维机架,专为竞速设计',
      weight: '120g',
      tags: ['Racing', 'Light'],
      selected: true,
    },
  ],
  propeller: [
    {
      id: 'triblade-5040',
      name: 'NB-TriBlade-5040',
      description: '高效三叶螺旋桨,提供强劲动力',
      weight: '15g',
      tags: ['Racing'],
      selected: false,
    },
  ],
  battery: [
    {
      id: 'lilon-4000',
      name: 'NB-Lilon-4000',
      description: '高能量密度锂电池,续航持久',
      weight: '200g',
      tags: ['Long-range'],
      selected: false,
    },
  ],
  sensor: [
    {
      id: 'gps-pro',
      name: 'NB-GPS-Pro',
      description: '高精度GPS模块,稳定飞行',
      weight: '30g',
      tags: ['Precision'],
      selected: false,
    },
  ],
  motor: [
    {
      id: 'brushless-750kv',
      name: 'NB-Brushless-750KV',
      description: '无刷电机,转速稳定高效',
      weight: '45g',
      tags: ['Racing'],
      selected: false,
    },
    {
      id: 'brushless-920kv',
      name: 'NB-Brushless-920KV', 
      description: '高速无刷电机,动力强劲',
      weight: '50g',
      tags: ['Racing', 'High-Speed'],
      selected: true,
    },
  ],
  camera: [
    {
      id: '4k-gimbal',
      name: 'NB-4K-Gimbal',
      description: '4K稳定云台相机,专业级画质',
      weight: '85g',
      tags: ['Filming'],
      selected: false,
    },
    {
      id: '1080p-ultra',
      name: 'NB-1080P-Ultra',
      description: '超轻1080P相机,续航优先',
      weight: '35g',
      tags: ['Light'],
      selected: true,
    },
  ],
}

export default function ComponentSelector({ type, title }: ComponentSelectorProps) {
  const router = useRouter()
  const [selectedId, setSelectedId] = useState<string | null>(
    componentOptions[type]?.find((opt) => opt.selected)?.id || null
  )

  const options = componentOptions[type] || []

  const handleSelect = (id: string) => {
    setSelectedId(id)
  }

  const handleNext = () => {
    if (selectedId) {
      let currentSelected: string[] = []
      if (typeof window !== 'undefined') {
        const saved = localStorage.getItem('selectedComponents')
        if (saved) {
          try {
            const parsed = JSON.parse(saved)
            if (Array.isArray(parsed)) {
              currentSelected = parsed
            }
          } catch (error) {
            currentSelected = []
          }
        }

        if (!currentSelected.includes(type)) {
          currentSelected.push(type)
        }

        localStorage.setItem('selectedComponents', JSON.stringify(currentSelected))
      }

      router.push('/assembly')
    }
  }

  return (
    <div className="bg-black relative overflow-hidden w-[393px] h-[852px] mx-auto">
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
          {title}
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

      {/* 返回按钮 */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => router.back()}
        className="absolute top-[68.09px] right-[30.14px] w-[82.86px] h-[39px] rounded-[34.35px] border border-dark-border flex items-center justify-center"
        style={{
          backgroundColor: '#1A1A1A',
        }}
      >
        <span
          className="text-gray"
          style={{
            fontFamily: 'PingFang SC',
            fontWeight: 600,
            fontSize: '14px',
            lineHeight: '19.6px',
          }}
        >
          返回
        </span>
      </motion.button>

      {/* 组件选项卡片 */}
      <div className="absolute top-[141.72px] left-[27.2px] space-y-4">
        <AnimatePresence>
          {options.map((option, index) => (
            <motion.div
              key={option.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleSelect(option.id)}
              className={`relative w-[335.8px] h-[93.7px] rounded-[17px] overflow-hidden cursor-pointer transition-all duration-300 ${
                selectedId === option.id
                  ? 'border-2 border-primary'
                  : 'border border-[#838383]'
              }`}
              style={{
                background:
                  selectedId === option.id
                    ? 'linear-gradient(180deg, rgba(26, 9, 48, 1) 34%, rgba(81, 28, 150, 1) 100%)'
                    : 'linear-gradient(180deg, rgba(56, 56, 56, 0.53) 34%, rgba(19, 18, 20, 1) 100%)',
                boxShadow:
                  selectedId === option.id
                    ? '0 0 20px rgba(133, 94, 238, 0.3)'
                    : 'none',
              }}
            >
              {/* 内容 */}
              <div className="relative z-10 p-4 h-full flex flex-col justify-between">
                {/* 标题和描述 */}
                <div>
                  <h3
                    className={`mb-1 ${
                      selectedId === option.id ? 'text-primary-400' : 'text-white'
                    }`}
                    style={{
                      fontFamily: 'PingFang SC',
                      fontWeight: 600,
                      fontSize: '14px',
                      lineHeight: '19.6px',
                      letterSpacing: '3.571%',
                    }}
                  >
                    {option.name}
                  </h3>
                  <p
                    className="text-gray-light"
                    style={{
                      fontFamily: 'PingFang SC',
                      fontWeight: 400,
                      fontSize: '11px',
                      lineHeight: '15.4px',
                      letterSpacing: '4.545%',
                    }}
                  >
                    {option.description}
                  </p>
                </div>

                {/* 底部信息 */}
                <div className="flex items-center justify-between">
                  <div className="flex gap-2">
                    {/* 重量 */}
                    <span
                      className="text-gray-light"
                      style={{
                        fontFamily: 'PingFang SC',
                        fontWeight: 400,
                        fontSize: '8px',
                        lineHeight: '11.2px',
                        letterSpacing: '6.25%',
                      }}
                    >
                      {option.weight}
                    </span>
                    {/* 标签 */}
                    {option.tags.map((tag) => (
                      <div
                        key={tag}
                        className={`px-2 py-1 rounded-[5px] backdrop-blur-[4px] ${
                          selectedId === option.id
                            ? 'bg-primary/40 border border-primary-400/68'
                            : 'bg-[#41444E]'
                        }`}
                      >
                        <span
                          className={`${
                            selectedId === option.id
                              ? 'text-primary-400'
                              : 'text-gray-light'
                          }`}
                          style={{
                            fontFamily: 'PingFang SC',
                            fontWeight: 500,
                            fontSize: '8px',
                            lineHeight: '11.2px',
                          }}
                        >
                          {tag}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* 选中指示器 */}
                  <AnimatePresence>
                    {selectedId === option.id && (
                      <motion.div
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        exit={{ scale: 0, rotate: 180 }}
                        className="w-[27.74px] h-[27.74px] rounded-full border border-[#434343] flex items-center justify-center"
                        style={{
                          backgroundColor: 'rgba(136, 94, 235, 0.96)',
                        }}
                      >
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="w-3 h-3 rounded-full bg-white/85"
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* 底部按钮 */}
      <div className="absolute bottom-[35.07px] left-[35.07px] right-[35.07px] flex items-center gap-4">
        {/* 返回按钮 */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => router.back()}
          className="w-[54.39px] h-[54.39px] rounded-full border border-dark-border flex items-center justify-center"
          style={{
            backgroundColor: '#0B0B0B',
          }}
        >
          <ChevronLeft className="w-6 h-6 text-gray-light" />
        </motion.button>

        {/* 下一步按钮 */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleNext}
          disabled={!selectedId}
          className="flex-1 h-[55.87px] rounded-[34.35px] flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          style={{
            backgroundColor: selectedId ? '#383838' : '#1A1A1A',
            border: '1px solid #333333',
          }}
        >
          <span
            className="text-gray-dark"
            style={{
              fontFamily: 'PingFang SC',
              fontWeight: 600,
              fontSize: '16px',
              lineHeight: '22.4px',
            }}
          >
            确认选择
          </span>
          <ChevronRight className="w-5 h-5 text-gray-dark" />
        </motion.button>
      </div>
    </div>
  )
}

