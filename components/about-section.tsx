"use client"

import { MapPin, GraduationCap, Briefcase, Code2 } from "lucide-react"

export function AboutSection() {
  return (
    <section id="about" className="relative px-4 sm:px-8 md:px-12 py-8">
      <h2 className="text-2xl font-semibold text-foreground mb-6">About Me</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main About Card */}
        <div className="lg:col-span-2 bg-card border border-border rounded-lg p-6 hover:border-primary/50 transition-colors">
          <p className="text-muted-foreground text-lg leading-relaxed mb-4">
          I'm an AI/ML Engineer focused on building production systems across Agentic AI, LLMs, NLP, RAG, Computer Vision, multimodal AI, and ML infrastructure.
          </p>
          <p className="text-muted-foreground text-lg leading-relaxed mb-4">
          I enjoy taking AI systems from early ideas and prototypes through model development, evaluation, enterprise integration, deployment, monitoring, and production-scale operation.
          </p>
          <p className="text-muted-foreground text-lg leading-relaxed">
          I'm especially interested in collaborating on Agentic AI, LLM platforms, RAG, AI agents, machine learning, multimodal systems, forward-deployed AI, and scalable ML infrastructure.
          </p>
        </div>

        {/* Quick Facts */}
        <div className="flex flex-col gap-4">
          <div className="bg-card border border-border rounded-lg p-5 hover:border-primary/50 transition-colors">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <MapPin className="h-5 w-5 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground text-lg">Location</h3>
            </div>
            <p className="text-muted-foreground text-lg">United States</p>
          </div>

          <div className="bg-card border border-border rounded-lg p-5 hover:border-primary/50 transition-colors">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <GraduationCap className="h-5 w-5 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground text-lg">Education</h3>
            </div>
            <div className="space-y-2">
              <div>
                <p className="text-muted-foreground text-lg font-medium">M.S. Computer Science</p>
                <p className="text-muted-foreground text-sm">Florida State University, Tallahassee</p>
                <p className="text-muted-foreground text-sm">Aug 2022 - May 2024</p>
              </div>
              <div>
                <p className="text-muted-foreground text-lg font-medium">B.Tech Computer Science (AI/ML)</p>
                <p className="text-muted-foreground text-sm">SRM University, AP, India</p>
                <p className="text-muted-foreground text-sm">Jul 2018 - May 2022</p>
              </div>
            </div>
          </div>

          <div className="bg-card border border-border rounded-lg p-5 hover:border-primary/50 transition-colors">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Briefcase className="h-5 w-5 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground text-lg">Experience</h3>
            </div>
            <p className="text-muted-foreground text-lg">AI/ML Engineer @ Apple</p>
            <p className="text-muted-foreground text-lg">Agentic AI · LLMs · RAG · Computer Vision · MLOps</p>
          </div>
        </div>
      </div>
    </section>
  )
}
