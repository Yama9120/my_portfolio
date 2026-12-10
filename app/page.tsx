import Image from 'next/image';
import Link from 'next/link';
import FeaturedWork from './components/featured-work';
import SectionHeading from './components/section-heading';
import WorkIndex from './components/work-index';
import { projects } from './lib/data/projects';
import { skills, type Skill } from './lib/data/skills';

const myName = process.env.NEXT_PUBLIC_MY_NAME;
const univName = process.env.NEXT_PUBLIC_UNIV_NAME;

// トップの説明文
const heroLead =
  '個人でのゲーム開発、チームでの Web サービス開発、デザインの仕事に取り組んできました。職種や分野の間をつなげるエンジニアを目指しています。';

// トップに並べる3つの分野。それぞれ代表作の詳細ページへのリンクになる
const fields = [
  { title: 'ゲーム開発', body: 'Unreal Engine 5 と C++ で、個人でゲームを開発しています。', slug: 'just-leave-bed' },
  { title: 'チームでのWeb開発', body: '大学の食堂の混雑状況を確認できるサービスなどを、チームで開発しています。', slug: 'cafeteria-congestion' },
  { title: 'デザイン', body: 'ポスターやノベルティの制作、WebサービスのUIデザインを担当しています。', slug: 'design-works' },
];

// 自己紹介の「開発で大事にしていること」
const principles = [
  {
    title: '引っかかりのない手触り',
    body: '処理落ちやカクつきは、使う人の集中を切ってしまいます。最適化を後回しにせず、動かしたときに違和感が出ないかを作りながら確かめます。',
  },
  {
    title: '自分以外も手を入れやすい作り',
    body: '仕組みを作る部分と、見た目や数値を調整する部分を分けて作ります。プログラマー以外の職種でも、調整や試作ができる状態を目指しています。',
  },
  {
    title: '認識合わせは動くもので',
    body: '言葉や文章だけでは議論がまとまりにくいので、早い段階でプロトタイプやモックを作り、関係者と認識を揃えてから進めます。',
  },
];

const skillCategories: Skill['category'][] = [
  'ゲームエンジン',
  'フロントエンド',
  'バックエンド',
  'デザイン',
  'その他',
  '授業で使用',
];

