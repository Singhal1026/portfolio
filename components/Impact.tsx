import { SectionLabel } from "./About";

interface Stat {
  value: string;
  label: string;
  description: string;
}

const stats: Stat[] = [
  {
    value: "60–70%",
    label: "Cost Reduction",
    description:
      "Document processing costs cut at Kent RO by replacing licensed UiPath + Adobe with an open-source LLM pipeline.",
  },
  {
    value: "70%",
    label: "Processing Time Saved",
    description:
      "Purchase order extraction time reduced versus the previous UI-based workflow — in production today.",
  },
  {
    value: "800+",
    label: "LeetCode Problems",
    description:
      "Top 10% global ranking. Strong DSA fundamentals that underpin every engineering decision.",
  },
  {
    value: "3+",
    label: "Certifications",
    description:
      "Google Cloud Big Data & ML Fundamentals, Tata Data Visualisation (TCS), CampusX Data Science Mentorship.",
  },
];

export default function Impact() {
  return (
    <section id="impact" className="section-padding bg-gray-900 text-white">
      <div className="max-content">
        <p className="text-xs font-semibold tracking-widest uppercase text-accent mb-2">
          Impact
        </p>
        <h2 className="text-3xl sm:text-4xl font-bold mt-2 mb-10">
          Outcomes, not just outputs.
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((s) => (
            <div key={s.label} className="border-t border-gray-700 pt-6">
              <p className="text-3xl font-bold text-accent mb-2">{s.value}</p>
              <p className="text-sm font-semibold text-white mb-2">{s.label}</p>
              <p className="text-xs text-gray-400 leading-relaxed">{s.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
