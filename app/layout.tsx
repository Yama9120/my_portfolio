import type { Metadata } from 'next';
import { Archivo, Zen_Kaku_Gothic_New } from 'next/font/google';
import SiteHeader from './components/site-header';
import SiteFooter from './components/site-footer';
import ClickRipple from './components/click-ripple';
import RevealObserver from './components/reveal-observer';
import './globals.css';

// 見出しの英数字用。幅広のグロテスクで引き締める
const archivo = Archivo({
  subsets: ['latin'],
  axes: ['wdth'],
  variable: '--font-archivo',
  display: 'swap',
});

// 日本語の見出しと本文用
const zen = Zen_Kaku_Gothic_New({
  weight: ['400', '500', '700', '900'],
  subsets: ['latin'],
  variable: '--font-zen',
  display: 'swap',
  preload: false,
});

const myName = process.env.NEXT_PUBLIC_MY_NAME;

export const metadata: Metadata = {
  title: {
    default: myName ? `${myName} | Portfolio` : 'Portfolio',
    template: myName ? `%s | ${myName}` : '%s | Portfolio',
  },
  description: 'Unreal Engine 5 / C++ でのゲーム開発を中心に、Web開発やデザインの制作物をまとめたポートフォリオ',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja" className={`${archivo.variable} ${zen.variable}`}>
      <body>
        <noscript>
          <style>{`[data-reveal]{opacity:1;transform:none;clip-path:none}`}</style>
        </noscript>
        <SiteHeader />
        {children}
        <SiteFooter />
        <RevealObserver />
        <ClickRipple />
      </body>
    </html>
  );
}
