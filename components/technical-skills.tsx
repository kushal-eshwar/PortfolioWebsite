"use client"

import { useRef } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const skillCategories = [
  {
    title: "Programming & APIs",
    skills: ["Python", "Go", "C++", "Java", "SQL", "Bash", "FastAPI", "REST APIs", "Async Processing", "Git", "CI/CD"],
  },
  {
    title: "Agentic AI & Generative Intelligence",
    skills: ["LLMs", "OpenAI", "LangChain", "LangGraph", "MCP", "Tool Calling", "RAG", "Embeddings", "Vector Search", "Human-in-the-Loop"],
  },
  {
    title: "Machine Learning & Deep Learning",
    skills: ["PyTorch", "TensorFlow", "Scikit-learn", "XGBoost", "Fine-Tuning", "Classification", "Retrieval", "Ranking", "Model Evaluation", "Inference Optimization"],
  },
  {
    title: "Computer Vision & Multimodal AI",
    skills: ["VLMs", "Object Detection", "Visual Retrieval", "Image Embeddings", "LightGlue", "SuperPoint", "SigLIP", "DINOv2", "Semantic Similarity"],
  },
  {
    title: "Cloud & Data Platforms",
    skills: ["GCP", "AWS", "Azure", "Databricks", "BigQuery", "Snowflake", "Apache Beam", "Dataflow", "Spark", "PySpark", "Kafka"],
  },
  {
    title: "Databases & Retrieval",
    skills: ["PostgreSQL", "MongoDB", "Redis", "Elasticsearch", "FAISS", "ChromaDB", "Vector Databases", "Semantic Retrieval"],
  },
  {
    title: "ML Infrastructure",
    skills: ["Docker", "Kubernetes", "MLflow", "Model Serving", "CI/CD", "Distributed Systems", "Profiling", "Benchmarking"],
  },
  {
    title: "Observability",
    skills: ["Prometheus", "Grafana", "OpenTelemetry", "Datadog", "Tracing", "Metrics", "Structured Logging", "Alerting"],
  },
  {
    title: "Evaluation & Reliability",
    skills: ["Regression Testing", "Failure Analysis", "Precision", "Recall", "F1", "Latency Benchmarking", "Throughput Analysis", "Automated Evaluation", "Reliability"],
  },
  {
    title: "Production Data",
    skills: ["ETL/ELT Pipelines", "Apache Airflow", "Kafka", "Stream Processing", "Data Validation", "Reference-Data Sync", "Data Modeling"],
  },
  {
    title: "APIs & Backend",
    skills: ["FastAPI", "Flask", "REST APIs", "gRPC", "AsyncIO"],
  },
  {
    title: "BI & Visualization",
    skills: ["Power BI", "Tableau", "TensorBoard", "Streamlit", "Data Visualization"],
  },
]

export function TechnicalSkills() {
  const scrollRef = useRef<HTMLDivElement>(null)

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 400
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      })
    }
  }

  return (
    <section id="skills" className="relative px-4 sm:px-8 md:px-12 py-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-semibold text-foreground">Technical Skills</h2>
        <div className="flex gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => scroll("left")}
            className="h-9 w-9 rounded-full border border-border hover:bg-secondary"
          >
            <ChevronLeft className="h-5 w-5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => scroll("right")}
            className="h-9 w-9 rounded-full border border-border hover:bg-secondary"
          >
            <ChevronRight className="h-5 w-5" />
          </Button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto scrollbar-hide pb-4"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {skillCategories.map((category, index) => (
          <div
            key={index}
            className="flex-shrink-0 w-80 bg-card border border-border rounded-lg p-5 hover:border-primary/50 transition-colors"
          >
            <h3 className="text-xl font-semibold text-primary mb-4">{category.title}</h3>
            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill, skillIndex) => (
                <span
                  key={skillIndex}
                  className="px-3 py-1 text-xm bg-secondary text-secondary-foreground rounded-full"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
