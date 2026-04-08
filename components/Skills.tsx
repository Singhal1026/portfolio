import { SectionLabel } from "./About";

interface SkillCategory {
  title: string;
  skills: string[];
}

const categories: SkillCategory[] = [
  {
    title: "Languages",
    skills: ["Python", "C++", "SQL"],
  },
  {
    title: "ML / Deep Learning",
    skills: [
      "Scikit-learn",
      "PyTorch",
      "TensorFlow",
      "Predictive Modeling",
      "Time Series Forecasting",
      "NLP",
      "Transformers",
      "LSTM / RNN / GRU",
    ],
  },
  {
    title: "LLM & Generative AI",
    skills: [
      "RAG",
      "LangChain",
      "LangGraph",
      "HuggingFace",
      "FAISS",
      "Ollama",
      "Vector Databases",
      "Prompt Engineering",
    ],
  },
  {
    title: "MLOps & Tools",
    skills: [
      "Docker",
      "Kubernetes",
      "MLflow",
      "CI/CD Pipelines",
      "Model Monitoring",
      "Drift Detection",
      "AWS",
      "Git / GitHub",
    ],
  },
  {
    title: "Data & Visualisation",
    skills: ["Pandas", "NumPy", "Matplotlib", "Seaborn", "Power BI", "Tableau", "Excel"],
  },
  {
    title: "Frameworks & Deployment",
    skills: ["Flask", "Streamlit", "Gradio", "PyMuPDF"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="section-padding bg-gray-50">
      <div className="max-content">
        <SectionLabel>Skills</SectionLabel>
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2 mb-10">
          Technical toolkit.
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((cat) => (
            <div key={cat.title}>
              <h3 className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-4">
                {cat.title}
              </h3>
              <ul className="space-y-2">
                {cat.skills.map((skill) => (
                  <li key={skill} className="text-sm text-gray-700 flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-accent inline-block flex-shrink-0" />
                    {skill}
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
