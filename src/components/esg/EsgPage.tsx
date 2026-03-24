'use client'
import { useEffect } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import gsap from 'gsap'

import HeroSection from './HeroSection'
import AboutSection from './AboutSection'
import EnvironmentSection from './EnvironmentSection'
import EnvManageSection from './EnvManageSection'
import EnergySection from './EnergySection'
import SocialSection from './SocialSection'
import GovernanceSection from './GovernanceSection'

gsap.registerPlugin(ScrollTrigger)

export default function EsgPage() {
  useEffect(() => {
    history.scrollRestoration = 'manual'
    window.scrollTo(0, 0)

    // @ts-expect-error GSAP 타입 정의에 없는 설정 옵션
    ScrollTrigger.config({ fastScrollEnd: true, limitCallbacks: true })

    const handleLoad = () => ScrollTrigger.refresh()
    window.addEventListener('load', handleLoad)
    return () => window.removeEventListener('load', handleLoad)
  }, [])

  return (
    <>
      <HeroSection />
      <AboutSection />
      <EnvironmentSection />
      <EnvManageSection />
      <EnergySection />
      <SocialSection />
      <GovernanceSection />
    </>
  )
}
