function PageIntro({ eyebrow, title, description, align = 'left' }) {
  const alignment = align === 'center' ? 'text-center items-center' : 'text-left items-start';

  return (
    <div className={`flex flex-col gap-3 ${alignment}`}>
      {eyebrow ? (
        <span className="inline-flex rounded-full bg-sun-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-ink-900">
          {eyebrow}
        </span>
      ) : null}
      <h1 className="max-w-3xl font-display text-4xl leading-tight text-ink-900 sm:text-5xl">
        {title}
      </h1>
      <p className="max-w-2xl text-sm leading-7 text-ink-600 sm:text-base">{description}</p>
    </div>
  );
}

export default PageIntro;
