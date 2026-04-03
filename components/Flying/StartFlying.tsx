'use client'

import { useState, useRef } from 'react'
import { motion, useMotionValue, useTransform, AnimatePresence } from 'framer-motion'
import { ChevronRight } from 'lucide-react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'

export default function StartFlying() {
  const router = useRouter()
  const [isDragging, setIsDragging] = useState(false)
  const [hasStarted, setHasStarted] = useState(false)
  const [isExiting, setIsExiting] = useState(false)
  const constraintsRef = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const maxDrag = 261 // 316.57 - 55
  const backgroundWidth = useTransform(x, [0, maxDrag], [55, 316.57])
  const progress = useTransform(x, [0, maxDrag], [0, 100])
  // Group.png 向上滑动：根据滑动进度从 555px 向上移动到 -35px（Figma 完成状态位置）
  const groupY = useTransform(x, [0, maxDrag], [555, -35])
  // 光辉效果：根据滑动进度调整透明度和缩放
  const glowOpacity = useTransform(x, [0, maxDrag], [0.3, 1])
  const glowScale = useTransform(x, [0, maxDrag], [1, 1.2])

  const handleDragEnd = () => {
    setIsDragging(false)
    const currentX = x.get()
    if (currentX >= maxDrag * 0.8) {
      // 滑动完成，平滑切换到完成状态
      setHasStarted(true)
      // 平滑移动到完成位置
      x.set(maxDrag)
      // 延迟触发溶解动画
      setTimeout(() => {
        setIsExiting(true)
        // 溶解动画完成后跳转到装配页面
        setTimeout(() => {
          router.push('/assembly')
        }, 1200) // 溶解动画持续时间 1200ms
      }, 800) // 延迟触发：等待 Group.png 动画完成（800ms）
    } else {
      // 重置位置，添加弹性动画
      x.set(0)
    }
  }

  return (
    <AnimatePresence mode="wait">
      {!isExiting ? (
        <motion.div
          key="flying-page"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2 }}
          className="bg-black relative overflow-hidden w-[393px] h-[852px] mx-auto"
        >
      {/* 状态栏 */}
      <div className="absolute top-0 left-0 w-full h-[44px] z-20">
        <Image
          src="/assets/materials/1.iOS/1.Bars/1.Status Bar/X - Light Status Bar.svg"
          alt="Status Bar"
          width={393}
          height={44}
          className="w-full h-full object-contain"
          priority
        />
      </div>

      {/* 背景装饰 - 使用 Group.png，带智能动画和光辉效果 */}
      <div className="absolute inset-0">
        {/* 光辉效果层 - 全屏光辉 */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(circle at 50% 50%, rgba(120, 73, 230, 0.4) 0%, rgba(120, 73, 230, 0.2) 30%, transparent 70%)',
            opacity: glowOpacity,
            scale: glowScale,
          }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        />
        
        {/* Group.png 主图 - 智能向上滑动，跟随滑动进度，保留渐变，不裁切 */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="absolute"
          style={{
            left: '-92px',
            y: groupY,
            width: '576.06px',
            height: '576.06px',
          }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          {/* 使用 PNG 原生显示，保留所有渐变效果 */}
          <div
            className="w-full h-full"
            style={{
              backgroundImage: 'url(/assets/materials/flying/Group.png)',
              backgroundSize: 'contain',
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'center',
            }}
          />
        </motion.div>
        
        {/* 额外的光辉层 - 跟随 Group.png 移动 */}
        <motion.div
          className="absolute pointer-events-none"
          style={{
            left: '-92px',
            y: groupY,
            width: '576.06px',
            height: '576.06px',
            background: 'radial-gradient(circle, rgba(255, 255, 255, 0.15) 0%, rgba(120, 73, 230, 0.3) 40%, transparent 70%)',
            opacity: glowOpacity,
            filter: 'blur(40px)',
          }}
        />
      </div>

      {/* 标题区域 - Group 18 */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="absolute z-10"
        style={{
          left: '75.13px',
          top: '296px',
          width: '254px',
          height: '381.47px',
        }}
      >
        {/* Hi Jade！ */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="absolute text-center"
          style={{
            left: '74px',
            top: '0px',
            width: '107px',
            height: '34px',
            fontFamily: 'PingFang SC',
            fontWeight: 400,
            fontSize: '24px',
            lineHeight: '33.6px',
            letterSpacing: '-1.25%',
            color: '#D5D3D3',
            whiteSpace: 'nowrap',
          }}
        >
          Hi Jade！
        </motion.div>
        {/* 今天想要怎么飞？ */}
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="absolute text-center"
          style={{
            left: '0px',
            top: '60px',
            width: '254px',
            height: '45px',
            fontFamily: 'PingFang SC',
            fontWeight: 500,
            fontSize: '32px',
            lineHeight: '44.8px',
            letterSpacing: '-0.9375%',
            color: '#FFFFFF',
            whiteSpace: 'nowrap',
          }}
        >
          今天想要怎么飞？
        </motion.h1>
        {/* 低空装配与仿真平台 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="absolute text-center"
          style={{
            left: '54.87px',
            top: '128px',
            width: '133px',
            height: '21px',
            fontFamily: 'PingFang SC',
            fontWeight: 400,
            fontSize: '15px',
            lineHeight: '21px',
            letterSpacing: '-2%',
            color: '#D5D3D3',
            whiteSpace: 'nowrap',
          }}
        >
          低空装配与仿真平台
        </motion.div>
        {/* 滑动开始飞行 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="absolute text-center"
          style={{
            left: '88.5px',
            top: '363.47px',
            width: '77px',
            height: '18px',
            fontFamily: 'PingFang SC',
            fontWeight: 400,
            fontSize: '13px',
            lineHeight: '18.2px',
            letterSpacing: '-2.3077%',
            color: '#D5D3D3',
            whiteSpace: 'nowrap',
          }}
        >
          滑动开始飞行
        </motion.div>

        {/* 进度百分比 - 只在拖动时显示 */}
        <AnimatePresence>
          {isDragging && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="absolute text-center"
              style={{
                left: '88.5px',
                top: '390px',
                width: '77px',
                height: '24px',
                fontFamily: 'PingFang SC',
                fontWeight: 600,
                fontSize: '17px',
                lineHeight: '23.8px',
                color: '#FFFFFF',
                whiteSpace: 'nowrap',
              }}
            >
              {Math.round(progress.get())}%
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* 滑动按钮区域 */}
      <div className="absolute z-10" style={{ left: '38.21px', top: '695.63px', width: '316.57px', height: '55.54px' }}>
        {/* 滑动条背景 - Rectangle 59 */}
        <motion.div
          ref={constraintsRef}
          className="relative h-full rounded-[58px] overflow-hidden"
          style={{
            backgroundColor: 'rgba(34, 34, 34, 0.75)',
            border: '1px solid rgba(104, 104, 104, 0.48)',
          }}
        >
            {/* 背景填充 - 渐变效果，完全填充时覆盖整个滑动条 */}
            <motion.div
              className="absolute left-0 top-0 h-full rounded-[58px]"
              style={{
                width: backgroundWidth,
                background: 'linear-gradient(270deg, rgba(200, 179, 249, 1) 0%, rgba(120, 73, 230, 1) 38%, rgba(120, 73, 230, 1) 40%, rgba(67, 41, 128, 0) 100%)',
              }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            />

            {/* 滑动按钮 - Component 2/3，完成时移动到右侧 */}
            <motion.div
              drag={!hasStarted ? "x" : false}
              dragConstraints={{ left: 0, right: maxDrag }}
              dragElastic={0.1}
              dragMomentum={false}
              onDragStart={() => setIsDragging(true)}
              onDragEnd={handleDragEnd}
              style={{
                x,
                boxShadow: '0px 4px 4px 0px rgba(0, 0, 0, 0.25)',
              }}
              className={`absolute left-[2px] top-[2px] w-[55px] h-[51px] bg-white rounded-full flex items-center justify-center z-10 ${
                hasStarted ? 'cursor-pointer' : 'cursor-grab active:cursor-grabbing'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              animate={{
                scale: isDragging ? 1.1 : 1,
              }}
              transition={{ 
                type: 'spring', 
                stiffness: hasStarted ? 300 : 400,
                duration: hasStarted ? 0.8 : undefined
              }}
              onClick={hasStarted ? () => router.push('/assembly') : undefined}
            >
              {/* 内部圆形 - Ellipse 57 */}
              <motion.div
                className="absolute w-[46.18px] h-[46.18px] bg-white rounded-full"
                style={{
                  filter: 'blur(4.8px)',
                }}
                animate={{
                  opacity: isDragging ? 0.8 : 1,
                }}
              />
              {/* 箭头图标 - arrow.right */}
              <motion.div
                animate={{
                  x: isDragging ? 2 : 0,
                }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <ChevronRight className="w-7 h-7 text-black relative z-10" />
              </motion.div>
            </motion.div>
        </motion.div>

        {/* 完成提示 - 只在滑动完成后显示 */}
        <AnimatePresence>
          {hasStarted && !isExiting && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="absolute text-center"
              style={{
                left: '88.5px',
                top: '420px',
                width: '77px',
                height: '24px',
                fontFamily: 'PingFang SC',
                fontWeight: 600,
                fontSize: '15px',
                lineHeight: '21px',
                color: '#FFFFFF',
                whiteSpace: 'nowrap',
              }}
            >
              🚀 准备起飞！
            </motion.div>
          )}
        </AnimatePresence>
      </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
