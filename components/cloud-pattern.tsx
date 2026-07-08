"use client"

export function MountainPattern({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 440 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <g stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round">
        {/* 主峰 - 5层弧线，从外到内依次收窄上移 */}
        <path d="M 45,75 C 100,8 340,8 395,75" />
        <path d="M 65,73 C 112,20 328,20 375,73" />
        <path d="M 85,70 C 124,32 316,32 355,70" />
        <path d="M 105,67 C 136,44 304,44 335,67" />
        <path d="M 125,64 C 150,54 290,54 315,64" />

        {/* 左侧副峰 - 3层弧线 */}
        <path d="M 5,75 C 42,38 148,48 190,70" />
        <path d="M 12,73 C 48,46 140,54 182,68" />
        <path d="M 20,71 C 55,54 133,59 173,66" />

        {/* 右侧副峰 - 3层弧线（与左侧对称） */}
        <path d="M 250,70 C 292,48 398,38 435,75" />
        <path d="M 258,68 C 300,54 392,46 428,73" />
        <path d="M 267,66 C 307,59 385,54 420,71" />
      </g>
    </svg>
  )
}

export function CloudPattern({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 200 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid slice"
    >
      {/* 祥云纹 - 中国传统云纹图案 */}
      <defs>
        <linearGradient id="cloudGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="currentColor" stopOpacity="0.1" />
          <stop offset="50%" stopColor="currentColor" stopOpacity="0.3" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0.1" />
        </linearGradient>
      </defs>
      
      {/* 左侧祥云 */}
      <g stroke="url(#cloudGradient)" strokeWidth="1.5" fill="none">
        {/* 云头 - 螺旋形 */}
        <path d="M20 30 Q25 20 35 25 Q45 20 50 30 Q55 25 60 30" />
        <path d="M25 35 Q30 30 38 32 Q46 28 52 35" />
        {/* 云尾 - 飘逸的曲线 */}
        <path d="M20 30 Q15 35 10 32 Q5 35 0 30" />
        <path d="M60 30 Q65 28 75 30 Q85 28 95 32" />
      </g>

      {/* 右侧祥云 */}
      <g stroke="url(#cloudGradient)" strokeWidth="1.5" fill="none" transform="translate(100, 0)">
        <path d="M20 30 Q25 20 35 25 Q45 20 50 30 Q55 25 60 30" />
        <path d="M25 35 Q30 30 38 32 Q46 28 52 35" />
        <path d="M20 30 Q15 35 10 32 Q5 35 0 30" />
        <path d="M60 30 Q65 28 75 30 Q85 28 95 32" />
      </g>
    </svg>
  )
}

export function CloudDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`relative w-full overflow-hidden ${className}`}>
      <svg
        className="w-full h-16 text-primary/20"
        viewBox="0 0 1200 60"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="dividerGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="currentColor" stopOpacity="0" />
            <stop offset="20%" stopColor="currentColor" stopOpacity="0.5" />
            <stop offset="50%" stopColor="currentColor" stopOpacity="1" />
            <stop offset="80%" stopColor="currentColor" stopOpacity="0.5" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
          </linearGradient>
        </defs>
        
        {/* 中央装饰 - 回纹 + 云纹组合 */}
        <g stroke="url(#dividerGradient)" strokeWidth="1" fill="none">
          {/* 左边延伸线 */}
          <path d="M0 30 L450 30" />
          
          {/* 左侧云纹装饰 */}
          <path d="M450 30 Q460 20 475 25 Q490 18 500 28" />
          <path d="M455 35 Q465 28 480 32" />
          
          {/* 中央菱形装饰 */}
          <path d="M550 15 L600 30 L550 45 L500 30 Z" strokeWidth="1.5" />
          <path d="M560 22 L600 30 L560 38 L520 30 Z" strokeWidth="1" />
          
          {/* 右侧云纹装饰 */}
          <path d="M700 28 Q710 18 725 25 Q740 20 750 30" />
          <path d="M720 32 Q735 28 745 35" />
          
          {/* 右边延伸线 */}
          <path d="M750 30 L1200 30" />
        </g>
      </svg>
    </div>
  )
}