export default function Page() {
  // 注目作品（featured）はゲームを先頭にして大きく見せる
  const featured = projects
    .filter((project) => project.featured)
    .sort((a, b) => Number(b.category === 'game') - Number(a.category === 'game'));
  const others = projects.filter((project) => !project.featured);
  const [lead, ...restFeatured] = featured;

  return (
    <main>
      {/* ---------- トップ ---------- */}
      <section className="on-band mt-14 overflow-x-clip bg-band text-white">
        <div className="mx-auto max-w-[1240px] md:px-8 md:pb-16 md:pt-20">
          {/*
            スマホ：写真を画面いっぱいに敷き、その左下に見出しを重ねる（最初の1画面）。
            PC：左に見出し、右に写真を並べる。
          */}
          <div className="relative max-md:flex max-md:h-[calc(100svh-3.5rem)] max-md:min-h-[480px] max-md:items-end md:grid md:grid-cols-12 md:items-center md:gap-x-10">
            <div className="max-md:absolute max-md:inset-0 md:relative md:col-span-4 md:col-start-9 md:row-start-1 md:animate-fade-up md:[animation-delay:200ms]">
              {/* PCでは写真の後ろに、右下へずらした青い板を敷く */}
              <span aria-hidden className="absolute inset-0 translate-x-5 translate-y-5 animate-plate rounded-xl bg-main max-md:hidden" />
              <div className="relative h-full overflow-hidden bg-ink md:aspect-[4/5] md:rounded-xl">
                <Image
                  src="/images/about/my_image.jpg"
                  alt="プロフィール写真"
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  priority
                  className="object-cover max-md:object-[50%_30%]"
                />
              </div>
              {/* スマホでは文字が読めるよう、下側を濃紺でぼかす */}
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-band from-10% via-band/70 via-35% to-transparent to-65% md:hidden" />
            </div>

            <div className="relative max-md:px-5 max-md:pb-8 md:col-span-7 md:row-start-1">
              {myName && <p className="text-sm font-bold">{myName} のポートフォリオ</p>}
              <h1 className="mt-3 font-display text-[1.625rem] font-black leading-[1.45] sm:text-[2.25rem] lg:text-[2.75rem]">
                <span className="block overflow-hidden">
                  <span className="block animate-rise">Game / Web / Design</span>
                </span>
                <span className="block overflow-hidden">
                  <span className="block animate-rise [animation-delay:120ms]">分野をまたいでつくる</span>
                </span>
              </h1>
              <p className="mt-5 max-w-[30em] animate-fade-up leading-loose text-white/90 [animation-delay:300ms] max-md:hidden">
                {heroLead}
              </p>
              <div className="mt-5 flex animate-fade-up flex-wrap gap-3 [animation-delay:400ms] md:mt-7">
                <Link
                  href="/#works"
                  className="rounded-md border-2 border-sun bg-sun px-6 py-3 text-sm font-bold text-on-sun transition-colors hover:border-white hover:bg-white"
                >
                  作品を見る
                </Link>
                <Link
                  href="/#about"
                  className="rounded-md border-2 border-white/70 px-6 py-3 text-sm font-bold transition-colors hover:bg-white hover:text-on-sun"
                >
                  自己紹介を読む
                </Link>
              </div>
            </div>
          </div>

          {/* 3つの分野。スマホでは次の1画面をまるごと使う */}
          <div className="max-md:flex max-md:min-h-[calc(100svh-3.5rem)] max-md:flex-col max-md:justify-center max-md:px-5 max-md:py-12 md:mt-16">
            <p className="mb-8 leading-loose text-white/90 md:hidden">{heroLead}</p>
            <ul className="grid gap-x-10 md:grid-cols-3">
              {fields.map((field, index) => (
                <li
                  key={field.slug}
                  className="animate-fade-up border-t border-white/25"
                  style={{ animationDelay: `${600 + index * 100}ms` }}
                >
                  <Link href={`/projects/${field.slug}`} className="group block py-5 max-md:py-6">
                    <span className="block font-display text-lg font-black underline-offset-4 group-hover:text-sun group-hover:underline max-md:text-xl">
                      {field.title}
                    </span>
                    <span className="mt-1.5 block text-sm leading-relaxed text-white/85 max-md:text-[15px]">{field.body}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ---------- 自己紹介 ---------- */}
      <section id="about" className="mx-auto mt-24 max-w-[1240px] px-5 md:mt-32 md:px-8">
        <SectionHeading title="About" />
        <div className="grid gap-x-10 gap-y-6 md:grid-cols-12">
          <div className="md:col-span-5" data-reveal>
            <p className="jp-heading font-display text-2xl font-black leading-[1.6] md:text-[2rem] md:leading-[1.6]">
              自分たちが作ったもので誰かの心を動かす体験をつくりたい
            </p>
            {(myName || univName) && (
              <p className="mt-6 text-sm leading-relaxed text-ink/70">
                {myName && <span className="block text-base font-bold text-ink">{myName}</span>}
                {univName}
              </p>
            )}
          </div>
          <div className="md:col-span-7" data-reveal style={{ '--reveal-delay': '120ms' } as React.CSSProperties}>
            <div className="max-w-[40em] space-y-5 leading-loose text-ink/85">
              <p>
                小学生の頃からゲーム業界に興味があり、イラストや3Dモデリングなど、そのとき手が届く方法でゲームづくりに触れてきました。ゲームだけに絞らず情報分野を幅広く学びたいと考えて大学に進み、プログラミングは大学でPCを手にしてから始めました。
              </p>
              <p>
                プログラミング未経験で参加したハッカソンをきっかけに、Web開発のアルバイトを始めました。最初はポスター制作などのデザイン業務を担当し、現在はWebアプリケーションの開発も行っています。
              </p>
              <p>
                ゲームの魅力は、コントローラーを握るだけで別の世界に没頭できることだと考えています。その没入感を処理の重さやバグで薄れさせないよう、Unreal Engine 5 と C++ での個人開発では、キャラクター挙動の細かい手触りに力を入れています。
              </p>
              <p>
                将来は「ゲーム制作の何でも屋」として、制作に携わりながら、幅広い部署や職種の架け橋になることが目標です。
              </p>
              <p>趣味はゲーム、イラスト、VTuberやストリーマーの配信視聴です。</p>
            </div>
          </div>
        </div>

        <div className="mt-12 rounded-xl bg-surface p-6 md:mt-16 md:p-10" data-reveal>
          <h3 className="font-display text-xl font-black md:text-2xl">開発で大事にしていること</h3>
          <dl className="mt-6 grid gap-x-10 gap-y-7 md:grid-cols-3">
            {principles.map((principle) => (
              <div key={principle.title}>
                <dt className="jp-heading font-bold leading-relaxed">{principle.title}</dt>
                <dd className="mt-1.5 text-[15px] leading-loose text-ink/80">{principle.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ---------- 作品 ---------- */}
      <section id="works" className="mx-auto mt-24 max-w-[1240px] px-5 md:mt-36 md:px-8">
        <SectionHeading title="Works" note={`全${projects.length}件`} />

        {lead && <FeaturedWork project={lead} size="large" />}

        {restFeatured.length > 0 && (
          <div className="mt-14 grid gap-x-10 gap-y-12 md:mt-20 md:grid-cols-2">
            {restFeatured.map((project) => (
              <FeaturedWork key={project.id} project={project} size="medium" />
            ))}
          </div>
        )}

        <div className="mt-16 md:mt-24">
          <h3 className="mb-2 font-display text-xl font-black md:text-2xl">Others</h3>
          <WorkIndex projects={others} />
          <p className="mt-8">
            <Link
              href="/works"
              className="inline-block rounded-md border-2 border-ink px-5 py-2.5 text-sm font-bold transition-colors hover:bg-ink hover:text-paper"
            >
              種類で絞り込んで見る
            </Link>
          </p>
        </div>
      </section>

      {/* ---------- スキル ---------- */}
      <section id="skills" className="mx-auto mt-24 max-w-[1240px] px-5 md:mt-36 md:px-8">
        <SectionHeading title="Skills" />
        <p className="-mt-4 mb-10 text-sm leading-relaxed text-ink/70 md:-mt-6">
          ●の数は習熟度です。1 = ドキュメントを見ながら使える、3 = 自分のプロジェクトで活用できる、5 = 他者にアドバイスできる
        </p>
        <div className="grid gap-x-12 gap-y-12 md:grid-cols-2">
          {skillCategories.map((category) => {
            const items = skills.filter((skill) => skill.category === category);
            if (items.length === 0) return null;
            return (
              <div key={category} data-reveal>
                <h3 className="font-display text-lg font-black">{category}</h3>
                <ul className="mt-2 divide-y divide-ink/10">
                  {items.map((skill) => (
                    <li key={skill.id} className="grid grid-cols-[1.5rem_1fr_auto] items-center gap-x-3 py-3.5">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={skill.icon} alt="" width={24} height={24} loading="lazy" className="h-6 w-6 object-contain" />
                      <span className="font-bold">{skill.name}</span>
                      <span className="flex gap-1" role="img" aria-label={`習熟度 ${skill.level} / 5`}>
                        {[1, 2, 3, 4, 5].map((step) => (
                          <span
                            key={step}
                            className={`size-2.5 rounded-full ${step <= skill.level ? 'bg-main' : 'bg-ink/15'}`}
                          />
                        ))}
                      </span>
                      <span className="col-span-2 col-start-2 mt-1 text-[13px] leading-relaxed text-ink/70">
                        {skill.description}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
