"use client"

import { Brain, Cloud, Database, Cpu, Code2, LineChart } from "lucide-react"

const expertiseAreas = [
  {
    icon: Brain,
    title: "Agentic AI & AI Platforms",
    description: "Build production AI agents and multi-step workflows with planning, state management, tool calling, validation, retries, and human-in-the-loop controls.",
    highlights: ["LangGraph", "MCP", "Tool Calling", "AI Agents"],
  },
  {
    icon: Cpu,
    title: "LLMs & RAG",
    description: "Develop grounded retrieval and generation workflows using embeddings, semantic search, reranking, vector databases, prompting, and systematic evaluation.",
    highlights: ["RAG", "Embeddings", "Vector Search", "Retrieval Evaluation"],
  },
  {
    icon: LineChart,
    title: "Computer Vision & Multimodal AI",
    description: "Build visual retrieval and production inference workflows across object detection, feature matching, image embeddings, VLMs, and semantic similarity.",
    highlights: ["VLMs", "DAMO-YOLO", "SigLIP", "DINOv2"],
  },
  {
    icon: Cloud,
    title: "ML Infrastructure & MLOps",
    description: "Productionize AI workloads with distributed inference, model serving, CI/CD, lifecycle management, monitoring, tracing, and reliable failure recovery.",
    highlights: ["Kubernetes", "Docker", "FastAPI", "Observability"],
  },
  {
    icon: Database,
    title: "Distributed AI Systems",
    description: "Design scalable event-driven systems using Kafka, Apache Beam/Dataflow, Spark, and distributed processing for real-time AI workloads.",
    highlights: ["Kafka", "Dataflow", "Spark", "Distributed Processing"],
  },
  {
    icon: Code2,
    title: "Evaluation & Forward Deployed AI",
    description: "Translate ambiguous requirements into architectures, prototypes, enterprise integrations, and measurable evaluation systems aligned to production outcomes.",
    highlights: ["Model Evaluation", "Regression Testing", "Failure Analysis", "AI Delivery"],
  },
]

export function ExpertiseSection() {
  return (
    <section id="expertise" className="relative px-4 sm:px-8 md:px-12 py-8">
      <h2 className="text-2xl font-semibold text-foreground mb-6">Areas of Expertise</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {expertiseAreas.map((area, index) => {
          const Icon = area.icon
          return (
            <div
              key={index}
              className="bg-card border border-border rounded-lg p-6 hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/5 group"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground pt-2">{area.title}</h3>
              </div>
              
              <p className="text-muted-foreground text-lg leading-relaxed mb-4">
                {area.description}
              </p>
              
              <div className="flex flex-wrap gap-2">
                {area.highlights.map((highlight, hIndex) => (
                  <span
                    key={hIndex}
                    className="px-3 py-1 text-xm bg-secondary text-secondary-foreground rounded-full"
                  >
                    {highlight}
                  </span>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
