'use client'
import { useEffect, useRef, useCallback } from 'react'
import gsap from 'gsap'
import Swiper from 'swiper'
import 'swiper/css'

const PANEL_COUNT = 3
const BANNER_SPEED = 5

export default function SocialSection() {
  const outerRef = useRef<HTMLDivElement>(null)
  const swiperElRef = useRef<HTMLDivElement>(null)
  const bannerTrackRef = useRef<HTMLDivElement>(null)
  const bannerElRef = useRef<HTMLDivElement>(null)
  const swiperInstanceRef = useRef<Swiper | null>(null)
  const currentPanelRef = useRef(0)
  const isAnimatingRef = useRef(false)
  const bannerDistRef = useRef(0)
  const enteredSocialRef = useRef(false)
  const panelAnimPlayedRef = useRef([false, false, false])

  const calcBannerDist = useCallback(() => {
    const bannerEl = bannerElRef.current
    const bannerTrack = bannerTrackRef.current
    if (!bannerEl || !bannerTrack) return 0
    const style = getComputedStyle(bannerEl)
    const visibleW = bannerEl.offsetWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight)
    return Math.max(0, bannerTrack.offsetWidth - visibleW)
  }, [])

  const updateOuterHeight = useCallback(() => {
    if (!outerRef.current) return
    const panelZoneLen = (PANEL_COUNT - 1) * window.innerWidth
    outerRef.current.style.height = `${panelZoneLen + bannerDistRef.current + window.innerHeight}px`
  }, [])

  const playPanelAnimation = useCallback((index: number) => {
    if (panelAnimPlayedRef.current[index]) {
      isAnimatingRef.current = false
      return
    }
    panelAnimPlayedRef.current[index] = true
    const done = () => { isAnimatingRef.current = false }

    const UP_FROM = { opacity: 0, y: 100 }
    const UP_TO = (vars = {}) => ({ opacity: 1, y: 0, duration: 1, ease: 'power3.out', ...vars })
    const IN_FROM = { opacity: 0 }
    const IN_TO = (vars = {}) => ({ opacity: 1, duration: 1, ease: 'power3.out', ...vars })
    const RIGHT_FROM = { opacity: 0, x: -100 }
    const RIGHT_TO = (vars = {}) => ({ opacity: 1, x: 0, duration: 1, ease: 'power3.out', ...vars })

    if (index === 0) {
      gsap.timeline({ onComplete: done })
        .fromTo('.social__intro-label', UP_FROM, UP_TO())
        .fromTo('.social__intro-heading', UP_FROM, UP_TO(), '<0.15')
        .fromTo('.social__intro-sub', UP_FROM, UP_TO(), '<0.15')
        .fromTo('.social__intro-card', UP_FROM, UP_TO({ stagger: 0.15 }), '<0.2')
        .fromTo('.social__intro-footnote', IN_FROM, IN_TO(), '<0.2')
    } else if (index === 1) {
      gsap.timeline({ onComplete: done })
        .fromTo('.social__chars-label', UP_FROM, UP_TO())
        .fromTo('.social__chars-heading', UP_FROM, UP_TO(), '<0.15')
        .fromTo('.social__chars-desc', UP_FROM, UP_TO(), '<0.15')
        .fromTo('.social__chars-cta', UP_FROM, UP_TO(), '<0.15')
        .fromTo('.social__chars-animal', UP_FROM, UP_TO({ stagger: 0.15 }), '<0.3')
        .fromTo('.social__chars-names', UP_FROM, UP_TO(), '<0.3')
    } else if (index === 2) {
      const panel3 = swiperElRef.current?.querySelector('.social__panel:last-child')
      const label = panel3?.querySelector('.sec-header__label') ?? null
      const heading = panel3?.querySelector('.sec-header__heading') ?? null
      const tl = gsap.timeline({ onComplete: done })
      if (label) tl.fromTo(label, UP_FROM, UP_TO())
      if (heading) tl.fromTo(heading, UP_FROM, UP_TO(), '<0.15')
      tl.fromTo('.social__banner', RIGHT_FROM, RIGHT_TO(), '<0.3')
    }
  }, [])

  const goToPanel = useCallback((index: number) => {
    currentPanelRef.current = index
    swiperInstanceRef.current?.slideTo(index, 800)
  }, [])

  useEffect(() => {
    if (!outerRef.current || !swiperElRef.current) return

    // 패널 요소 초기 상태 설정
    gsap.set([
      '.social__intro-label', '.social__intro-heading', '.social__intro-sub',
      '.social__intro-card', '.social__chars-label', '.social__chars-heading',
      '.social__chars-desc', '.social__chars-cta', '.social__chars-animal',
      '.social__chars-names',
    ], { opacity: 0, y: 100 })
    gsap.set('.social__intro-footnote', { opacity: 0 })
    gsap.set('.social__banner', { opacity: 0, x: -100 })

    // panel3 sec-header 초기화는 playPanelAnimation에서 처리됨
    const panel3Label = swiperElRef.current.querySelector('.social__panel:last-child .sec-header__label')
    const panel3Heading = swiperElRef.current.querySelector('.social__panel:last-child .sec-header__heading')
    if (panel3Label) gsap.set(panel3Label, { opacity: 0, y: 100 })
    if (panel3Heading) gsap.set(panel3Heading, { opacity: 0, y: 100 })

    gsap.set(bannerTrackRef.current, { force3D: true })

    // bannerDist 계산 및 outer 높이 설정
    bannerDistRef.current = calcBannerDist()
    updateOuterHeight()

    // Swiper 초기화 (바닐라 Swiper API)
    const swiper = new Swiper(swiperElRef.current, {
      direction: 'horizontal',
      speed: 800,
      allowTouchMove: false,
      simulateTouch: false,
      resistanceRatio: 0,
      on: {
        slideChangeTransitionEnd() {
          playPanelAnimation(swiper.activeIndex)
        },
      },
    })
    swiperInstanceRef.current = swiper

    // IntersectionObserver — social 구간 진입 감지
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !enteredSocialRef.current) {
          enteredSocialRef.current = true
          isAnimatingRef.current = true
          playPanelAnimation(0)
        }
      },
      { threshold: 0 },
    )
    observer.observe(outerRef.current)

    // resize — 높이 및 bannerDist 재계산
    const handleResize = () => {
      isAnimatingRef.current = false
      bannerDistRef.current = calcBannerDist()
      updateOuterHeight()
      gsap.set(bannerTrackRef.current, { x: 0, overwrite: true })
      swiper.update()
    }
    window.addEventListener('resize', handleResize)

    // wheel 이벤트 핸들러 (passive: false 필수 — e.preventDefault() 필요)
    const socialStart = () => outerRef.current?.offsetTop ?? 0
    const isInSocial = () => {
      const top = socialStart()
      const outerH = outerRef.current?.offsetHeight ?? 0
      return window.scrollY >= top && window.scrollY < top + outerH - window.innerHeight
    }

    const handleWheel = (e: WheelEvent) => {
      if (!isInSocial()) return
      if (isAnimatingRef.current) {
        e.preventDefault()
        return
      }

      const goingDown = e.deltaY > 0
      const start = socialStart()
      const panelZoneLen = (PANEL_COUNT - 1) * window.innerWidth

      // 배너 구간 (마지막 패널)
      if (currentPanelRef.current === PANEL_COUNT - 1) {
        if (bannerDistRef.current <= 0) return
        const curX = (gsap.getProperty(bannerTrackRef.current, 'x') as number) ?? 0
        const newX = Math.max(-bannerDistRef.current, Math.min(0, curX - e.deltaY * BANNER_SPEED))
        const atStart = curX >= -1
        const atEnd = curX <= -(bannerDistRef.current - 1)

        if (!goingDown && atStart) {
          e.preventDefault()
          isAnimatingRef.current = true
          gsap.set(bannerTrackRef.current, { x: 0, overwrite: true })
          const prev = currentPanelRef.current - 1
          goToPanel(prev)
          window.scrollTo({ top: start + prev * window.innerWidth })
        } else if (goingDown && atEnd) {
          e.preventDefault()
          gsap.set(bannerTrackRef.current, { x: -bannerDistRef.current, overwrite: true })
          window.scrollTo({ top: start + panelZoneLen + bannerDistRef.current })
          return
        } else {
          e.preventDefault()
          isAnimatingRef.current = true
          gsap.to(bannerTrackRef.current, {
            x: newX,
            duration: 0.3,
            ease: 'power2.out',
            lazy: false,
            overwrite: 'auto',
            onComplete: () => { isAnimatingRef.current = false },
          })
          window.scrollTo({ top: start + panelZoneLen + Math.abs(curX) })
        }
        return
      }

      // 패널 구간
      if (!goingDown && currentPanelRef.current === 0) return

      if (goingDown && currentPanelRef.current < PANEL_COUNT - 1) {
        e.preventDefault()
        isAnimatingRef.current = true
        const next = currentPanelRef.current + 1
        goToPanel(next)
        window.scrollTo({ top: start + next * window.innerWidth })
      } else if (!goingDown && currentPanelRef.current > 0) {
        e.preventDefault()
        isAnimatingRef.current = true
        const prev = currentPanelRef.current - 1
        goToPanel(prev)
        window.scrollTo({ top: start + prev * window.innerWidth })
      }
    }

    document.addEventListener('wheel', handleWheel, { passive: false })

    return () => {
      swiper.destroy()
      observer.disconnect()
      window.removeEventListener('resize', handleResize)
      document.removeEventListener('wheel', handleWheel)
    }
  }, [calcBannerDist, updateOuterHeight, playPanelAnimation, goToPanel])

  return (
    <div className="page-panels-outer" ref={outerRef}>
      <div className="page-panels">
        <section className="sec social">
          <div className="social__panels swiper" ref={swiperElRef}>
            <div className="social__track swiper-wrapper">

              {/* Panel 1: Growing Together */}
              <div className="social__panel swiper-slide">
                <div className="social__intro">
                  <div className="social__intro-main">
                    <div className="social__intro-txt">
                      <p className="social__intro-label">Social</p>
                      <h2 className="social__intro-heading">
                        <span>Growing</span>
                        <span>together</span>
                      </h2>
                      <p className="social__intro-sub">지역사회와 함께 성장하는 IFC Mall</p>
                    </div>
                    <div className="social__intro-visual">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img className="social__intro-card social__intro-card--bird" src="/images/social-animal1-1.svg" alt="보미" />
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img className="social__intro-card social__intro-card--dolphin" src="/images/social-animal1-2.svg" alt="르미" />
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img className="social__intro-card social__intro-card--fox" src="/images/social-animal1-3.svg" alt="터미" />
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img className="social__intro-card social__intro-card--bear" src="/images/social-animal1-4.svg" alt="고미" />
                    </div>
                  </div>
                  <p className="social__intro-footnote">IFC Mall과 함께 지속가능한 세상을 꿈꾸는 보미·르미·터미·고미가 ESG 캠페인에 함께합니다.</p>
                </div>
              </div>

              {/* Panel 2: 멸종위기 동물 */}
              <div className="social__panel swiper-slide">
                <div className="social__chars">
                  <div className="social__chars-tit">
                    <p className="social__chars-label">Social</p>
                    <h2 className="social__chars-heading">IFC MALL에 찾아온<br />멸종위기 동물</h2>
                    <div className="social__chars-desc">
                      <p>다양한 기후변화로 멸종 위기에 처한 동물들이 찾아와 쉴 수 있는 복합 쇼핑몰을 꿈꾸며</p>
                      <p>지구온난화에 대한 경각심을 일깨우고 생물 다양성을 보존하기 위한 캠페인입니다.</p>
                    </div>
                    <div className="social__chars-cta">
                      <span>Better life with IFC Mall</span>
                      <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 17 17" fill="none" aria-hidden="true">
                        <path d="M8.50195 0.256836C8.50195 4.61396 4.8161 8.14648 0.269531 8.14648C0.179316 8.14648 0.0895157 8.14241 7.61063e-09 8.13965L7.64077e-09 8.17188C0.0772324 8.16982 0.154671 8.16699 0.232422 8.16699C4.77895 8.16699 8.46478 11.6986 8.46484 16.0557C8.46484 16.1347 8.46139 16.2135 8.45898 16.292L8.51074 16.292C8.5079 16.2067 8.50391 16.1211 8.50391 16.0352C8.50397 11.6781 12.1899 8.14656 16.7363 8.14648C16.8245 8.14648 16.9125 8.1497 17 8.15234L17 8.13867C16.9125 8.14131 16.8245 8.14551 16.7363 8.14551C12.19 8.14544 8.50412 4.61374 8.50391 0.256836C8.50391 0.170997 8.5079 0.0851776 8.51074 7.93752e-09L8.49512 7.95213e-09C8.49797 0.0853053 8.50195 0.170867 8.50195 0.256836Z" fill="#E8468A" />
                      </svg>
                    </div>
                  </div>
                  <div className="social__chars-stage">
                    <div className="social__chars-animals">
                      <div className="social__chars-animal social__chars-animal--bird">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src="https://www.figma.com/api/mcp/asset/71c9e2b4-7584-458e-a7ff-ad3c2e3bd792" alt="보미" />
                      </div>
                      <div className="social__chars-animal social__chars-animal--whale">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src="https://www.figma.com/api/mcp/asset/94ae2ed7-6172-4e55-9d13-f05fc61694f3" alt="르미" />
                      </div>
                      <div className="social__chars-animal social__chars-animal--fox">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src="https://www.figma.com/api/mcp/asset/706ce13b-fb19-4500-a69e-cb3ed7c1878a" alt="터미" />
                      </div>
                      <div className="social__chars-animal social__chars-animal--bear">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src="https://www.figma.com/api/mcp/asset/b9e552cf-0ec3-4c39-82b2-c0dec309bcf6" alt="고미" />
                      </div>
                    </div>
                    <div className="social__chars-names">
                      <p>봄에 찾아온 팔색조 <span className="social__chars-name--bomi">보미</span></p>
                      <p>여름에 찾아온 자유로운 흰수염고래 <span className="social__chars-name--romi">르미</span></p>
                      <p>가을에 찾아온 가을 풍경을 닮은 붉은여우 <span className="social__chars-name--tomi">터미</span></p>
                      <p>겨울에 찾아온 북극곰 <span className="social__chars-name--gomi">고미</span>처럼, 겨울의 포옹</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Panel 3: 사회공헌 활동 */}
              <div className="social__panel swiper-slide">
                <div className="sec-header">
                  <div className="sec-header__tit">
                    <p className="sec-header__label">social</p>
                    <h2 className="sec-header__heading">
                      사람과 마음을 이어주는 사회공헌 활동으로<br />
                      모두가 함께하는 지속가능한 사회를 만들어갑니다.
                    </h2>
                  </div>
                </div>
                <div className="social__banner" ref={bannerElRef}>
                  <div className="social__track" ref={bannerTrackRef}>
                    <div className="social__card">
                      <div className="social__card-img social__card-img--rect">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src="/images/social-img1.png" alt="빈백을 이용한 휴식공간" />
                      </div>
                      <p className="social__card-txt">빈백을 이용한 휴식공간 제공</p>
                    </div>
                    <div className="social__card">
                      <div className="social__card-img">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src="/images/social-img2.png" alt="요가말라 프로젝트" />
                      </div>
                      <p className="social__card-txt">요가말라 프로젝트</p>
                    </div>
                    <div className="social__card">
                      <div className="social__card-img social__card-img--circle">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src="/images/social-img3.png" alt="입주사 플리마켓 기부 캠페인" />
                      </div>
                      <p className="social__card-txt">입주사 플리마켓 기부 캠페인</p>
                    </div>
                    <div className="social__card">
                      <div className="social__card-img">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src="/images/social-img4.png" alt="입주사와 함께하는 가드닝 클럽" />
                      </div>
                      <p className="social__card-txt">입주사와 함께하는 가드닝 클럽</p>
                    </div>
                    <div className="social__card">
                      <div className="social__card-img">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src="/images/social-img5.png" alt="영등포구청과 함께하는 Mental Health Program" />
                      </div>
                      <p className="social__card-txt">영등포구청과 함께하는 Mental Health Program</p>
                    </div>
                    <div className="social__card">
                      <div className="social__card-img social__card-img--circle">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src="/images/social-img6.png" alt="벽화 봉사" />
                      </div>
                      <p className="social__card-txt">벽화 봉사</p>
                    </div>
                    <div className="social__card">
                      <div className="social__card-img">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src="/images/social-img7.png" alt="홀트복지재단 자원봉사" />
                      </div>
                      <p className="social__card-txt">홀트복지재단, 재사용 트리 설치 자원봉사</p>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
