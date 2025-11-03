import { useState, useEffect } from 'react'
import Slide from './components/Slide'
import TitleSlide from './slides/TitleSlide'
import ObjectivesSlide from './slides/ObjectivesSlide'
import WhatIsReact from './slides/WhatIsReact'
import WhyReact from './slides/WhyReact'
import ImperativeVsDeclarative from './slides/ImperativeVsDeclarative'
import ImperativeVsDeclarativeExplained from './slides/ImperativeVsDeclarativeExplained'
import ImperativeExample from './slides/ImperativeExample'
import DeclarativeExample from './slides/DeclarativeExample'
import CompositionIntro from './slides/CompositionIntro'
import ComponentsExplained from './slides/ComponentsExplained'
import CompositionExample from './slides/CompositionExample'
import JSXIntro from './slides/JSXIntro'
import JSXExplained from './slides/JSXExplained'
import JSXRules from './slides/JSXRules'
import BabelIntro from './slides/BabelIntro'
import BabelTransform from './slides/BabelTransform'
import BabelPipeline from './slides/BabelPipeline'
import ReconciliationIntro from './slides/ReconciliationIntro'
import ReconciliationAlgorithm from './slides/ReconciliationAlgorithm'
import KeysExample from './slides/KeysExample'
import DemoSlide from './slides/DemoSlide'
import BestPractices from './slides/BestPractices'
import QuestionsSlide from './slides/QuestionsSlide'
import ResourcesSlide from './slides/ResourcesSlide'
import ThankYouSlide from './slides/ThankYouSlide'

const slides = [
  TitleSlide,
  ObjectivesSlide,
  WhatIsReact,
  WhyReact,
  ImperativeVsDeclarative,
  ImperativeVsDeclarativeExplained,
  ImperativeExample,
  DeclarativeExample,
  CompositionIntro,
  ComponentsExplained,
  CompositionExample,
  JSXIntro,
  JSXExplained,
  JSXRules,
  BabelIntro,
  BabelTransform,
  BabelPipeline,
  ReconciliationIntro,
  ReconciliationAlgorithm,
  KeysExample,
  DemoSlide,
  BestPractices,
  QuestionsSlide,
  ResourcesSlide,
  ThankYouSlide,
]

export default function App() {
  const [current, setCurrent] = useState(0)
  const [isFullscreen, setIsFullscreen] = useState(false)

  // Toggle fullscreen
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen()
      setIsFullscreen(true)
    } else {
      document.exitFullscreen()
      setIsFullscreen(false)
    }
  }

  // Keyboard navigation
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault()
        setCurrent(prev => Math.min(prev + 1, slides.length - 1))
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault()
        setCurrent(prev => Math.max(prev - 1, 0))
      } else if (e.key === 'Home') {
        setCurrent(0)
      } else if (e.key === 'End') {
        setCurrent(slides.length - 1)
      } else if (e.key === 'f' || e.key === 'F') {
        toggleFullscreen()
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [])

  // Track fullscreen changes
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement)
    }
    document.addEventListener('fullscreenchange', handleFullscreenChange)
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange)
  }, [])

  const CurrentSlide = slides[current]

  return (
    <div className="relative">
      <Slide>
        <CurrentSlide />
      </Slide>
      
      {/* Navigation */}
      <div className="fixed bottom-8 right-8 flex items-center gap-4">
        <button
          onClick={() => setCurrent(prev => Math.max(prev - 1, 0))}
          disabled={current === 0}
          className="px-4 py-2 bg-react-blue/20 hover:bg-react-blue/30 disabled:opacity-30 rounded-lg transition"
        >
          ←
        </button>
        <span className="text-react-blue font-bold">
          {current + 1} / {slides.length}
        </span>
        <button
          onClick={() => setCurrent(prev => Math.min(prev + 1, slides.length - 1))}
          disabled={current === slides.length - 1}
          className="px-4 py-2 bg-react-blue/20 hover:bg-react-blue/30 disabled:opacity-30 rounded-lg transition"
        >
          →
        </button>
      </div>

      {/* Fullscreen Button */}
      <div className="fixed bottom-8 left-8">
        <button
          onClick={toggleFullscreen}
          className="px-4 py-2 bg-ocean-aqua/20 hover:bg-ocean-aqua/30 rounded-lg transition-all duration-200 flex items-center gap-2 text-ocean-aqua font-medium"
          title="Press F for fullscreen"
        >
          {isFullscreen ? (
            <>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
              Exit Fullscreen
            </>
          ) : (
            <>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
              </svg>
              Fullscreen
            </>
          )}
        </button>
      </div>

      {/* Progress Bar */}
      <div className="fixed bottom-0 left-0 right-0 h-1 bg-slate-800">
        <div
          className="h-full bg-gradient-to-r from-react-blue to-purple-500 transition-all duration-300"
          style={{ width: `${((current + 1) / slides.length) * 100}%` }}
        />
      </div>
    </div>
  )
}
