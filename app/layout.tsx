import type { Metadata } from 'next'
import { JetBrains_Mono, Noto_Serif_SC, ZCOOL_XiaoWei } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { ScrollToTop } from '@/components/scroll-to-top'
import './globals.css'

const notoSerifSC = Noto_Serif_SC({ 
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: '--font-noto'
});

const zcoolXiaoWei = ZCOOL_XiaoWei({
  subsets: ["latin"],
  weight: "400",
  variable: '--font-zcool'
});

const jetbrainsMono = JetBrains_Mono({ 
  subsets: ["latin"],
  variable: '--font-jetbrains'
});

export const metadata: Metadata = {
  title: '网安诗人 | CyberSec Poet',
  description: '以诗心探网络，以技艺御安全 - Hack The Box、Vulnlab靶场笔记、OSCP备考心得、渗透测试与安全研究',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="zh-CN" className="dark">
      <body className={`${notoSerifSC.variable} ${zcoolXiaoWei.variable} ${jetbrainsMono.variable} font-sans antialiased`}>
        {children}
        <ScrollToTop />
        <Analytics />
      </body>
    </html>
  )
}
