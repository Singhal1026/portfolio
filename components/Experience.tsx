import { SectionLabel } from "./About";

interface Role {
  title: string;
  company: string;
  location: string;
  period: string;
  bullets: string[];
}

const roles: Role[] = [
  {
    title: "Software Engineer",
    company: "Kent RO Systems",
    location: "Noida, UP",
    period: "Mar 2025 – Present",
    bullets: [
      "Replaced a licensed UiPath + Adobe PDF automation workflow with an open-source LLM-based extraction pipeline (Python, PyMuPDF, Ollama), reducing document processing costs by 60–70% and eliminating dependency on proprietary tooling.",
      "Built a layout-independent purchase order extraction system using regex, PDF parsing, and LLM prompting — cutting processing time by 70% compared to the previous UI-based workflow.",
      "Implemented the solution using a locally hosted LLM via Ollama, ensuring sensitive procurement data remained within internal infrastructure to meet data-privacy compliance requirements.",
      "Delivered a fully automated ERP pipeline that removed a manual, error-prone process from the operations team's daily workflow, freeing capacity for higher-value tasks.",
    ],
  },
  {
    title: "Data Science Intern",
    company: "WildNet Technologies",
    location: "Noida, UP",
    period: "Sep 2024 – Nov 2024",
    bullets: [
      "Built time-series forecasting models (LSTM, Prophet) to predict demand and crowd trends, enabling data-driven operational planning from historical behavioral data.",
      "Engineered temporal and categorical features including cyclic encoding and categorical handling, improving predictive performance and stability across forecasting models.",
      "Developed and deployed interactive ML applications using HuggingFace models and Gradio, enabling real-time inference and visualisation for non-technical stakeholders.",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="section-padding">
      <div className="max-content">
        <SectionLabel>Experience</SectionLabel>
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2 mb-10">
          Where I&apos;ve worked.
        </h2>

        <div className="space-y-6">
          {roles.map((role) => (
            <div key={role.company} className="border border-gray-200 rounded-lg p-6 sm:p-8 bg-white">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-6 pb-6 border-b border-gray-100">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{role.title}</h3>
                  <p className="text-gray-500 text-sm mt-1">
                    {role.company} · {role.location}
                  </p>
                </div>
                <span className="text-sm text-gray-400 whitespace-nowrap">{role.period}</span>
              </div>
              <ul className="space-y-4">
                {role.bullets.map((b, i) => (
                  <li key={i} className="flex gap-3 text-sm text-gray-600 leading-relaxed">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
