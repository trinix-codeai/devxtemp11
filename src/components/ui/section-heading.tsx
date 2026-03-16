type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
  action?: React.ReactNode;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
}: SectionHeadingProps) {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl space-y-3">
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="display text-4xl leading-none text-slate-900 md:text-5xl">{title}</h2>
        <p className="max-w-xl text-sm leading-7 text-slate-600 md:text-base">{description}</p>
      </div>
      {action}
    </div>
  );
}
