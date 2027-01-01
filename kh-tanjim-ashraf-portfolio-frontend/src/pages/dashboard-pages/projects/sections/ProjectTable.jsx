import Button from "../../../../components/ui/Button";

export default function ProjectTable() {
  const projects = [
    {
      id: 1,
      title: "Building AI-Native API Pipelines with Django",
      summary:
        "High-throughput asynchronous API gateway orchestrating multi-model LLM workflows with streaming responses.",
      tech_stack: "Django REST Framework, React, PostgreSQL, NGINX",
      category: "Web",
      is_featured: true,
    },
    {
      id: 2,
      title: "Autonomous Multi-Agent Customer Support Engine",
      summary:
        "Stateful AI agent system capable of querying internal databases and resolving tier-2 support tickets automatically.",
      tech_stack: "Python, LangGraph, FastAPI, pgvector, Docker",
      category: "AI / ML",
      is_featured: true,
    },
    {
      id: 3,
      title: "Local-First Collaborative Markdown Workspace",
      summary:
        "Offline-capable note and documentation app with real-time CRDT conflict resolution and instant search.",
      tech_stack: "Next.js, TypeScript, Yjs, IndexedDB, Tailwind CSS",
      category: "Web",
      is_featured: true,
    },
    {
      id: 4,
      title: "Multi-Tenant ERP & Inventory Sync Platform",
      summary:
        "Custom Odoo integration syncing real-time warehouse stock, invoicing, and B2B order portals across regions.",
      tech_stack: "Odoo, Python, PostgreSQL, Redis, Celery",
      category: "Enterprise",
      is_featured: false,
    },
    {
      id: 5,
      title: "Zero-Downtime Container Deployment Orchestrator",
      summary:
        "Lightweight CLI and web dashboard automating blue-green Docker deployments with instant health-check rollbacks.",
      tech_stack: "Go, Docker, Traefik, React, SQLite",
      category: "DevOps",
      is_featured: true,
    },
    {
      id: 6,
      title: "Enterprise RAG Document Intelligence Portal",
      summary:
        "Hybrid semantic and keyword search platform allowing legal and finance teams to chat with audited PDF archives.",
      tech_stack: "Django, Qdrant, OpenAI API, Celery, React",
      category: "AI / ML",
      is_featured: true,
    },
    {
      id: 7,
      title: "Real-Time FinTech Fraud & Anomaly Detector",
      summary:
        "Event-driven transaction scoring pipeline processing webhook streams in under 40ms with live admin alerts.",
      tech_stack: "Apache Kafka, Python, FastAPI, ClickHouse, Docker",
      category: "Data",
      is_featured: false,
    },
    {
      id: 8,
      title: "Serverless Edge Feature Flag & A/B Testing SDK",
      summary:
        "Sub-millisecond feature rollout engine deployed on global edge workers with a self-hosted analytics UI.",
      tech_stack: "Cloudflare Workers, TypeScript, React, Redis",
      category: "DevOps",
      is_featured: false,
    },
    {
      id: 9,
      title: "Cross-Platform Field Inspection Mobile App",
      summary:
        "Offline-first mobile inspection checklist with automated photo compression and background cloud sync.",
      tech_stack: "React Native, Expo, Django Ninja, PostgreSQL, AWS S3",
      category: "Mobile",
      is_featured: false,
    },
    {
      id: 10,
      title: "Open-Source API Rate Limiter & Usage Meter",
      summary:
        "Drop-in reverse proxy middleware tracking tenant API quotas, token consumption, and automated billing webhooks.",
      tech_stack: "Rust, Redis, PostgreSQL, Next.js, Stripe API",
      category: "Infrastructure",
      is_featured: true,
    },
  ];

  return (
    <div className="bg-slate-500/20 rounded-2xl">
      <div className="wrapper p-4 border border-neutral-500/30 rounded-2xl">
        <table className="table-auto bg-slate-500/30 w-full rounded-2xl">
          <thead>
            <tr className="border-b border-neutral-500/30">
              <th className="text-start pl-8 pt-6 pb-4">#</th>
              <th className="text-start pt-6 pb-4">Title</th>
              <th className="text-start pt-6 pb-4">Summary</th>
              <th className="text-start pt-6 pb-4 pr-8">Featured</th>
              <th className="text-start pt-6 pb-4">Tech Stack</th>
              <th className="text-start pt-6 pb-4 pl-4">Category</th>
              <th className="text-end pr-8 pt-6 pb-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {projects.map((project, index) => (
              <tr key={index} className="border-b border-neutral-500/30">
                <td className="pl-8 pr-4 py-2">{project.id}.</td>
                <td className="pr-4 py-2">{project.title}</td>
                <td className="pr-4 py-2">{project.summary}</td>
                <td className="pr-8 py-2 text-center">
                  {project.is_featured ? "Yes" : "No"}
                </td>
                <td className="pr-4 py-2">{project.tech_stack}</td>
                <td className="pl-4 pr-4 py-2">{project.category}</td>
                <td className="pr-8 flex justify-end gap-2">
                  <span>toggle</span>
                  <span>edit</span>
                  <span>delete</span>
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="w-full">
              <td colSpan="6" className="px-8 py-6 text-slate-700 text-sm">
                Showing 1 to 12 of 32 projects
              </td>
              <td className="px-8 py-6">
                <div className="flex justify-end items-center gap-4">
                  <Button className="px-4 py-2 text-sm border cursor-pointer rounded-lg disabled:cursor-not-allowed border-slate-300 hover:bg-sky-800 hover:border-sky-800 hover:text-white transition-all">
                    Prev
                  </Button>
                  <Button className="px-4 py-2 text-sm border cursor-pointer rounded-lg disabled:cursor-not-allowed border-slate-300 hover:bg-sky-800 hover:border-sky-800 hover:text-white transition-all">
                    Next
                  </Button>
                </div>
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}
