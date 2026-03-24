'use client'
import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function EnvironmentSection() {
  const sectionRef = useRef<HTMLElement>(null)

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

      const items = gsap.utils.toArray<HTMLElement>('.environment__item', sectionRef.current)
      items.forEach((item, index) => {
        if (index === 0) {
          gsap.timeline({ scrollTrigger: { trigger: '.environment__decor', start: 'top 65%' } })
            .from('.environment__decor', { x: -189, y: -87, opacity: 0, duration: 1.2, ease: 'power3.out' })
            .from('.environment__animal', { opacity: 0, duration: 1, ease: 'power3.out' }, '<0.1')
            .from(item.querySelector('.environment__item-img'), { opacity: 0, scale: 0.5, duration: 1, ease: 'power3.out', transformOrigin: 'left center' }, '<0.2')
            .from(item.querySelector('.environment__item-txt'), { opacity: 0, y: 100, duration: 1, ease: 'power3.out' }, '<0.3')
        } else {
          gsap.timeline({ scrollTrigger: { trigger: item, start: 'top 65%' } })
            .from(item.querySelector('.environment__item-img'), { opacity: 0, scale: 0.5, duration: 1, ease: 'power3.out', transformOrigin: 'left center' })
            .from(item.querySelector('.environment__item-txt'), { opacity: 0, y: 100, duration: 1, ease: 'power3.out' }, '<0.3')
        }
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section className="sec environment" ref={sectionRef}>
      <div className="sec-header">
        <div className="sec-header__tit">
          <p className="sec-header__label">Environment</p>
          <h2 className="sec-header__heading">
            모두를 위한 공간,<br />
            친환경 건축물 인증으로 지켜갑니다.
          </h2>
        </div>
        <p className="sec-header__desc">
          지구 환경 보호와 지속가능한 미래를 위해 에너지 효율화와<br />
          친환경 운영을 실천하며 더 나은 환경을 만들어가고 있습니다.
        </p>
      </div>

      <div className="environment__content">
        <div className="environment__decor" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/env-decor-image.svg" alt="" />
          <div className="environment__animal">
            <svg xmlns="http://www.w3.org/2000/svg" width="157" height="101" viewBox="0 0 157 101" fill="none" aria-hidden="true">
              <path d="M87.4769 92.7368L84.9254 91.7803L86.1412 101.003L86.4383 101.003L87.3187 93.9352L87.4769 92.7368Z" fill="#151515" />
              <path d="M84.9247 91.7805L87.4761 92.737L87.318 93.9354L87.9968 93.9381L94.6589 93.9544L95.2013 93.9544L97.9735 93.9598L105.309 93.9761L83.9598 91.6582L83.8862 91.824L84.4286 91.7778L84.9247 91.7805Z" fill="#E23A25" />
              <path d="M84.9291 91.7801L84.433 91.7773L83.4734 101.003L86.1448 101.003L84.9291 91.7801Z" fill="#201F1F" />
              <path d="M84.43 91.7773L83.8875 91.8235L77.8524 92.348L77.4871 92.4757L77.6425 92.7312L78.065 93.4322L78.354 93.9159L83.4705 101.003L84.43 91.7773Z" fill="#191919" />
              <path d="M77.8564 92.348L83.8915 91.8235L83.9651 91.6578L72.7835 91.6333L77.6465 92.7311L77.4912 92.4757L77.8564 92.348Z" fill="#E23A25" />
              <path d="M77.6442 92.7312L72.7812 91.6334L60.0186 91.6035L78.0667 93.4323L77.6442 92.7312Z" fill="#D72326" />
              <path d="M78.0629 93.4323L60.0148 91.6035L60.3147 93.8753L78.3519 93.916L78.0629 93.4323Z" fill="#CB1F26" />
              <path d="M145.723 15.2964L142.291 9.3833L114.468 20.8181L145.723 15.2964Z" fill="#201F1F" />
              <path d="M114.462 20.8179L142.285 9.38306L119.652 1.94824L114.462 20.8179Z" fill="#5BC2C6" />
              <path d="M144.429 42.65L145.61 29.7151L114.466 20.8184L144.429 42.65Z" fill="#212121" />
              <path d="M144.426 42.65L114.463 20.8184L142.06 54.1718L144.426 42.65Z" fill="#75CCD0" />
              <path d="M156.215 24.3095L145.72 15.2959L135.629 24.3122L156.215 24.3095Z" fill="white" />
              <path d="M135.632 24.3122L145.723 15.2959L114.468 20.8177L135.632 24.3122Z" fill="#1F1E1E" />
              <path d="M156.215 24.3096L135.629 24.3123L145.609 29.7145L156.215 24.3096Z" fill="#E4E4E4" />
              <path d="M145.61 29.7151L135.63 24.3129L114.466 20.8184L145.61 29.7151Z" fill="#171717" />
              <path d="M118.915 87.0631L142.063 54.1716L97.6091 49.3428L118.915 87.0631Z" fill="#F69786" />
              <path d="M97.6091 49.343L142.063 54.1718L114.466 20.8184L97.6091 49.343Z" fill="#5BC2C6" />
              <path d="M97.6083 49.343L114.465 20.8184L79.5302 28.6662L97.6083 49.343Z" fill="#43B7B6" />
              <path d="M111.963 91.606L118.914 87.0625L90.5433 82.9565L111.963 91.606Z" fill="#F48161" />
              <path d="M90.5433 82.9571L118.914 87.0631L97.6088 49.3428L90.5433 82.9571Z" fill="#F5886E" />
              <path d="M90.5403 82.9571L97.6058 49.3428L64.4426 80.9679L90.5403 82.9571Z" fill="#F48161" />
              <path d="M90.5433 82.9569L64.4456 80.9678L63.1999 82.1553L72.7814 91.6336L90.5433 82.9569Z" fill="#F0593A" />
              <path d="M50.6344 93.854L60.3167 93.8757L50.8851 91.585L50.6344 93.854Z" fill="#C01F25" />
              <path d="M105.31 93.9756L111.961 91.606L90.5412 82.9565L105.31 93.9756Z" fill="#F37050" />
              <path d="M105.309 93.9756L90.54 82.9565L83.9598 91.6577L105.309 93.9756Z" fill="#EA5536" />
              <path d="M50.8851 91.585L60.3167 93.8757L60.0168 91.604L50.8851 91.585Z" fill="#CB1F26" />
              <path d="M50.8857 91.5848L60.0175 91.6038L61.2659 84.0005L59.8566 85.3429L56.4929 86.025L50.8857 91.5848Z" fill="#E24529" />
              <path d="M61.2635 84.0004L60.015 91.6037L72.7776 91.6336L63.1962 82.1553L61.2635 84.0004Z" fill="#E24529" />
              <path d="M50.8853 91.5847L56.4925 86.0249L43.4001 88.6717L50.8853 91.5847Z" fill="#DC3626" />
              <path d="M50.887 91.5849L43.4017 88.6719L42.6957 88.8159L50.6362 93.854L50.887 91.5849Z" fill="#BB1F24" />
              <path d="M72.7814 91.6332L83.963 91.6577L90.5433 82.9565L72.7814 91.6332Z" fill="#E74E34" />
              <path d="M50.6331 93.8535L42.6926 88.8154L41.2479 89.1062L41.2942 89.3698L44.3963 90.8562L50.6331 93.8535Z" fill="#BB1F24" />
              <path d="M41.2972 89.37L41.2508 89.1064L36.6904 90.0276L33.9645 89.8401L4.08306e-06 100.009L41.2972 89.37Z" fill="#D6D6D6" />
              <path d="M79.5302 28.6659L114.465 20.8181L111.328 4.43213L79.5302 28.6659Z" fill="#27AAA7" />
              <path d="M119.653 1.94824L111.325 4.43195L114.463 20.8179L119.653 1.94824Z" fill="#43B7B6" />
              <path d="M128.435 3.01808e-08L119.652 1.94838L142.285 9.3832L128.435 3.01808e-08Z" fill="#75CCD0" />
              <path d="M128.435 2.66943e-08L142.285 9.3832L131.325 1.92392L128.435 2.66943e-08Z" fill="#75CCD0" />
              <path d="M79.5276 28.6665L31.0096 89.6369L76.0739 41.0823L79.5276 28.6665Z" fill="#D6D6D6" />
              <path d="M76.0745 41.082L31.0102 89.6366L33.3544 89.7997L33.9623 89.8404L36.6882 90.0279L76.0745 41.082Z" fill="#FBFCFC" />
              <path d="M76.0745 41.082L36.6882 90.0279L41.2486 89.1067L42.6933 88.816L43.3993 88.672L56.4918 86.0252L59.8555 85.3431L76.0745 41.082Z" fill="white" />
              <path d="M76.074 41.082L59.855 85.3431L61.2643 84.0007L63.1969 82.1556L64.4426 80.9681L97.6058 49.3429L76.074 41.082Z" fill="white" />
              <path d="M76.074 41.0823L97.6058 49.3432L79.5277 28.6665L76.074 41.0823Z" fill="#CBE091" />
              <path d="M33.3573 89.7993L0.000606082 98.8075L0.000606097 100.009L33.9651 89.8401L33.3573 89.7993Z" fill="white" />
              <path d="M4.07953e-06 100.009L10.8518 99.9327L41.2972 89.3701L4.07953e-06 100.009Z" fill="#D6D6D6" />
              <path d="M41.2972 89.3701L10.8517 99.9327L21.6899 99.8566L41.2972 89.3701Z" fill="#D6D6D6" />
              <path d="M99.3948 101.004L97.9746 93.96L95.2024 93.9546L99.1495 101.004L99.3948 101.004Z" fill="#181818" />
              <path d="M99.1526 101.004L95.2056 93.9546L94.6631 93.9546L96.3422 101.004L99.1526 101.004Z" fill="#181818" />
              <path d="M87.9989 93.938L96.3401 101.003L94.661 93.9543L87.9989 93.938Z" fill="#151515" />
              <path d="M21.6894 99.8566L44.3987 90.8565L41.2967 89.3701L21.6894 99.8566Z" fill="#D6D6D6" />
            </svg>
            <p>팔색조 보미</p>
          </div>
        </div>

        <div className="environment__items">
          <div className="environment__item">
            <div className="environment__item-img">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/environment-img1.jpg" alt="IFC 일몰" />
            </div>
            <div className="environment__item-txt">
              <h3 className="environment__item-heading">LEED &amp; WELL 인증으로<br />지속가능한 건물 운영 실천</h3>
              <p className="environment__item-desc">IFC Mall은 국제적으로 인정받는<br />친환경 건축물 인증을 보유하고 있습니다.</p>
            </div>
          </div>

          <div className="environment__item">
            <div className="environment__item-img">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/environment-img2.jpg" alt="IFC몰 클로즈업" />
            </div>
            <div className="environment__item-txt">
              <h3 className="environment__item-heading">지속가능성을 높이는<br />온실가스 감축 실천</h3>
              <p className="environment__item-desc">에너지 절약 활동을 통해<br />다수의 표창 및 상장을 수상한 경력이 있습니다.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
