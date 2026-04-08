export default function About() {
  return (
    <section id="about" className="section-padding bg-gray-50">
      <div className="max-content">
        <SectionLabel>About</SectionLabel>
        <div className="grid md:grid-cols-2 gap-12 items-start mt-10">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 leading-tight mb-6">
              Engineer at the intersection of
              <span className="text-accent"> enterprise systems and applied AI.</span>
            </h2>
          </div>
          <div className="space-y-4 text-gray-600 leading-relaxed">
            <p>
              I&apos;m a Software Engineer at Kent RO Systems, where I work on automating ERP workflows
              and replacing expensive proprietary tools with open-source LLM-based pipelines.
              My most recent project cut document processing costs by 60–70% and processing time
              by 70% — shipped to production and running on internal infrastructure for data privacy.
            </p>
            <p>
              My background spans machine learning (scikit-learn, PyTorch, TensorFlow), deep learning
              (LSTM, Transformers), and Generative AI (RAG, LangChain, LangGraph, FAISS). I care about
              shipping work that actually runs — with MLflow, Docker, Kubernetes, and CI/CD pipelines
              as standard tooling, not afterthoughts.
            </p>
            <p>
              I&apos;ve solved 800+ LeetCode problems (top 10% globally) and hold certifications in
              Google Cloud Big Data and ML Fundamentals. I&apos;m looking for roles where strong
              engineering fundamentals meet real-world ML impact.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs font-semibold tracking-widest uppercase text-accent mb-2">
      {children}
    </p>
  );
}
