'use client'
import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const STATS = [
  { icon: '/images/icons/electric-bulb.svg', label: '절약', number: 1.5, unit: '억원', isDecimal: true, desc: 'LED 조명 투자로\n연간 에너지 절약' },
  { icon: '/images/icons/wind-force.svg', label: '절약', number: 40, unit: '톤', isDecimal: false, desc: '재생 에너지 설비\n연간 석유 에너지 절약' },
  { icon: '/images/icons/sun.svg', label: '절감', number: 13, unit: '%', isDecimal: false, desc: '열차단 필름 에너지\n절감 효과' },
  { icon: '/images/icons/outlet.svg', label: '절약', number: 1.4, unit: '억원', isDecimal: true, desc: 'Heat Pump 솔루션\n연간 에너지 절약' },
]

export default function EnergySection() {
  const sectionRef = useRef<HTMLElement>(null)
  const numberRefs = useRef<(HTMLSpanElement | null)[]>([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      // sec-header 애니메이션
      const header = sectionRef.current?.querySelector('.sec-header')
      if (header) {
        const label = header.querySelector('.sec-header__label')
        const heading = header.querySelector('.sec-header__heading')
        const tl = gsap.timeline({ scrollTrigger: { trigger: header, start: 'top 65%' } })
        if (label) tl.from(label, { opacity: 0, y: 100, duration: 1, ease: 'power3.out' })
        if (heading) tl.from(heading, { opacity: 0, y: 100, duration: 1, ease: 'power3.out' }, '<0.15')
      }

      // decor/animal/visual 등장
      gsap.timeline({ scrollTrigger: { trigger: '.energy__decor', start: 'top 65%' } })
        .from('.energy__decor', { x: 189, y: 87, opacity: 0, duration: 1.2, ease: 'power3.out' })
        .from('.energy__animal', { opacity: 0, duration: 1, ease: 'power3.out' }, '<0.2')
        .from('.energy__visual', { opacity: 0, scale: 0.5, duration: 1, ease: 'power3.out', transformOrigin: 'right center' }, '<0.3')

      // body — stat fadeUp + 카운트 업
      gsap.timeline({ scrollTrigger: { trigger: '.energy__body', start: 'top 65%' } })
        .from('.energy__desc', { opacity: 0, y: 100, duration: 1, ease: 'power3.out' })
        .from('.energy__stat', { opacity: 0, y: 100, duration: 1, ease: 'power3.out', stagger: 0.15 }, '<0.3')
        .call(() => {
          STATS.forEach((stat, i) => {
            const el = numberRefs.current[i]
            if (!el) return
            const counter = { val: 0 }
            gsap.to(counter, {
              val: stat.number,
              delay: i * 0.15,
              duration: 2,
              ease: 'power2.out',
              onUpdate() {
                el.textContent = stat.isDecimal ? counter.val.toFixed(1) : String(Math.round(counter.val))
              },
            })
          })
        }, undefined, '<')
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section className="sec energy" ref={sectionRef}>
      <div className="sec-header">
        <div className="sec-header__tit">
          <p className="sec-header__label">Environment</p>
          <h2 className="sec-header__heading">
            에너지 효율화 성과와<br />
            친환경 경영
          </h2>
        </div>
      </div>

      <div className="energy__content">
        <div className="sec-box">
          <div className="energy__decor" aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/energy-decor.svg" alt="" />
            <div className="energy__animal">
              <p>흰수염고래 르미</p>
              <svg width="380" height="130" viewBox="0 0 380 130" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M115.27 29.4531L121.641 66.8579L142.376 40.8438L115.27 29.4531Z" fill="#002F86" />
                <path d="M115.272 29.4538L82.9414 26.3965L101.231 61.9638L106.616 65.8522L121.644 66.8586L115.272 29.4538Z" fill="#002E88" />
                <path d="M101.231 61.9629L92.9062 84.1877L106.616 65.8513L101.231 61.9629Z" fill="#002E88" />
                <path d="M121.645 66.8579H132.416L142.38 40.8438L121.645 66.8579Z" fill="#012C83" />
                <path d="M142.379 40.8438L138.947 92.9406L132.414 66.8579L142.379 40.8438Z" fill="#002678" />
                <path d="M142.382 40.8438L171.442 98.7732L139.281 87.939L142.382 40.8438Z" fill="#002F86" />
                <path d="M106.617 65.8516L138.948 92.9407L132.416 66.858L106.617 65.8516Z" fill="#E5E5E5" />
                <path d="M92.9062 84.188L138.947 92.9407L106.616 65.8516L92.9062 84.188Z" fill="#FEFDFA" />
                <path d="M138.946 92.9414L128.578 115.654L171.438 98.774L138.946 92.9414Z" fill="#B2B2B2" />
                <path d="M216.988 103.257L251.524 85.957L228.136 94.0845L216.988 103.257Z" fill="#DADADA" />
                <path d="M228.137 94.084L196.792 98.7729L185.887 109.607L216.99 103.256L228.137 94.084Z" fill="#B2B2B2" />
                <path d="M196.789 98.7734H171.438L128.578 115.654L187.478 109.608L196.789 98.7734Z" fill="#9D9D9C" />
                <path d="M92.9075 84.1875L86.375 115.234L128.581 115.653L138.949 92.9402L92.9075 84.1875Z" fill="#DADADA" />
                <path d="M55.8414 87.9387L54.9453 111.909L86.3712 115.234L92.9037 84.1875L55.8414 87.9387Z" fill="#E5E5E5" />
                <path d="M16.4062 75.6406L26.2005 102.943L54.9471 111.909L55.8432 87.9386L16.4062 75.6406Z" fill="#EFEFEF" />
                <path d="M1.22656 75.8541L5.14248 81.8926L26.2006 102.943L16.4063 75.6406L1.22656 75.8541Z" fill="#F4F4F4" />
                <path d="M16.4074 75.6414L4.57006 45.0146L0 71.9665L1.22765 75.8549L16.4074 75.6414Z" fill="#002F85" />
                <path d="M47.5071 37.4053L16.4038 75.6411L4.56641 45.0143L47.5071 37.4053Z" fill="#00338E" />
                <path d="M47.5096 37.4053L55.8432 87.9391L16.4062 75.6411L47.5096 37.4053Z" fill="#003592" />
                <path d="M47.5078 37.406L82.9392 26.3965L101.228 61.9638L92.9038 84.1887L55.8415 87.9398L47.5078 37.406Z" fill="#003996" />
                <path d="M57.7949 0L82.9392 26.3953L47.5078 37.4048L57.7949 0Z" fill="#013894" />
                <path d="M27.7617 14.7301L47.5116 37.4048L57.7987 0L27.7617 14.7301Z" fill="#003994" />
                <path d="M4.56641 45.0152L27.7572 14.7314L47.5071 37.4061L4.56641 45.0152Z" fill="#013894" />
                <path d="M82.9412 26.3953L94.205 4.03325L57.7969 0L82.9412 26.3953Z" fill="#00338B" />
                <path d="M122.289 17.3691L82.9414 26.3962L94.2053 4.03418L122.289 17.3691Z" fill="#00348D" />
                <path d="M115.272 29.4536L122.289 17.3691L82.9414 26.3963L115.272 29.4536Z" fill="#003284" />
                <path d="M142.376 40.8444L122.286 17.3691L115.27 29.4537L142.376 40.8444Z" fill="#013186" />
                <path d="M165.23 26.2591L122.289 17.3691L142.379 40.8444L165.23 26.2591Z" fill="#003994" />
                <path d="M251.523 85.9567L228.135 94.0842L196.79 98.7732H171.439L142.379 40.8438L179.154 47.0957L218.582 60.8499L244.668 64.6011L267.195 63.7624L251.523 85.9567Z" fill="#012A7D" />
                <path d="M165.229 26.2588L197.892 40.8441L240.832 62.6496L244.668 64.6014L218.582 60.8502L179.154 47.096L142.379 40.8441L165.229 26.2588Z" fill="#00348D" />
                <path d="M253.073 62.375L267.195 63.7626L244.667 64.6013L240.832 62.6495L253.073 62.375Z" fill="#003F95" />
                <path d="M304.829 29.5906L294.049 40.2875L275.105 47.6526L265.965 55.8487L253.07 62.3751L267.193 63.7627L294.084 59.3864L334.364 51.602C334.364 51.602 370.754 39.487 379.285 32.0914L336.012 44.1759L296.334 51.2589L302.051 42.0869L304.829 29.583V29.5906Z" fill="#003F95" />
                <path d="M139.281 87.9395L178.548 110.34L198.728 119.024L218.012 124.246C218.012 124.246 239.858 129.477 243.694 129.202C243.694 129.202 217.761 118.963 214.185 116.805C210.61 114.647 191.371 104.339 179.776 102.395L171.451 98.7812L139.29 87.9471L139.281 87.9395Z" fill="#002D81" />
                <path d="M139.281 87.9395L138.949 92.941L178.539 110.34L139.281 87.9395Z" fill="#002678" />
              </svg>
            </div>
          </div>
          <div className="sec-visual energy__visual">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/energy-img1.jpg" alt="IFC 건물" />
          </div>
        </div>
        <div className="energy__body">
          <p className="energy__desc">
            이상기후 현상에 능동적으로 대응하며,<br />
            혁신적 에너지 효율화를 통해<br />
            온실가스 감축 성과를 달성하고,<br />
            친환경 건물 운영으로 환경 보호를 실천하고 있습니다.
          </p>

          <div className="sec-grid">
            {STATS.map((stat, i) => (
              <div className="energy__stat" key={i}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={stat.icon} alt="" className="energy__stat-icon" />
                <p className="energy__stat-label">{stat.label}</p>
                <div className="energy__stat-value">
                  <span
                    className="energy__stat-number"
                    ref={(el) => { numberRefs.current[i] = el }}
                  >
                    {stat.isDecimal ? stat.number.toFixed(1) : stat.number}
                  </span>
                  <span className="energy__stat-unit">{stat.unit}</span>
                </div>
                <div className="energy__stat-divider" role="presentation"></div>
                <p className="energy__stat-desc">
                  {stat.desc.split('\n').map((line, j) => (
                    <span key={j}>{line}{j < stat.desc.split('\n').length - 1 && <br />}</span>
                  ))}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
