'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useRouter, useSearchParams } from 'next/navigation'
import { ChevronLeft, Brain, TrendingUp, AlertTriangle, CheckCircle, Star, Zap, Target, Award } from 'lucide-react'
import Image from 'next/image'

interface EvaluationResult {
  overallScore: number
  stabilityRating: number
  efficiencyRating: number
  adaptabilityRating: number
  recommendations: string[]
  achievements: string[]
  grade: string
}

interface FlightStats {
  environment: string
  duration: number
  maxAltitude: number
  avgSpeed: number
  faults: string[]
  finalScore: number
  stability: number
}

export default function AiEvaluation() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [isAnalyzing, setIsAnalyzing] = useState(true)
  const [evaluationResult, setEvaluationResult] = useState<EvaluationResult | null>(null)
  const [flightStats, setFlightStats] = useState<FlightStats | null>(null)

  // 从URL参数或localStorage获取飞行数据
  useEffect(() => {
    const env = searchParams?.get('env') || 'urban'
    const score = parseInt(searchParams?.get('score') || '85')
    const faults = searchParams?.get('faults')?.split(',') || []
    const stability = parseInt(searchParams?.get('stability') || '75')

    const stats: FlightStats = {
      environment: env,
      duration: 120, // 模拟2分钟飞行
      maxAltitude: 450,
      avgSpeed: 25,
      faults: faults,
      finalScore: score,
      stability: stability
    }

    setFlightStats(stats)

    // 模拟AI分析过程
    setTimeout(() => {
      const result = generateEvaluation(stats)
      setEvaluationResult(result)
      setIsAnalyzing(false)
    }, 3000)
  }, [searchParams])

  const generateEvaluation = (stats: FlightStats): EvaluationResult => {
    const { finalScore, faults, stability, environment } = stats

    // 计算各项评分
    const stabilityRating = Math.min(100, stability + Math.random() * 20)
    const efficiencyRating = Math.min(100, finalScore + Math.random() * 15)
    const adaptabilityRating = environment === 'urban' ? Math.min(100, finalScore * 0.9) :
                               environment === 'alpine' ? Math.min(100, finalScore * 0.95) :
                               Math.min(100, finalScore * 1.1)

    const overallScore = Math.round((stabilityRating + efficiencyRating + adaptabilityRating) / 3)

    // 生成等级
    const grade = overallScore >= 90 ? 'S' :
                  overallScore >= 80 ? 'A' :
                  overallScore >= 70 ? 'B' :
                  overallScore >= 60 ? 'C' : 'D'

    // 生成建议
    const recommendations = []
    if (faults.length > 0) {
      recommendations.push('建议加强设备维护，减少故障发生')
    }
    if (stability < 80) {
      recommendations.push('需要提高飞行稳定性，注意风力影响')
    }
    if (finalScore < 85) {
      recommendations.push('建议多练习不同环境下的飞行技巧')
    }
    if (environment === 'urban' && adaptabilityRating < 80) {
      recommendations.push('城市环境飞行需要特别注意信号干扰')
    }

    // 生成成就
    const achievements = []
    if (overallScore >= 90) achievements.push('飞行大师')
    if (faults.length === 0) achievements.push('零故障飞行')
    if (stability >= 90) achievements.push('稳定飞行专家')
    if (finalScore >= 95) achievements.push('完美表现')

    return {
      overallScore,
      stabilityRating: Math.round(stabilityRating),
      efficiencyRating: Math.round(efficiencyRating),
      adaptabilityRating: Math.round(adaptabilityRating),
      recommendations,
      achievements,
      grade
    }
  }

  const getGradeColor = (grade: string) => {
    switch (grade) {
      case 'S': return 'from-yellow-400 to-orange-500'
      case 'A': return 'from-purple-400 to-pink-500'
      case 'B': return 'from-blue-400 to-cyan-500'
      case 'C': return 'from-green-400 to-emerald-500'
      default: return 'from-gray-400 to-gray-500'
    }
  }

  const getGradeIcon = (grade: string) => {
    switch (grade) {
      case 'S': return <Award className="w-8 h-8" />
      case 'A': return <Star className="w-8 h-8" />
      case 'B': return <Target className="w-8 h-8" />
      case 'C': return <CheckCircle className="w-8 h-8" />
      default: return <AlertTriangle className="w-8 h-8" />
    }
  }

  return (
    <div className="bg-black relative overflow-hidden w-[393px] h-[852px] mx-auto">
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

      {/* 返回按钮 */}
      <motion.button
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => router.back()}
        className="absolute top-[50px] left-[20px] z-10 p-2 rounded-full bg-white/10 backdrop-blur-sm"
      >
        <ChevronLeft className="w-5 h-5 text-white" />
      </motion.button>

      {/* 标题 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="absolute top-[61.49px] left-[60px]"
      >
        <div className="flex items-center gap-2 mb-2">
          <Brain className="w-6 h-6 text-purple-400" />
          <h1
            className="text-white"
            style={{
              fontFamily: 'PingFang SC',
              fontWeight: 500,
              fontSize: '20px',
              lineHeight: '28px',
            }}
          >
            AI 飞行评估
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
          智能分析您的飞行表现
        </p>
      </motion.div>

      {/* 分析中状态 */}
      <AnimatePresence>
        {isAnalyzing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 flex items-center justify-center z-10"
          >
            <div className="text-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full mx-auto mb-4"
              />
              <motion.p
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="text-white text-lg"
              >
                AI 正在分析中...
              </motion.p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 评估结果 */}
      <AnimatePresence>
        {!isAnalyzing && evaluationResult && flightStats && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute top-[150px] left-[20px] right-[20px] bottom-[120px] overflow-y-auto"
          >
            {/* 总体评分 */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="bg-black/20 backdrop-blur-sm rounded-2xl p-6 border border-white/10 mb-6 text-center"
            >
              <div className={`inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-r ${getGradeColor(evaluationResult.grade)} mb-4`}>
                {getGradeIcon(evaluationResult.grade)}
              </div>
              <h2 className="text-white text-2xl font-bold mb-2">等级 {evaluationResult.grade}</h2>
              <div className="text-gray-400 text-sm mb-4">综合评分</div>
              <div className="text-white text-4xl font-bold text-purple-400">{evaluationResult.overallScore}</div>
            </motion.div>

            {/* 详细评分 */}
            <div className="grid grid-cols-3 gap-4 mb-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-black/20 backdrop-blur-sm rounded-xl p-4 border border-white/10 text-center"
              >
                <TrendingUp className="w-6 h-6 text-blue-400 mx-auto mb-2" />
                <div className="text-white text-lg font-semibold">{evaluationResult.stabilityRating}</div>
                <div className="text-gray-400 text-xs">稳定性</div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="bg-black/20 backdrop-blur-sm rounded-xl p-4 border border-white/10 text-center"
              >
                <Zap className="w-6 h-6 text-yellow-400 mx-auto mb-2" />
                <div className="text-white text-lg font-semibold">{evaluationResult.efficiencyRating}</div>
                <div className="text-gray-400 text-xs">效率</div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="bg-black/20 backdrop-blur-sm rounded-xl p-4 border border-white/10 text-center"
              >
                <Target className="w-6 h-6 text-green-400 mx-auto mb-2" />
                <div className="text-white text-lg font-semibold">{evaluationResult.adaptabilityRating}</div>
                <div className="text-gray-400 text-xs">适应性</div>
              </motion.div>
            </div>

            {/* 成就 */}
            {evaluationResult.achievements.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="bg-black/20 backdrop-blur-sm rounded-xl p-4 border border-white/10 mb-6"
              >
                <h3 className="text-white text-lg font-semibold mb-3 flex items-center gap-2">
                  <Award className="w-5 h-5 text-yellow-400" />
                  获得成就
                </h3>
                <div className="space-y-2">
                  {evaluationResult.achievements.map((achievement, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.8 + index * 0.1 }}
                      className="flex items-center gap-2 text-yellow-400"
                    >
                      <Star className="w-4 h-4" />
                      <span className="text-sm">{achievement}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* 改进建议 */}
            {evaluationResult.recommendations.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 }}
                className="bg-black/20 backdrop-blur-sm rounded-xl p-4 border border-white/10 mb-6"
              >
                <h3 className="text-white text-lg font-semibold mb-3 flex items-center gap-2">
                  <Brain className="w-5 h-5 text-purple-400" />
                  改进建议
                </h3>
                <div className="space-y-2">
                  {evaluationResult.recommendations.map((recommendation, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 1.0 + index * 0.1 }}
                      className="flex items-start gap-2 text-gray-300"
                    >
                      <div className="w-2 h-2 rounded-full bg-purple-400 mt-2 flex-shrink-0" />
                      <span className="text-sm">{recommendation}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* 飞行统计 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1 }}
              className="bg-black/20 backdrop-blur-sm rounded-xl p-4 border border-white/10"
            >
              <h3 className="text-white text-lg font-semibold mb-3">飞行统计</h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <div className="text-gray-400">飞行时间</div>
                  <div className="text-white">{Math.floor(flightStats.duration / 60)}:{(flightStats.duration % 60).toString().padStart(2, '0')}</div>
                </div>
                <div>
                  <div className="text-gray-400">最高高度</div>
                  <div className="text-white">{flightStats.maxAltitude}m</div>
                </div>
                <div>
                  <div className="text-gray-400">平均速度</div>
                  <div className="text-white">{flightStats.avgSpeed}km/h</div>
                </div>
                <div>
                  <div className="text-gray-400">环境</div>
                  <div className="text-white capitalize">{flightStats.environment}</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 底部按钮 */}
      {!isAnalyzing && evaluationResult && (
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3 }}
          className="absolute bottom-[40px] left-[20px] right-[20px]"
        >
          <div className="flex gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => router.push('/environment')}
              className="flex-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full py-4 flex items-center justify-center gap-2"
            >
              <Target className="w-5 h-5" />
              <span className="text-white font-semibold">再次挑战</span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => router.push('/')}
              className="bg-white/10 backdrop-blur-sm rounded-full p-4 border border-white/20"
            >
              <CheckCircle className="w-5 h-5 text-white" />
            </motion.button>
          </div>
        </motion.div>
      )}

      {/* 背景装饰 */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-0 left-0 w-full h-[100px] bg-gradient-to-t from-black/50 to-transparent"
      />
    </div>
  )
}