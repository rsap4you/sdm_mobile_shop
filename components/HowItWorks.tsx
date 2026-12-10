type Step = { title: string; text: string; img: string };

export default function HowItWorks({
  title = "How it Works?",
  subtitle = "Four steps. Zero surprises.",
  steps,
}: {
  title?: string;
  subtitle?: string;
  steps: Step[];
}) {
  return (
    <section className="hiw">
      <h2>{title}</h2>
      <p className="hiw-sub">{subtitle}</p>
      <div className="hiw-grid">
        {steps.map((s, i) => (
          <div className="hiw-card" key={s.title}>
            <div className="hiw-num">
              <span>{i + 1}</span>
              <i />
            </div>
            <img src={s.img} alt={s.title} loading="lazy" />
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}