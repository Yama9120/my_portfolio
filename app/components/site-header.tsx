import Link from 'next/link';

// ヘッダーに出す英語表記の名前。未設定なら「Portfolio」と出す
const myNameEn = process.env.NEXT_PUBLIC_MY_NAME_EN;

const navItems = [
  { label: 'About', href: '/#about' },
  { label: 'Works', href: '/#works' },
  { label: 'Skills', href: '/#skills' },
  { label: 'Contact', href: '/#contact' },
];

export default function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-paper/90 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-[1240px] items-center justify-between gap-4 px-5 md:px-8">
        <Link href="/" className="truncate font-display text-sm font-black sm:text-base">
          {myNameEn ?? 'Portfolio'}
        </Link>
        <nav className="flex shrink-0 gap-3 font-display text-xs font-bold sm:gap-8 sm:text-sm">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="underline-offset-8 transition-colors hover:text-main hover:underline"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
