'use client'
import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function EnvManageSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // sec-header 애니메이션
      const header = sectionRef.current?.querySelector('.sec-header')
      if (header) {
        const label = header.querySelector('.sec-header__label')
        const heading = header.querySelector('.sec-header__heading')
        const desc = header.querySelector('.sec-header__desc')
        const tl = gsap.timeline({ scrollTrigger: { trigger: header, start: 'top 65%' } })
        if (label) tl.from(label, { opacity: 0, y: 100, duration: 1, ease: 'power3.out' })
        if (heading) tl.from(heading, { opacity: 0, y: 100, duration: 1, ease: 'power3.out' }, '<0.15')
        if (desc) tl.from(desc, { opacity: 0, y: 100, duration: 1, ease: 'power3.out' }, '<0.15')
      }

      // 롤링 배너 등장 애니메이션
      gsap.timeline({ scrollTrigger: { trigger: '.env-manage__banner', start: 'top 65%' } })
        .from('.env-manage__track', { opacity: 0, x: -100, duration: 1, ease: 'power3.out' })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const handleMouseEnter = () => trackRef.current?.classList.add('is-paused')
  const handleMouseLeave = () => trackRef.current?.classList.remove('is-paused')

  return (
    <section className="sec env-manage" ref={sectionRef}>
      <div className="sec-header">
        <div className="sec-header__tit">
          <p className="sec-header__label">Environment</p>
          <h2 className="sec-header__heading">
            더 나은 미래를 위한<br />
            친환경 빌딩 관리와 스마트 솔루션
          </h2>
        </div>
        <p className="sec-header__desc">환경 친화적 빌딩 관리로 미래를 설계하고 다양한 혁신을 통해 지구를 지켜갑니다.</p>
      </div>

      <div className="env-manage__banner" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
        <div className="env-manage__track" ref={trackRef}>
          {/* 원본 */}
          <div className="env-manage__card">
            <div className="env-manage__card-img">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/env-manage-img1.jpg" alt="생분해형 봉투" />
            </div>
            <p className="env-manage__card-txt">생분해형 봉투 사용으로<br />환경 보호</p>
          </div>
          <div className="env-manage__card">
            <div className="env-manage__card-img">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/env-manage-img2.jpg" alt="전기차 충전소" />
            </div>
            <p className="env-manage__card-txt">전기차 충전소 확대로<br />친환경 인프라 강화</p>
          </div>
          <div className="env-manage__card">
            <div className="env-manage__card-img">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/env-manage-img3.jpg" alt="절수형 도기" />
            </div>
            <p className="env-manage__card-txt">절수형 도기 설치로<br />물 사용량 절감</p>
          </div>
          <div className="env-manage__card">
            <div className="env-manage__card-img">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/env-manage-img4.jpg" alt="탄소절감 카펫" />
            </div>
            <p className="env-manage__card-txt">탄소절감 카펫과<br />친환경 청소 방식 적용</p>
          </div>
          <div className="env-manage__card">
            <div className="env-manage__card-img">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/env-manage-img5.jpg" alt="저녹스 버너" />
            </div>
            <p className="env-manage__card-txt">저녹스 버너 설치로<br />질소산화물 배출 감소</p>
          </div>
          <div className="env-manage__card">
            <div className="env-manage__card-img">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/env-manage-img6.jpg" alt="BMS Green Operation" />
            </div>
            <p className="env-manage__card-txt">효율적인 에너지 사용을 위한<br />BMS Green Operation</p>
          </div>
          {/* 무한 루프용 복사본 */}
          <div className="env-manage__card" aria-hidden="true">
            <div className="env-manage__card-img">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/env-manage-img1.jpg" alt="" />
            </div>
            <p className="env-manage__card-txt">생분해형 봉투 사용으로<br />환경 보호</p>
          </div>
          <div className="env-manage__card" aria-hidden="true">
            <div className="env-manage__card-img">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/env-manage-img2.jpg" alt="" />
            </div>
            <p className="env-manage__card-txt">전기차 충전소 확대로<br />친환경 인프라 강화</p>
          </div>
          <div className="env-manage__card" aria-hidden="true">
            <div className="env-manage__card-img">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/env-manage-img3.jpg" alt="" />
            </div>
            <p className="env-manage__card-txt">절수형 도기 설치로<br />물 사용량 절감</p>
          </div>
          <div className="env-manage__card" aria-hidden="true">
            <div className="env-manage__card-img">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/env-manage-img4.jpg" alt="" />
            </div>
            <p className="env-manage__card-txt">탄소절감 카펫과<br />친환경 청소 방식 적용</p>
          </div>
          <div className="env-manage__card" aria-hidden="true">
            <div className="env-manage__card-img">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/env-manage-img5.jpg" alt="" />
            </div>
            <p className="env-manage__card-txt">저녹스 버너 설치로<br />질소산화물 배출 감소</p>
          </div>
          <div className="env-manage__card" aria-hidden="true">
            <div className="env-manage__card-img">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/env-manage-img6.jpg" alt="" />
            </div>
            <p className="env-manage__card-txt">효율적인 에너지 사용을 위한<br />BMS Green Operation</p>
          </div>
        </div>
      </div>
    </section>
  )
}
