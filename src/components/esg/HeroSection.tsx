'use client'
import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const heroBgImgs = gsap.utils.toArray<HTMLElement>('.hero__bg-img', sectionRef.current)
      const holdTime = 3
      const fadeDur = 1

      gsap.set(heroBgImgs, { opacity: 0 })
      gsap.set(heroBgImgs[0], { opacity: 1 })

      const bgTl = gsap.timeline({ repeat: -1 })
      heroBgImgs.forEach((img, i) => {
        const next = heroBgImgs[(i + 1) % heroBgImgs.length]
        bgTl
          .to(img, { opacity: 0, duration: fadeDur, ease: 'none' }, `+=${holdTime}`)
          .to(next, { opacity: 1, duration: fadeDur, ease: 'none' }, '<')
      })

      gsap.timeline()
        .from('.hero__sub', { opacity: 0, y: 100, duration: 1, ease: 'power3.out' })
        .from('.hero__title', { opacity: 0, y: 100, duration: 1, ease: 'power3.out' }, '<0.2')
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section className="hero" ref={sectionRef}>
      <div className="hero__bg">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/hero-img1.png" alt="" className="hero__bg-img" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/hero-img2.png" alt="" className="hero__bg-img" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/hero-img3.png" alt="" className="hero__bg-img" />
      </div>
      <div className="hero__copy">
        <p className="hero__sub">지속가능한 미래를 위한</p>
        <h1 className="hero__title">IFC Mall ESG</h1>
      </div>
    </section>
  )
}
