'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import Logo from './Logo'

export default function LoginForm() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [agreed, setAgreed] = useState(false)
  const [isExiting, setIsExiting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!agreed) {
      alert('请先阅读并同意协议')
      return
    }
    setIsLoading(true)
    // 这里添加登录逻辑
    setTimeout(() => {
      setIsLoading(false)
      // 开始溶解动画并跳转
      setIsExiting(true)
      setTimeout(() => {
        router.push('/flying')
      }, 400) // 400ms 溶解动画持续时间
    }, 1000)
  }

  return (
    <AnimatePresence mode="wait">
      {!isExiting ? (
        <motion.div
          key="login-form"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="bg-black relative overflow-hidden w-[393px] h-[852px] mx-auto"
        >
      {/* 状态栏 - 1.iOS/1.Bars/1.Status Bar/X - Light Status Bar */}
      <div className="absolute top-0 left-0 w-full h-[44px]">
        <Image
          src="/assets/materials/1.iOS/1.Bars/1.Status Bar/X - Light Status Bar.svg"
          alt="Status Bar"
          width={393}
          height={44}
          className="w-full h-full object-contain"
          priority
        />
      </div>

      {/* 背景渐变 - 根据 Figma 设计 */}
      <div className="absolute inset-0">
        {/* 装饰圆形 Ellipse 54 - 使用径向渐变 */}
        <div 
          className="absolute rounded-full"
          style={{
            left: 'calc(115.95 / 393 * 100%)',
            top: '201.73px',
            width: 'calc(159.45 / 393 * 100%)',
            height: '159.45px',
            aspectRatio: '1',
            background: 'radial-gradient(circle, rgba(133, 94, 238, 0.15) 0%, rgba(133, 94, 238, 0.08) 30%, rgba(133, 94, 238, 0.03) 60%, transparent 100%)',
            filter: 'blur(60px)',
          }}
        />
        {/* 额外的渐变层以增强效果 */}
        <div 
          className="absolute rounded-full"
          style={{
            left: 'calc(115.95 / 393 * 100%)',
            top: '201.73px',
            width: 'calc(159.45 / 393 * 100%)',
            height: '159.45px',
            aspectRatio: '1',
            background: 'radial-gradient(circle, rgba(177, 91, 230, 0.1) 0%, transparent 70%)',
            filter: 'blur(40px)',
          }}
        />
      </div>

      {/* Logo 区域 - 精确位置 */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="absolute"
        style={{
          left: '108.5px',
          top: '111.3px',
          width: '176px',
          height: '27px',
        }}
      >
        <Logo />
      </motion.div>

      {/* "低空装配与仿真平台" 文字 */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="absolute"
        style={{
          left: '142.5px',
          top: '155.36px',
          width: '108px',
          height: '17px',
          fontSize: '12px',
          lineHeight: '16.8px',
          fontFamily: 'PingFang SC',
          fontWeight: 600,
          background: 'linear-gradient(180deg, rgba(255, 255, 255, 1) 17%, rgba(199, 188, 227, 1) 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        }}
      >
        低空装配与仿真平台
      </motion.div>

      {/* Group 63 - 头像图片区域 - 无描边 */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
        whileHover={{ scale: 1.05 }}
        className="absolute cursor-pointer"
        style={{
          left: '115.95px',
          top: '201.73px',
          width: '159.45px',
          height: '159.45px',
        }}
      >
        <Image
          src="/assets/materials/Group 63.svg"
          alt="User Avatar"
          width={159.45}
          height={159.45}
          className="w-full h-full object-contain"
          style={{
            width: '159.45px',
            height: '159.45px',
          }}
          priority
        />
      </motion.div>

      {/* 表单区域 */}
      <div className="absolute left-1/2 transform -translate-x-1/2" style={{ top: '383.84px', width: 'calc(316.57 / 393 * 100%)', maxWidth: '316.57px' }}>
        {/* 邮箱输入框 - Rectangle 59 */}
        <motion.input
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          placeholder="邮箱"
          className="w-full placeholder-gray-light focus:outline-none focus:ring-0 transition-all duration-200"
          style={{
            height: '55.54px',
            backgroundColor: 'rgba(34, 34, 34, 0.75)',
            border: '1px solid rgba(104, 104, 104, 0.48)',
            borderRadius: '58px',
            paddingLeft: '24px',
            paddingRight: '24px',
            fontSize: '16px',
            fontFamily: 'PingFang SC',
            color: '#FFFFFF',
          }}
          onFocus={(e) => {
            e.target.style.borderColor = 'rgb(133, 94, 238)'
            e.target.style.backgroundColor = 'rgba(45, 45, 45, 0.85)'
          }}
          onBlur={(e) => {
            e.target.style.borderColor = 'rgba(104, 104, 104, 0.48)'
            e.target.style.backgroundColor = 'rgba(34, 34, 34, 0.75)'
          }}
        />

        {/* 密码输入框 - Rectangle 58 */}
        <motion.input
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          placeholder="密码"
          className="w-full placeholder-gray-light focus:outline-none focus:ring-0 transition-all duration-200 mt-4"
          style={{
            height: '55.54px',
            backgroundColor: 'rgba(34, 34, 34, 0.75)',
            border: '1px solid rgba(104, 104, 104, 0.48)',
            borderRadius: '58px',
            paddingLeft: '24px',
            paddingRight: '24px',
            fontSize: '16px',
            fontFamily: 'PingFang SC',
            color: '#FFFFFF',
          }}
          onFocus={(e) => {
            e.target.style.borderColor = 'rgb(133, 94, 238)'
            e.target.style.backgroundColor = 'rgba(45, 45, 45, 0.85)'
          }}
          onBlur={(e) => {
            e.target.style.borderColor = 'rgba(104, 104, 104, 0.48)'
            e.target.style.backgroundColor = 'rgba(34, 34, 34, 0.75)'
          }}
        />

        {/* 登录按钮 - Rectangle 57 - Component 1 */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          type="submit"
          onClick={handleSubmit}
          disabled={isLoading}
          whileHover={{ scale: 1.02, boxShadow: '0px 4px 12px rgba(133, 94, 238, 0.4)' }}
          whileTap={{ scale: 0.98 }}
          className="w-full flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed mt-4 transition-all duration-200 relative overflow-hidden"
          style={{
            height: '55.54px',
            borderRadius: '42px',
          }}
        >
          {isLoading ? (
            <motion.div
              initial={{ rotate: 0 }}
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
              className="w-5 h-5 border-2 border-white border-t-transparent rounded-full relative z-10"
            />
          ) : (
            <div className="absolute inset-0">
              <Image
                src="/assets/materials/Component 1.svg"
                alt="登录按钮"
                fill
                className="object-cover rounded-[42px]"
                priority
              />
            </div>
          )}
        </motion.button>

        {/* 注册按钮 */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          type="button"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full flex items-center justify-center mt-4"
          style={{
            height: '55.54px',
            backgroundColor: 'transparent',
            border: '1px solid rgb(0, 0, 0)',
            borderRadius: '42px',
            fontSize: '16px',
            fontFamily: 'PingFang SC',
            fontWeight: 600,
            lineHeight: '22.4px',
          }}
        >
          <Link href="/register" style={{ color: 'rgba(255, 255, 255, 0.54)' }}>
            注册
          </Link>
        </motion.button>
      </div>

      {/* 协议复选框 - Group 64 > Group 17 */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="absolute cursor-pointer group"
        style={{
          left: '66.99px',
          top: '790.84px',
          width: '265.37px',
          height: '21px',
          zIndex: 100,
        }}
        onClick={() => setAgreed(!agreed)}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        {/* Group 17 容器 */}
        <div className="relative w-full h-full flex items-center">
          {/* Ellipse 55 - 复选框 */}
          <motion.div
            className="rounded-full flex items-center justify-center transition-all duration-200 flex-shrink-0"
            style={{
              width: '8.48px',
              height: '8.48px',
              marginTop: '2.52px',
              border: `1px solid ${agreed ? 'rgb(133, 94, 238)' : 'rgb(155, 155, 155)'}`,
              backgroundColor: agreed ? 'rgb(133, 94, 238)' : 'transparent',
            }}
            animate={{
              scale: agreed ? 1.1 : 1,
            }}
            transition={{ type: 'spring', stiffness: 300 }}
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: agreed ? 1 : 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 15 }}
              className="w-2 h-2 rounded-full bg-white"
            />
          </motion.div>
          {/* 文字 */}
          <span
            style={{
              marginLeft: '17.47px',
              fontSize: '11px',
              lineHeight: '15.4px',
              fontFamily: 'PingFang SC',
              color: '#FFFFFF',
              whiteSpace: 'nowrap',
            }}
          >
            点击阅读并同意
            <Link href="/terms" className="underline" style={{ color: '#FFFFFF' }}>《业务开展协议》</Link>
            和
            <Link href="/privacy" className="underline" style={{ color: '#FFFFFF' }}>《隐私协议》</Link>
          </span>
        </div>
      </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
