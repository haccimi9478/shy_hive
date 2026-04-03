'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { ChevronLeft } from 'lucide-react'

interface Environment {
  id: string
  name: string
  nameEn: string
  description: string
  windSpeed: string
  difficulty: string
  difficultyColor: string
  gradient: string
  image?: string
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

export default function EnvironmentSelector() {
  const router = useRouter()
  const [selectedEnv, setSelectedEnv] = useState<string | null>(null)

  const handleSelect = (id: string) => {
    setSelectedEnv(id)
    // 导航到仿真页面，传递所选环境
    setTimeout(() => {
      router.push(`/simulation?env=${id}`)
    }, 500)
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
          选择飞行环境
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
          不同的环境将测试无人机的不同性能
        </p>
      </div>

      {/* 返回按钮 */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => router.back()}
        className="absolute top-[77.49px] right-[30px] w-[82.86px] h-[39px] rounded-[34.35px] border border-dark-border flex items-center justify-center"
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

      {/* 环境卡片列表 */}
      <div className="absolute top-[141.72px] left-[27.2px] right-[27.2px] space-y-4">
        {environments.map((env, index) => (
          <motion.div
            key={env.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleSelect(env.id)}
            className="relative w-full h-[153.37px] rounded-[17px] overflow-hidden cursor-pointer"
            style={{
              background: env.gradient,
              border: '0.5px solid #838383',
            }}
          >
            {/* 背景图片遮罩 */}
            <div className="absolute inset-0 bg-black/30" />

            {/* 内容 */}
            <div className="relative z-10 p-4 h-full flex flex-col justify-between">
              {/* 标题 */}
              <div>
                <h3
                  className="text-white mb-2"
                  style={{
                    fontFamily: 'PingFang SC',
                    fontWeight: 600,
                    fontSize: '16px',
                    lineHeight: '22.4px',
                    letterSpacing: '3.125%',
                    textShadow: '0px 4px 4px rgba(0, 0, 0, 0.25)',
                  }}
                >
                  {env.name}({env.nameEn})
                </h3>
                <p
                  className="text-[#CECECE] text-[11px]"
                  style={{
                    fontFamily: 'PingFang SC',
                    fontWeight: 400,
                    lineHeight: '15.4px',
                    letterSpacing: '4.545%',
                    textShadow: '0px 4px 4px rgba(0, 0, 0, 0.25)',
                  }}
                >
                  {env.description}
                </p>
              </div>

              {/* 底部信息 */}
              <div className="flex items-center justify-between">
                <div className="flex gap-2">
                  {/* 风速标签 */}
                  <div
                    className="px-2 py-1 rounded-[5px] backdrop-blur-[4px]"
                    style={{
                      backgroundColor: '#41444E',
                    }}
                  >
                    <span
                      className="text-white text-[8px]"
                      style={{
                        fontFamily: 'PingFang SC',
                        fontWeight: 500,
                        lineHeight: '11.2px',
                      }}
                    >
                      {env.windSpeed}
                    </span>
                  </div>
                  {/* 难度标签 */}
                  <div
                    className="px-2 py-1 rounded-[5px] backdrop-blur-[4px]"
                    style={{
                      backgroundColor: env.difficultyColor,
                    }}
                  >
                    <span
                      className="text-white text-[8px]"
                      style={{
                        fontFamily: 'PingFang SC',
                        fontWeight: 500,
                        lineHeight: '11.2px',
                      }}
                    >
                      {env.difficulty}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* 选中状态指示 */}
            <AnimatePresence>
              {selectedEnv === env.id && (
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0 }}
                  className="absolute top-2 right-2 w-6 h-6 rounded-full bg-primary flex items-center justify-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.1, type: 'spring', stiffness: 300 }}
                    className="text-white text-sm"
                  >
                    ✓
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
