import Link from 'next/link';

const github = process.env.NEXT_PUBLIC_MY_GITHUB ?? 'https://github.com/Yama9120';
const linkedin = process.env.NEXT_PUBLIC_MY_LINKEDIN;
const email = process.env.NEXT_PUBLIC_MY_EMAIL;
const myName = process.env.NEXT_PUBLIC_MY_NAME;

// アイコンのSVGパス（viewBox は各アイコンに合わせている）
const icons = {
  github: {
    viewBox: '0 0 16 16',
    path: 'M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z',
  },
  linkedin: {
    viewBox: '0 0 24 24',
    path: 'M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z',
  },
  email: {
    viewBox: '0 0 24 24',
    path: 'M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z',
  },
};

type Contact = { label: string; href: string; icon?: keyof typeof icons; text?: string };

const contacts = [
  github && { label: 'GitHub', href: github, icon: 'github' },
  { label: 'Qiita', href: 'https://qiita.com/80ryu', text: 'Q' },
  linkedin && { label: 'LinkedIn', href: linkedin, icon: 'linkedin' },
  email && { label: 'Email', href: `mailto:${email}`, icon: 'email' },
].filter(Boolean) as Contact[];

const pageLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/#about' },
  { label: 'Works', href: '/#works' },
  { label: 'Skills', href: '/#skills' },
];

const headingClass = 'font-display text-lg font-black';

export default function SiteFooter() {
  return (
    <footer id="contact" className="on-band mt-28 bg-band text-white md:mt-40">
      <div className="mx-auto max-w-[1240px] px-5 pb-8 pt-14 md:px-8 md:pt-20">
        <div className="grid gap-x-10 gap-y-10 md:grid-cols-3">
          <div>
            <h2 className={headingClass}>Contact</h2>
            <ul className="mt-4 flex flex-wrap gap-3">
              {contacts.map((contact) => {
                const icon = contact.icon ? icons[contact.icon] : undefined;
                return (
                  <li key={contact.label}>
                    <a
                      href={contact.href}
                      target={contact.href.startsWith('mailto:') ? undefined : '_blank'}
                      rel="noopener noreferrer"
                      aria-label={contact.label}
                      title={contact.label}
                      className="flex size-12 items-center justify-center rounded-md border border-white/30 transition-colors hover:border-sun hover:bg-sun hover:text-on-sun"
                    >
                      {icon ? (
                        <svg viewBox={icon.viewBox} aria-hidden className="size-6 fill-current">
                          <path d={icon.path} />
                        </svg>
                      ) : (
                        <span aria-hidden className="font-display text-xl font-black">
                          {contact.text}
                        </span>
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <div>
            <h2 className={headingClass}>Links</h2>
            <ul className="mt-4 space-y-2 text-[15px]">
              {pageLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-white/85 underline-offset-4 hover:text-sun hover:underline">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className={headingClass}>Info</h2>
            <div className="mt-4 space-y-2 text-[15px] text-white/85">
              {myName && <p>{myName}</p>}
              <p>Game / Web / Design</p>
              {email && (
                <p>
                  <a href={`mailto:${email}`} className="break-all underline-offset-4 hover:text-sun hover:underline">
                    {email}
                  </a>
                </p>
              )}
            </div>
          </div>
        </div>

        <p className="mt-12 border-t border-white/20 pt-6 text-center text-xs text-white/70">
          © {new Date().getFullYear()} {myName ? `${myName}. ` : ''}All rights reserved.
        </p>
      </div>
    </footer>
  );
}
