export default function TitleSlide() {
  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen text-center overflow-hidden">
      {/* Animated background particles */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Floating React atoms */}
        <div className="absolute top-1/4 left-1/4 text-6xl opacity-20 animate-float">⚛️</div>
        <div className="absolute top-1/3 right-1/4 text-5xl opacity-15 animate-float-delay-1">⚛️</div>
        <div className="absolute bottom-1/4 left-1/3 text-7xl opacity-10 animate-float-delay-2">⚛️</div>
        <div className="absolute top-2/3 right-1/3 text-4xl opacity-25 animate-float-delay-3">⚛️</div>
        
        {/* Glowing orbs */}
        <div className="absolute top-20 left-20 w-64 h-64 bg-ocean-aqua/20 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-ocean-cyan/15 rounded-full blur-3xl animate-pulse-slower"></div>
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-ocean-lavender/10 rounded-full blur-3xl animate-pulse-slowest"></div>
        
        {/* Animated lines */}
        <svg className="absolute inset-0 w-full h-full opacity-10">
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

      {/* Content */}
      <div className="relative z-10">
        {/* Spinning React Logo */}
        <div className="mb-8 text-8xl animate-spin-slow filter drop-shadow-[0_0_30px_rgba(97,218,251,0.5)]">
          ⚛️
        </div>
        
        {/* Title with animation */}
        <h1 className="text-9xl font-black bg-gradient-to-r from-ocean-aqua via-ocean-cyan to-ocean-sky bg-clip-text text-transparent mb-8 animate-fade-in-up">
          React
        </h1>
        
        {/* Subtitle */}
        <h2 className="text-5xl font-bold text-ocean-text mb-8 animate-fade-in-up-delay-1">
          Une Introduction Complète
        </h2>
        
        {/* Description */}
        <p className="text-2xl text-ocean-muted mb-12 max-w-3xl animate-fade-in-up-delay-2">
          Découvrez comment React révolutionne le développement web
        </p>
        
        {/* Presenters */}
        <div className="inline-block px-8 py-4 bg-ocean-aqua/10 border-2 border-ocean-aqua/30 rounded-2xl backdrop-blur-sm animate-fade-in-up-delay-3">
          <p className="text-xl text-ocean-aqua font-semibold">
            Présenté par Mohamed Moukhatri & Khadija Ameksa
          </p>
        </div>
        
        {/* Navigation hint */}
        <p className="text-sm text-ocean-muted mt-12 animate-bounce-slow">
          Appuyez sur → ou Espace pour commencer
        </p>
      </div>
    </div>
  )
}
