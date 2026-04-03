'use client'

import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { ChevronRight } from 'lucide-react'

export default function FlyingComplete() {
  const router = useRouter()

  const handleNext = () => {
    router.push('/assembly')
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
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

      {/* 背景装饰 - 使用 Group.png，已完成状态（向上移动），保留渐变，不裁切 */}
      <div className="absolute inset-0">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          className="absolute"
          style={{
            left: '-92px',
            top: '-35px',
            width: '576.06px',
            height: '576.06px',
          }}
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
        
        {/* 光辉效果层 - 完成状态 */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(circle at 50% 50%, rgba(120, 73, 230, 0.4) 0%, rgba(120, 73, 230, 0.2) 30%, transparent 70%)',
            opacity: 1,
            scale: 1.2,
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
            width: '106px',
            height: '34px',
            fontFamily: 'PingFang SC',
            fontWeight: 400,
            fontSize: '24px',
            lineHeight: '33.6px',
            letterSpacing: '-1.25%',
            color: '#D5D3D3',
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
          }}
        >
          滑动开始飞行
        </motion.div>
      </motion.div>

      {/* 滑动条完成状态 - Component 3 */}
      <div className="absolute z-10" style={{ left: '38px', top: '696px', width: '316.57px', height: '55px' }}>
        {/* 滑动条背景 - 完全填充 */}
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: '316.57px' }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="relative h-full rounded-[58px] overflow-hidden"
          style={{
            background: 'linear-gradient(270deg, rgba(200, 179, 249, 1) 0%, rgba(120, 73, 230, 1) 38%, rgba(120, 73, 230, 1) 40%, rgba(67, 41, 128, 0) 100%)',
            border: '1px solid rgba(104, 104, 104, 0.48)',
          }}
        >
          {/* 滑动按钮 - Component 3，在右侧 */}
          <motion.div
            initial={{ x: 0 }}
            animate={{ x: 261 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="absolute left-[2px] top-[2px] w-[55px] h-[51px] bg-white rounded-full flex items-center justify-center cursor-pointer z-10"
            style={{
              boxShadow: '0px 4px 4px 0px rgba(0, 0, 0, 0.25)',
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleNext}
          >
            {/* 内部圆形 - Ellipse 57 */}
            <motion.div
              className="absolute w-[46.18px] h-[46.18px] bg-white rounded-full"
              style={{
                filter: 'blur(4.8px)',
              }}
            />
            {/* 箭头图标 - arrow.right */}
            <ChevronRight className="w-7 h-7 text-black relative z-10" />
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  )
}

