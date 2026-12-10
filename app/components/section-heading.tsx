type SectionHeadingProps = {
  title: string;
  note?: string;
};

export default function SectionHeading({ title, note }: SectionHeadingProps) {
  return (
    <div className="mb-8 flex items-baseline gap-4 md:mb-12" data-reveal>
      <h2 className="font-display text-3xl font-black md:text-4xl">{title}</h2>
      {note && <p className="text-sm text-ink/60">{note}</p>}
    </div>
  );
}
