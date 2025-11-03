export default function Slide({ children, center = false }) {
  return (
    <div className={`slide relative overflow-hidden ${center ? 'items-center text-center' : ''}`}>
      {/* Animated background - same as title slide */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Floating React atoms */}
        <div className="absolute top-1/4 left-1/4 text-6xl opacity-10 animate-float">⚛️</div>
        <div className="absolute top-1/3 right-1/4 text-5xl opacity-8 animate-float-delay-1">⚛️</div>
        <div className="absolute bottom-1/4 left-1/3 text-7xl opacity-6 animate-float-delay-2">⚛️</div>
        <div className="absolute top-2/3 right-1/3 text-4xl opacity-12 animate-float-delay-3">⚛️</div>
        
        {/* Glowing orbs */}
        <div className="absolute top-20 left-20 w-64 h-64 bg-ocean-aqua/10 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-ocean-cyan/8 rounded-full blur-3xl animate-pulse-slower"></div>
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-ocean-lavender/6 rounded-full blur-3xl animate-pulse-slowest"></div>
        
        {/* Animated lines */}
        <svg className="absolute inset-0 w-full h-full opacity-5">
          <line x1="10%" y1="20%" x2="90%" y2="80%" stroke="url(#gradient1)" strokeWidth="2" className="animate-draw" />
          <line x1="90%" y1="20%" x2="10%" y2="80%" stroke="url(#gradient2)" strokeWidth="2" className="animate-draw-delay" />
          <defs>
            <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#61dafb" stopOpacity="0" />
              <stop offset="50%" stopColor="#61dafb" stopOpacity="1" />
              <stop offset="100%" stopColor="#61dafb" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#00D9FF" stopOpacity="0" />
              <stop offset="50%" stopColor="#00D9FF" stopOpacity="1" />
              <stop offset="100%" stopColor="#00D9FF" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Content with higher z-index */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  )
}
