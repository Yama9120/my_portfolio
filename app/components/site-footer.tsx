const github = process.env.NEXT_PUBLIC_MY_GITHUB ?? 'https://github.com/Yama9120';
const linkedin = process.env.NEXT_PUBLIC_MY_LINKEDIN;
const email = process.env.NEXT_PUBLIC_MY_EMAIL;
const myName = process.env.NEXT_PUBLIC_MY_NAME;

const links = [
  email && { label: 'Email', text: email, href: `mailto:${email}` },
  github && { label: 'GitHub', text: github.replace(/^https?:\/\//, ''), href: github },
  { label: 'Qiita', text: 'qiita.com/80ryu', href: 'https://qiita.com/80ryu' },
  linkedin && { label: 'LinkedIn', text: linkedin.replace(/^https?:\/\/(www\.)?/, ''), href: linkedin },
].filter(Boolean) as { label: string; text: string; href: string }[];

export default function SiteFooter() {
  return (
    <footer id="contact" className="on-band mt-28 bg-band text-white md:mt-40">
      <div className="mx-auto max-w-[1240px] px-5 pb-10 pt-16 md:px-8 md:pt-24">
        <h2 className="font-display text-3xl font-black md:text-4xl">Contact</h2>

        <dl className="mt-8 grid gap-y-6 md:mt-10 md:grid-cols-2 md:gap-x-10">
          {links.map((link) => (
            <div key={link.label}>
              <dt className="text-sm font-bold text-white/75">{link.label}</dt>
              <dd className="mt-1">
                <a
                  href={link.href}
                  target={link.href.startsWith('mailto:') ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  className="break-all text-lg font-bold underline decoration-white/40 decoration-2 underline-offset-[6px] transition-colors hover:text-sun hover:decoration-sun md:text-xl"
                >
                  {link.text}
                </a>
              </dd>
            </div>
          ))}
        </dl>

        <p className="mt-16 text-xs text-white/70">
          © {new Date().getFullYear()} {myName}
        </p>
      </div>
    </footer>
  );
}
