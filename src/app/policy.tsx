import Link from "next/link";
import { ArrowLeft } from "lucide-react";
export default function Policy({
  title,
  intro,
  sections,
}: {
  title: string;
  intro: string;
  sections: { title: string; text: string }[];
}) {
  return (
    <main id="main-content" className="wrap legal">
      <Link className="text-link" href="/">
        <ArrowLeft size={17} /> Back to CashEarn
      </Link>
      <p className="eyebrow">Private Android preview</p>
      <h1>{title}</h1>
      <p className="lead">{intro}</p>
      <div className="policy-sections">
        {sections.map((s) => (
          <section key={s.title}>
            <h2>{s.title}</h2>
            <p>{s.text}</p>
          </section>
        ))}
      </div>
    </main>
  );
}
