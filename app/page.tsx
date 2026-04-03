import Link from 'next/link'

export default function Home() {
  return (
    <main className="flex items-center justify-center bg-dark w-[393px] h-[852px] mx-auto">
      <div className="text-center space-y-6">
        <h1 className="text-5xl font-bold text-white">SkiHIve</h1>
        <p className="text-xl text-gray-light">欢迎来到低空装配与仿真平台</p>
        <div className="flex gap-4 justify-center">
          <Link
            href="/login"
            className="px-6 py-3 bg-white text-dark rounded-[42px] hover:opacity-90 transition-opacity font-semibold"
          >
            登录
          </Link>
          <Link
            href="/register"
            className="px-6 py-3 bg-transparent text-white border border-black rounded-[42px] hover:opacity-90 transition-opacity font-semibold"
          >
            注册
          </Link>
        </div>
      </div>
    </main>
  )
}

