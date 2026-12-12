export default function Stars({ value }: { value: number }) {
  return (
    <span
      className="stars-fill"
      style={{ ["--pct" as string]: `${(value / 5) * 100}%` }}
      role="img"
      aria-label={`${value} out of 5 stars`}
    >
      ★★★★★
    </span>
  );
}