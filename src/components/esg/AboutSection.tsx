'use client'
import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.timeline({
        scrollTrigger: { trigger: '.about__tit', start: 'top 65%' },
        defaults: { ease: 'power3.out' },
      })
        .from('.about__heading', { opacity: 0, y: 100, duration: 1 })
        .from('.about__desc', { opacity: 0, y: 100, duration: 1 }, '<0.2')

      gsap.timeline({
        scrollTrigger: { trigger: '.about__diagram', start: 'top 65%' },
        defaults: { ease: 'power3.out' },
      })
        .from('.about__diagram-circles', { opacity: 0, duration: 0.8 })
        .from('.about__diagram-env', { opacity: 0, duration: 1 }, '<0.2')
        .from('.about__diagram-social', { opacity: 0, duration: 1 }, '<')
        .from('.about__diagram-gov', { opacity: 0, duration: 1 }, '<')
        .from('.about__diagram-esg', { opacity: 0, duration: 1 }, '<0.4')
        .from('.about__diagram-shapes.shape1', { opacity: 0, x: 60, y: -80, duration: 0.6 }, '<0.2')
        .from('.about__diagram-shapes.shape2', { opacity: 0, x: -100, y: -60, duration: 0.6 }, '<0.2')
        .from('.about__diagram-shapes.shape3', { opacity: 0, x: 80, y: 70, duration: 0.6 }, '<0.2')

      gsap.timeline({ scrollTrigger: { trigger: '.about__items', start: 'top 65%' } })
        .from('.about__item', { opacity: 0, y: 100, duration: 1, ease: 'power3.out', stagger: 0.1 })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section className="about" ref={sectionRef}>
      <div className="about__inner">
        <div className="about__tit">
          <h2 className="about__heading">IFC Mall<br />ESG Commitment</h2>
          <p className="about__desc">
            ESG 경영은 이익 추구를 넘어 환경을 생각하고, 사회와 소통하며, 투명하게 운영하는 진정성 있는 기업 경영입니다.<br />
            IFC Mall은 이러한 철학으로 지속가능한 공간을 만들고, 더 좋은 사회를 위해 함께 노력하고 있습니다.
          </p>
        </div>

        <div className="about__diagram">
          <div className="about__diagram-shapes shape1">
            <svg xmlns="http://www.w3.org/2000/svg" width="171" height="160" viewBox="0 0 171 160" fill="none">
              <polygon points="140.267,0 32.112,8.38 0,159.198 170.731,88.565" fill="#AEE551">
                <animate id="s1a1" attributeName="points" from="140.267,0 32.112,8.38 0,159.198 170.731,88.565" to="155,22 15,25 18,138 155,108" dur="2s" begin="0;s1a3.end" fill="freeze" />
                <animate id="s1a2" attributeName="points" from="155,22 15,25 18,138 155,108" to="122,8 48,0 8,175 178,70" dur="2s" begin="s1a1.end" fill="freeze" />
                <animate id="s1a3" attributeName="points" from="122,8 48,0 8,175 178,70" to="140.267,0 32.112,8.38 0,159.198 170.731,88.565" dur="2s" begin="s1a2.end" fill="freeze" />
              </polygon>
            </svg>
          </div>
          <div className="about__diagram-shapes shape2">
            <svg xmlns="http://www.w3.org/2000/svg" width="220" height="155" viewBox="0 0 220 155" fill="none">
              <polygon points="191.798,45.165 219.904,124.403 162.574,154.5 0,81.454 91.277,0" fill="#E8468A">
                <animate id="s2a1" attributeName="points" from="191.798,45.165 219.904,124.403 162.574,154.5 0,81.454 91.277,0" to="175,60 208,108 175,138 16,94 108,16" dur="2.5s" begin="0.6s;s2a3.end" fill="freeze" />
                <animate id="s2a2" attributeName="points" from="175,60 208,108 175,138 16,94 108,16" to="205,32 218,140 148,152 8,66 76,10" dur="2.5s" begin="s2a1.end" fill="freeze" />
                <animate id="s2a3" attributeName="points" from="205,32 218,140 148,152 8,66 76,10" to="191.798,45.165 219.904,124.403 162.574,154.5 0,81.454 91.277,0" dur="2.5s" begin="s2a2.end" fill="freeze" />
              </polygon>
            </svg>
          </div>
          <div className="about__diagram-shapes shape3">
            <svg xmlns="http://www.w3.org/2000/svg" width="165" height="135" viewBox="0 0 165 135" fill="none">
              <polygon points="164.769,134.656 147.497,25.687 0,0 44.579,80.266" fill="#6DD0F4">
                <animate id="s3a1" attributeName="points" from="164.769,134.656 147.497,25.687 0,0 44.579,80.266" to="148,142 160,10 14,10 62,62" dur="1.5s" begin="1.2s;s3a3.end" fill="freeze" />
                <animate id="s3a2" attributeName="points" from="148,142 160,10 14,10 62,62" to="158,120 132,38 6,12 30,98" dur="1.5s" begin="s3a1.end" fill="freeze" />
                <animate id="s3a3" attributeName="points" from="158,120 132,38 6,12 30,98" to="164.769,134.656 147.497,25.687 0,0 44.579,80.266" dur="1.5s" begin="s3a2.end" fill="freeze" />
              </polygon>
            </svg>
          </div>

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="about__diagram-circles" src="/images/about-circle-image.svg" alt="" />

          <div className="about__diagram-env">
            <p className="about__diagram-name">Environment</p>
            <p className="about__diagram-text">친환경 운영과 에너지 효율화를 통해<br />지속가능한 미래를 만들어갑니다.</p>
          </div>

          <p className="about__diagram-esg">ESG</p>

          <div className="about__diagram-social">
            <p className="about__diagram-name">Social</p>
            <p className="about__diagram-text">사람과 지역이 함께 성장하는 지속가능한<br />사회를 만들어갑니다.</p>
          </div>

          <div className="about__diagram-gov">
            <p className="about__diagram-name">Governance</p>
            <p className="about__diagram-text">책임경영과 투명한 소통으로 신뢰받는<br />문화를 만들어갑니다.</p>
          </div>
        </div>

        <div className="about__items">
          <div className="about__item">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/icons/global.svg" alt="" className="about__item-icon" />
            <h3 className="about__item-name">기후변화 대응</h3>
            <p className="about__item-desc">온실가스 감축과 에너지 절약을<br />통해 건강한 지구를 지켜갑니다.</p>
          </div>
          <div className="about__item">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/icons/umbrage.svg" alt="" className="about__item-icon" />
            <h3 className="about__item-name">지속가능한 건물</h3>
            <p className="about__item-desc">친환경 인증과 스마트 빌딩 관리로<br />지속가능한 공간을 운영합니다.</p>
          </div>
          <div className="about__item">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/icons/heart.svg" alt="" className="about__item-icon" />
            <h3 className="about__item-name">함께하는 성장</h3>
            <p className="about__item-desc">문화 프로그램·기부·교육 지원을<br />통해 사회적 가치를 실천합니다.</p>
          </div>
          <div className="about__item">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/icons/cogwheel.svg" alt="" className="about__item-icon" />
            <h3 className="about__item-name">책임 있는 운영</h3>
            <p className="about__item-desc">윤리적 의사결정과 체계적 관리로<br />책임 있는 기업 운영을 실현합니다.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
