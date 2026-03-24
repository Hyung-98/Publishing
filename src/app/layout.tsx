import type { Metadata } from 'next'
import { Chakra_Petch, Lato, Noto_Sans_KR } from 'next/font/google'
import '@/styles/sustainability.scss'

const chakraPetch = Chakra_Petch({
  weight: '700',
  subsets: ['latin'],
  variable: '--font-chakra-petch',
  display: 'swap',
})

const lato = Lato({
  weight: '700',
  subsets: ['latin'],
  variable: '--font-lato',
  display: 'swap',
})

const notoSansKR = Noto_Sans_KR({
  weight: ['400', '500', '700'],
  subsets: ['latin'],
  variable: '--font-noto-sans-kr',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'IFC Mall ESG',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="ko"
      className={`${chakraPetch.variable} ${lato.variable} ${notoSansKR.variable}`}
    >
      <body>{children}</body>
    </html>
  )
}
