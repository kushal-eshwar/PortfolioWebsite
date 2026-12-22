import { Navbar } from "@/components/navbar"
import { ExperienceRow } from "@/components/experience-row"
import { Footer } from "@/components/footer"

const experience = [
  {
    id: 1,
    title: "AI/ML Engineer",
    company: "Apple",
    location: "Cupertino, CA",
    period: "Jun 2026 – Present",
    image: "/PortfolioWebsite/data-science-visualization-dark.jpg",
    sections: [
      { title: "Agentic AI & LLM Platforms", items: ["Build AI agents and multi-step agentic workflows using LLMs, LangGraph-style orchestration, MCP/tool integrations, function calling, state management, retries, validation, and human-in-the-loop controls.", "Contribute to Alex, an internal agent platform supporting multi-step engineering and operational workflows.", "Design workflows around planning, execution, validation, tool safety, state management, and approval for higher-risk actions."] },
      { title: "StoreFront & Production AI", items: ["Own AI/ML backend and inference workflows across StoreFront, spanning image ingestion, Kafka, Apache Beam/Dataflow, model inference, post-processing, persistence, aggregation, and downstream serving.", "Build and optimize production model-serving workflows with FastAPI, asynchronous execution, failure recovery, and distributed processing.", "Support latency-sensitive inference paths with a critical 143 ms inference budget."] },
      { title: "VLM & Multimodal AI", items: ["Work with a production 4-model computer-vision stack using DAMO-YOLO, LightGlue/SuperPoint, SigLIP, and DINOv2.", "Build workflows for object detection, visual matching, image embeddings, semantic similarity, visual retrieval, and multimodal inference."] },
      { title: "Plano Sync & LOB", items: ["Support large-scale retail AI workflows spanning 50,000+ planograms across 50K+ stores worldwide.", "Build validation, reference-data synchronization, persistence, and reliability mechanisms for downstream AI applications."] },
      { title: "Evaluation & Forward-Deployed Delivery", items: ["Build automated evaluation workflows for model quality, retrieval, latency, throughput, reliability, and regression detection.", "Partner with product, platform, ML, infrastructure, and engineering stakeholders to translate requirements into production AI systems."] },
    ],
    techStack: ["Python", "LangGraph", "MCP", "LLMs", "RAG", "FastAPI", "Kafka", "Dataflow", "PyTorch", "Kubernetes", "GCP", "OpenTelemetry"],
  },
  {
    id: 2,
    title: "AI Engineer",
    company: "State of Florida",
    location: "Tallahassee, FL",
    period: "Nov 2024 – May 2026",
    image: "/PortfolioWebsite/government-finance-analytics-dark.jpg",
    sections: [
      { title: "Machine Learning & NLP", items: ["Built NLP, retrieval, classification, and machine-learning applications using Python, PyTorch, Scikit-learn, embeddings, semantic search, and feature engineering.", "Worked across classification, regression, forecasting, retrieval, and analytical use cases."] },
      { title: "Retrieval & Semantic Search", items: ["Developed embedding-based retrieval and vector-search systems supporting semantic similarity and enterprise document retrieval.", "Built API-driven AI applications and reusable retrieval components for contextual information access."] },
      { title: "Production AI & Data Pipelines", items: ["Built scalable ML pipelines using Spark, SQL, REST APIs, Docker, Kubernetes, and cloud infrastructure.", "Supported model monitoring, data-quality controls, automated validation, and distributed inference workflows."] },
      { title: "Enterprise AI Delivery", items: ["Worked with engineering, data, and business stakeholders to define AI/ML use cases and translate requirements into data, model, API, and workflow architectures."] },
    ],
    techStack: ["Python", "PyTorch", "Scikit-learn", "NLP", "Embeddings", "Spark", "Docker", "Kubernetes", "FastAPI", "Cloud"],
  },
  {
    id: 3,
    title: "Senior Machine Learning Engineer",
    company: "United Cloud Technologies",
    location: "Dallas, TX",
    period: "Aug 2024 – Nov 2024",
    image: "/PortfolioWebsite/cloud-ml-engineering-dark.jpg",
    sections: [
      { title: "Agentic AI & Multi-Agent Systems", items: ["Built agentic AI workflows using Python, LLMs, multi-step execution, tool calling, contextual retrieval, and structured outputs.", "Developed stateful LangGraph and LangChain-style workflows for research, summarization, information retrieval, and enterprise automation."] },
      { title: "RAG & LLM Engineering", items: ["Built RAG pipelines with embeddings, vector databases, semantic search, reranking, source-grounded generation, and retrieval evaluation.", "Worked across LoRA/QLoRA-style fine-tuning, model evaluation, serving, and inference optimization."] },
      { title: "Distributed ML & LLMOps", items: ["Built distributed training, inference, and evaluation systems using PyTorch, Kafka, Spark, Docker, and Kubernetes.", "Implemented lifecycle workflows with MLflow, CI/CD, automated testing, monitoring, and deployment automation."] },
    ],
    techStack: ["LangChain", "LangGraph", "LLMs", "RAG", "PyTorch", "MLflow", "Kafka", "Spark", "Docker", "Kubernetes"],
  },
  {
    id: 4,
    title: "Machine Learning Engineer",
    company: "Silicon Matrix",
    location: "",
    period: "May 2021 – Jun 2022",
    image: "/PortfolioWebsite/machine-learning-pipeline-dark.jpg",
    sections: [
      { title: "ML, NLP & Computer Vision", items: ["Trained and deployed machine-learning and deep-learning models using Python, PyTorch, TensorFlow, Scikit-learn, and OpenCV.", "Built workflows for preprocessing, training, fine-tuning, evaluation, feature extraction, embeddings, classification, and inference."] },
      { title: "Model Serving & Performance", items: ["Built Python/C++ model-serving infrastructure for loading, preprocessing, execution, post-processing, and service integration.", "Improved inference performance through batching, memory reuse, runtime tuning, and profiling."] },
      { title: "Low-Level Optimization", items: ["Worked with C++, CUDA, CPU/GPU execution, memory movement, synchronization, and model-serving bottlenecks.", "Built benchmarking utilities for latency, throughput, resource utilization, and regression analysis."] },
    ],
    techStack: ["Python", "C++", "CUDA", "PyTorch", "TensorFlow", "OpenCV", "Docker", "Kubernetes", "CI/CD"],
  },
  {
    id: 5,
    title: "Data Scientist",
    company: "Focus Softnet",
    location: "",
    period: "Jan 2020 – Apr 2021",
    image: "/PortfolioWebsite/data-analytics-dashboard-dark.jpg",
    sections: [
      { title: "Data Science & ML", items: ["Built machine-learning and data-processing workflows using Python, Pandas, NumPy, Scikit-learn, and SQL.", "Worked on preprocessing, feature engineering, classification, statistical analysis, and model evaluation."] },
      { title: "NLP", items: ["Applied NLTK and spaCy across tokenization, preprocessing, feature extraction, text classification, and unstructured-data analysis."] },
      { title: "APIs & Backend Integration", items: ["Built REST APIs for exposing data and ML functionality and connected predictions with application workflows."] },
    ],
    techStack: ["Python", "SQL", "Scikit-learn", "Pandas", "NumPy", "NLTK", "spaCy", "REST APIs"],
  },
]

export default function ExperiencePage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-24 pb-20">
        <ExperienceRow title="Professional Journey" items={experience} />
      </div>
      <Footer />
    </main>
  )
}
