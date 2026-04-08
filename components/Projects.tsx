import { ExternalLink, GitHub } from "./icons";
import { SectionLabel } from "./About";

interface Project {
  title: string;
  problem: string;
  solution: string;
  impact: string;
  stack: string[];
  github: string;
  demo?: string;
}

const projects: Project[] = [
  {
    title: "LLM-Based Purchase Order Extraction Pipeline",
    problem:
      "Kent RO relied on a licensed UiPath + Adobe PDF workflow to extract purchase order data. The tooling was costly, brittle across layouts, and locked the team into proprietary vendors.",
    solution:
      "Replaced the entire stack with an open-source pipeline using Python, PyMuPDF, regex, and a locally hosted LLM via Ollama. The system is layout-independent — it handles varied PO formats without rule updates. Sensitive procurement data stays entirely on internal infrastructure.",
    impact:
      "Reduced document processing costs by 60–70%. Eliminated proprietary licensing spend. Cut processing time by 70% compared to the previous UI-based workflow. Full data-privacy compliance achieved.",
    stack: ["Python", "PyMuPDF", "Ollama (local LLM)", "Regex", "PDF Parsing"],
    github: "https://github.com/Singhal1026/pdf-po-sync",
  },
  {
    title: "GPT-Style Transformer Language Model (from Scratch)",
    problem:
      "Understanding Transformer architectures at a surface level is common; building one from scratch — with a proper training pipeline — is rare. The goal was deep implementation knowledge, not API usage.",
    solution:
      "Implemented a minimal GPT-style Transformer from the ground up in PyTorch: tokenization, dataset preparation, multi-head attention, transformer blocks, and a full training pipeline with a Trainer module, callbacks, checkpointing, and validation loops.",
    impact:
      "Demonstrated production-grade ML engineering: modular design, reproducible training runs, and a Gradio demo interface for real-time inference. Ongoing project with active development.",
    stack: ["PyTorch", "NumPy", "Pandas", "Tiktoken", "HuggingFace Datasets", "Gradio", "Git"],
    github: "https://github.com/Singhal1026/CodingBaseLLM",
  },
  {
    title: "Article Analyzer — RAG Application",
    problem:
      "Reading and querying long-form articles for specific insights is time-consuming. Existing summarisers lack source traceability and don't allow follow-up questions.",
    solution:
      "Built a Retrieval-Augmented Generation (RAG) application using LangChain, FAISS for vector similarity search, and Google Gemini as the LLM backend. Users query articles via a Streamlit interface and receive answers with precise source references.",
    impact:
      "Deployed publicly on Hugging Face and Streamlit. Enables instant, source-grounded Q&A over any article — reducing research time significantly for non-technical stakeholders.",
    stack: ["LangChain", "FAISS", "Google Gemini API", "Streamlit", "HuggingFace", "Python"],
    github: "https://github.com/Singhal1026/ArticleAnalyzer",
    // demo: "https://huggingface.co/spaces/yashskd",
  },
  {
    title: "Demand & Crowd Forecasting — Time Series Models",
    problem:
      "WildNet Technologies needed data-driven demand planning but lacked reliable forecasting tooling. Planners worked from intuition and ad-hoc spreadsheets, leading to over/under-provisioning.",
    solution:
      "Built and compared time-series forecasting models (LSTM, Prophet) on historical behavioral data. Engineered temporal and categorical features including cyclic encoding to capture seasonality. Deployed results via interactive Gradio applications for stakeholder use.",
    impact:
      "Delivered measurable improvement in forecast stability and predictive accuracy. Enabled data-driven planning decisions where none existed before. Stakeholders gained real-time model inference through the deployed interface.",
    stack: ["Python", "LSTM", "Prophet", "Pandas", "Scikit-learn", "Gradio", "HuggingFace"],
    github: "https://github.com/yashskd",
  },
];

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="border border-gray-200 rounded-lg p-6 hover:border-gray-400 hover:shadow-sm transition-all bg-white flex flex-col gap-5">
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-3">{project.title}</h3>
        <dl className="space-y-3 text-sm">
          <div>
            <dt className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-1">Problem</dt>
            <dd className="text-gray-600 leading-relaxed">{project.problem}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-1">Solution</dt>
            <dd className="text-gray-600 leading-relaxed">{project.solution}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-widest text-accent mb-1">Impact</dt>
            <dd className="text-gray-800 font-medium leading-relaxed">{project.impact}</dd>
          </div>
        </dl>
      </div>

      <div className="flex flex-wrap gap-2">
        {project.stack.map((tech) => (
          <span key={tech} className="text-xs bg-gray-100 text-gray-600 px-2.5 py-1 rounded-full">
            {tech}
          </span>
        ))}
      </div>

      <div className="flex gap-4 pt-1 border-t border-gray-100 mt-auto">
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs text-gray-500 hover:text-gray-900 transition-colors"
        >
          <GitHub className="w-3.5 h-3.5" />
          GitHub
        </a>
        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs text-gray-500 hover:text-gray-900 transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            Live Demo
          </a>
        )}
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section-padding">
      <div className="max-content">
        <SectionLabel>Projects</SectionLabel>
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2 mb-3">
          Work that ships and delivers.
        </h2>
        <p className="text-gray-500 text-base mb-10 max-w-xl">
          Real problems, concrete solutions, measurable results — from production ERP systems to
          from-scratch Transformer implementations.
        </p>
        <div className="grid sm:grid-cols-2 gap-6">
          {projects.map((p) => (
            <ProjectCard key={p.title} project={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