export function OctagonGeometricPattern({ position = "top-left" }: { position?: "top-left" | "top-right" }) {
  const isRight = position === "top-right"

  return (
    <svg
      className={`w-72 h-72 text-accent opacity-50 ${isRight ? 'scale-x-[-1]' : ''}`}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g stroke="currentColor" strokeWidth="1.5" fill="none">
        {/* 八边形外框 */}
        <path d="M 58 15 L 142 15 L 185 58 L 185 142 L 142 185 L 58 185 L 15 142 L 15 58 Z" />

        {/* 内层八边形轮廓线 */}
        <path d="M 65 25 L 135 25 L 175 65 L 175 135 L 135 175 L 65 175 L 25 135 L 25 65 Z" />

        {/* 中心大正方形 */}
        <rect x="70" y="70" width="60" height="60" />

        {/* 中心十字分割 */}
        <line x1="100" y1="70" x2="100" y2="130" />
        <line x1="70" y1="100" x2="130" y2="100" />

        {/* 中心小正方形 */}
        <rect x="85" y="85" width="30" height="30" />

        {/* 上边 - 横向结构线 */}
        <line x1="58" y1="40" x2="142" y2="40" />
        <line x1="65" y1="55" x2="135" y2="55" />

        {/* 下边 - 横向结构线 */}
        <line x1="58" y1="160" x2="142" y2="160" />
        <line x1="65" y1="145" x2="135" y2="145" />

        {/* 左边 - 竖向结构线 */}
        <line x1="40" y1="58" x2="40" y2="142" />
        <line x1="55" y1="65" x2="55" y2="135" />

        {/* 右边 - 竖向结构线 */}
        <line x1="160" y1="58" x2="160" y2="142" />
        <line x1="145" y1="65" x2="145" y2="135" />

        {/* 连接中心到边缘的线 - 上 */}
        <line x1="70" y1="55" x2="70" y2="70" />
        <line x1="100" y1="25" x2="100" y2="70" />
        <line x1="130" y1="55" x2="130" y2="70" />

        {/* 连接中心到边缘的线 - 下 */}
        <line x1="70" y1="130" x2="70" y2="145" />
        <line x1="100" y1="130" x2="100" y2="175" />
        <line x1="130" y1="130" x2="130" y2="145" />

        {/* 连接中心到边缘的线 - 左 */}
        <line x1="55" y1="70" x2="70" y2="70" />
        <line x1="25" y1="100" x2="70" y2="100" />
        <line x1="55" y1="130" x2="70" y2="130" />

        {/* 连接中心到边缘的线 - 右 */}
        <line x1="130" y1="70" x2="145" y2="70" />
        <line x1="130" y1="100" x2="175" y2="100" />
        <line x1="130" y1="130" x2="145" y2="130" />

        {/* 左上角小方格 */}
        <rect x="40" y="40" width="15" height="15" />
        <line x1="40" y1="55" x2="55" y2="55" />
        <line x1="55" y1="40" x2="55" y2="55" />

        {/* 右上角小方格 */}
        <rect x="145" y="40" width="15" height="15" />
        <line x1="145" y1="55" x2="160" y2="55" />
        <line x1="145" y1="40" x2="145" y2="55" />

        {/* 左下角小方格 */}
        <rect x="40" y="145" width="15" height="15" />
        <line x1="40" y1="145" x2="55" y2="145" />
        <line x1="55" y1="145" x2="55" y2="160" />

        {/* 右下角小方格 */}
        <rect x="145" y="145" width="15" height="15" />
        <line x1="145" y1="145" x2="160" y2="145" />
        <line x1="145" y1="145" x2="145" y2="160" />

        {/* 上边小方格 */}
        <rect x="85" y="40" width="30" height="15" />

        {/* 下边小方格 */}
        <rect x="85" y="145" width="30" height="15" />

        {/* 左边小方格 */}
        <rect x="40" y="85" width="15" height="30" />

        {/* 右边小方格 */}
        <rect x="145" y="85" width="15" height="30" />

        {/* 斜角连接线 - 左上 */}
        <line x1="25" y1="65" x2="40" y2="55" />
        <line x1="65" y1="25" x2="55" y2="40" />

        {/* 斜角连接线 - 右上 */}
        <line x1="175" y1="65" x2="160" y2="55" />
        <line x1="135" y1="25" x2="145" y2="40" />

        {/* 斜角连接线 - 左下 */}
        <line x1="25" y1="135" x2="40" y2="145" />
        <line x1="65" y1="175" x2="55" y2="160" />

        {/* 斜角连接线 - 右下 */}
        <line x1="175" y1="135" x2="160" y2="145" />
        <line x1="135" y1="175" x2="145" y2="160" />
      </g>
    </svg>
  )
}

export function CornerCloud({ position = "top-left" }: { position?: "top-left" | "top-right" | "bottom-left" | "bottom-right" }) {
  const transforms: Record<string, string> = {
    "top-left": "",
    "top-right": "scale(-1, 1)",
    "bottom-left": "scale(1, -1)",
    "bottom-right": "scale(-1, -1)"
  }

  return (
    <svg
      className="w-24 h-24 text-primary/15"
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ transform: transforms[position] }}
    >
      <g stroke="currentColor" strokeWidth="1" fill="none">
        {/* 角落祥云装饰 */}
        <path d="M5 50 Q15 40 25 45 Q35 38 45 48 Q55 42 60 50" />
        <path d="M10 55 Q20 50 30 52 Q40 48 48 55" />
        <path d="M5 50 Q0 55 5 60 Q0 65 5 70" />
        
        {/* 回纹边角 */}
        <path d="M0 5 L20 5 L20 0" />
        <path d="M0 15 L10 15 L10 0" />
        <path d="M5 0 L5 10 L0 10" />
      </g>
    </svg>
  )
}
