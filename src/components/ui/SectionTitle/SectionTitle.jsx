function SectionTitle({ title, subtitle, center = true }) {
  return (
    <div className={center ? "text-center" : ""}>
      {subtitle && (
        <p className="mb-2 text-sm font-semibold uppercase tracking-[0.25em] text-(--color-primary)">
          {subtitle}
        </p>
      )}

      <h2 className="text-4xl font-black">{title}</h2>
    </div>
  );
}

export default SectionTitle;
