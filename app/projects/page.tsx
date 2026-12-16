import { Navbar } from "@/components/navbar"
import { ProjectsRow } from "@/components/projects-row"
import { Footer } from "@/components/footer"

const projects = [
  {
    id: 1,
    title: "AI Agent Platform",
    subtitle: "Agentic workflows and tool-enabled execution",
    image: "/PortfolioWebsite/llm-analytics-platform-dark.jpg",
    description: [
      "Multi-step agent workflows for planning, execution, validation, and human-in-the-loop approval.",
      "LangGraph-style state management, MCP/tool integrations, structured outputs, retries, and tool safety.",
      "Designed for interaction with APIs, repositories, configuration, infrastructure, and deployment systems.",
    ],
    techStack: ["LLMs", "LangGraph", "MCP", "Tool Calling", "State Management", "Python"],
    githubUrl: "https://github.com/kushal-eshwar",
  },
  {
    id: 2,
    title: "RAG & Retrieval",
    subtitle: "Grounded retrieval and generation",
    image: "/PortfolioWebsite/nlp-text-processing-dark.jpg",
    description: [
      "Production retrieval workflows across ingestion, chunking, embeddings, candidate retrieval, reranking, and grounded generation.",
      "Semantic search and vector retrieval for enterprise knowledge and document use cases.",
      "Retrieval evaluation, failure analysis, and source-aware response validation.",
    ],
    techStack: ["RAG", "Embeddings", "Vector Search", "Reranking", "FAISS", "ChromaDB"],
    githubUrl: "https://github.com/kushal-eshwar",
  },
  {
    id: 3,
    title: "Multimodal AI",
    subtitle: "Computer vision and visual retrieval",
    image: "/PortfolioWebsite/ai-neural-network-visualization-dark.jpg",
    description: [
      "Production workflows for object detection, visual matching, image embeddings, and semantic similarity.",
      "Computer-vision stack built around DAMO-YOLO, LightGlue, SuperPoint, SigLIP, and DINOv2.",
      "Latency-sensitive multimodal inference optimized for production workloads.",
    ],
    techStack: ["VLMs", "PyTorch", "DAMO-YOLO", "LightGlue", "SigLIP", "DINOv2"],
    githubUrl: "https://github.com/kushal-eshwar",
  },
  {
    id: 4,
    title: "ML Inference",
    subtitle: "Distributed model serving",
    image: "/PortfolioWebsite/streaming-ml-system-dark.jpg",
    description: [
      "Production model-serving systems built with FastAPI and asynchronous execution.",
      "Distributed inference using batching, profiling, memory reuse, and latency optimization.",
      "Reliable failure handling, dead-letter workflows, persistence, and downstream serving.",
    ],
    techStack: ["FastAPI", "Distributed Inference", "Batching", "Profiling", "Kafka", "Dataflow"],
    githubUrl: "https://github.com/kushal-eshwar",
  },
  {
    id: 5,
    title: "LLM Optimization",
    subtitle: "Serving and performance workflows",
    image: "/PortfolioWebsite/machine-learning-pipeline-dark.jpg",
    description: [
      "LLM serving workflows covering batching, KV cache behavior, quantization, and memory profiling.",
      "Latency benchmarking and throughput optimization across model and infrastructure layers.",
      "Fine-tuning, evaluation, and inference regression analysis.",
    ],
    techStack: ["LLMs", "Batching", "KV Cache", "Quantization", "Memory Profiling", "Benchmarking"],
    githubUrl: "https://github.com/kushal-eshwar",
  },
  {
    id: 6,
    title: "ML Evaluation & Monitoring",
    subtitle: "Quality and production observability",
    image: "/PortfolioWebsite/data-analytics-dashboard-dark.jpg",
    description: [
      "Automated evaluation for model quality, retrieval behavior, latency, throughput, reliability, and regressions.",
      "Structured logging, metrics, tracing, dashboards, and alerts across production services.",
      "Systematic failure analysis spanning model, data, prompt, API, and infrastructure layers.",
    ],
    techStack: ["Model Evaluation", "Regression Detection", "Prometheus", "Grafana", "OpenTelemetry", "Datadog"],
    githubUrl: "https://github.com/kushal-eshwar",
  },
]

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-24 pb-20">
        <ProjectsRow title="Featured Projects" items={projects} />
      </div>
      <Footer />
    </main>
  )
}
