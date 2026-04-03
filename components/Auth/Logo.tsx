import Image from 'next/image'
import { motion } from 'framer-motion'

export default function Logo() {
  return (
    <motion.div
      className="relative w-[176px] h-[27px]"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ scale: 1.05 }}
    >
      {/* 使用 materials 目录中的 Logo SVG */}
      <Image
        src="/assets/materials/logo.svg"
        alt="SkiHIve Logo"
        width={176}
        height={27}
        className="object-contain"
        priority
        onError={() => {
          // 如果图片加载失败，显示文字 Logo
          const img = document.querySelector('img[alt="SkiHIve Logo"]')
          if (img) {
            const parent = img.parentElement
            if (parent) {
              parent.innerHTML = '<span class="text-white text-xl font-semibold tracking-wider">SkiHIve</span>'
            }
          }
        }}
      />
    </motion.div>
  )
}

