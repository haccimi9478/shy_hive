'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'

export default function RegisterForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  })
  const [isLoading, setIsLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.password !== formData.confirmPassword) {
      alert('密码不匹配')
      return
    }
    setIsLoading(true)
    // 这里添加注册逻辑
    setTimeout(() => {
      setIsLoading(false)
    }, 1000)
  }

  return (
    <div className="bg-dark flex flex-col items-center justify-center p-4 relative w-[393px] h-[852px] mx-auto">
      {/* Logo 区域 */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="absolute top-[111px] left-1/2 transform -translate-x-1/2 text-center"
      >
        {/* Logo */}
        <div className="text-white text-2xl font-semibold mb-2">SkiHIve</div>
        <div className="text-white text-xs font-semibold">低空装配与仿真平台</div>
      </motion.div>

      {/* 装饰圆形 */}
      <div className="absolute top-[201px] left-1/2 transform -translate-x-1/2 w-40 h-40 rounded-full bg-white/5" />

      {/* 表单区域 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="w-full max-w-[316px] mt-64 space-y-4"
      >
        {/* 姓名输入 */}
        <input
          name="name"
          type="text"
          value={formData.name}
          onChange={handleChange}
          required
          className="w-full h-[55px] bg-dark-button border border-dark-borderLight rounded-[58px] px-6 text-white placeholder-gray-light text-base focus:outline-none focus:border-primary"
          placeholder="姓名"
        />

        {/* 邮箱输入 */}
        <input
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          required
          className="w-full h-[55px] bg-dark-button border border-dark-borderLight rounded-[58px] px-6 text-white placeholder-gray-light text-base focus:outline-none focus:border-primary"
          placeholder="邮箱"
        />

        {/* 密码输入 */}
        <input
          name="password"
          type="password"
          value={formData.password}
          onChange={handleChange}
          required
          minLength={6}
          className="w-full h-[55px] bg-dark-button border border-dark-borderLight rounded-[58px] px-6 text-white placeholder-gray-light text-base focus:outline-none focus:border-primary"
          placeholder="密码"
        />

        {/* 确认密码输入 */}
        <input
          name="confirmPassword"
          type="password"
          value={formData.confirmPassword}
          onChange={handleChange}
          required
          className="w-full h-[55px] bg-dark-button border border-dark-borderLight rounded-[58px] px-6 text-white placeholder-gray-light text-base focus:outline-none focus:border-primary"
          placeholder="确认密码"
        />

        {/* 注册按钮 */}
        <motion.button
          type="submit"
          onClick={handleSubmit}
          disabled={isLoading}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full h-[55px] bg-white text-dark rounded-[42px] font-semibold text-base flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <div className="w-5 h-5 border-2 border-dark border-t-transparent rounded-full animate-spin" />
          ) : (
            '注册'
          )}
        </motion.button>

        {/* 登录链接 */}
        <motion.button
          type="button"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full h-[55px] bg-transparent border border-black rounded-[42px] text-white font-semibold text-base"
        >
          <Link href="/login">已有账户？登录</Link>
        </motion.button>

        {/* 协议复选框 */}
        <div className="flex items-center justify-center gap-2 pt-8">
          <div className="w-[8px] h-[8px] rounded-full border border-gray-light" />
          <span className="text-white text-[11px]">
            点击阅读并同意
            <Link href="/terms" className="underline">《业务开展协议》</Link>
            和
            <Link href="/privacy" className="underline">《隐私协议》</Link>
          </span>
        </div>
      </motion.div>
    </div>
  )
}
