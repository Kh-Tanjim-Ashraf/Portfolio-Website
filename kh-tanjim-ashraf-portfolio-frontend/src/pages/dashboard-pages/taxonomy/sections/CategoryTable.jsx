import Button from "../../../../components/ui/Button";

export default function CategoryTable() {
  const categories = [
    {
      id: 1,
      name: "Backend Engineering",
      slug: "backend-engineering",
      description:
        "Server-side architecture, API design, microservices, and scalable application logic.",
    },
    {
      id: 2,
      name: "Frontend Development",
      slug: "frontend-development",
      description:
        "Modern user interfaces, component architecture, state management, and web performance.",
    },
    {
      id: 3,
      name: "AI & Machine Learning",
      slug: "ai-machine-learning",
      description:
        "LLM pipelines, retrieval-augmented generation, autonomous agents, and model integration.",
    },
    {
      id: 4,
      name: "DevOps & Infrastructure",
      slug: "devops-infrastructure",
      description:
        "Containerization, CI/CD automation, cloud deployments, and server orchestration.",
    },
    {
      id: 5,
      name: "Database Architecture",
      slug: "database-architecture",
      description:
        "Relational schemas, query optimization, indexing strategies, and vector storage.",
    },
    {
      id: 6,
      name: "Enterprise & ERP",
      slug: "enterprise-erp",
      description:
        "Custom Odoo modules, multi-tenant business workflows, and inventory automation.",
    },
    {
      id: 7,
      name: "System Design",
      slug: "system-design",
      description:
        "High-availability patterns, distributed systems, caching layers, and fault tolerance.",
    },
    {
      id: 8,
      name: "API Development",
      slug: "api-development",
      description:
        "RESTful services, GraphQL endpoints, webhook security, and rate limiting.",
    },
    {
      id: 9,
      name: "Security & Authentication",
      slug: "security-authentication",
      description:
        "OAuth2, JWT workflows, role-based access control, and API hardening.",
    },
    {
      id: 10,
      name: "Cloud Computing",
      slug: "cloud-computing",
      description:
        "Serverless workers, object storage, edge computing, and cloud cost optimization.",
    },
    {
      id: 11,
      name: "Mobile Development",
      slug: "mobile-development",
      description:
        "Cross-platform mobile apps, offline-first sync, and native device integrations.",
    },
    {
      id: 12,
      name: "Software Architecture",
      slug: "software-architecture",
      description:
        "Clean code principles, domain-driven design, and maintainable monoliths.",
    },
    {
      id: 13,
      name: "Performance Optimization",
      slug: "performance-optimization",
      description:
        "Latency reduction, memory profiling, load testing, and asset delivery.",
    },
    {
      id: 14,
      name: "Developer Tools",
      slug: "developer-tools",
      description:
        "CLI utilities, local development environments, debugging workflows, and linters.",
    },
    {
      id: 15,
      name: "Engineering Culture",
      slug: "engineering-culture",
      description:
        "Pragmatic software decisions, technical writing, code reviews, and team workflows.",
    },
  ];

  return (
    <div className="bg-slate-500/20 rounded-2xl">
      <div className="wrapper p-4 border border-neutral-500/30 rounded-2xl">
        <table className="table-auto bg-slate-500/30 w-full rounded-2xl">
          <thead>
            <tr className="border-b border-neutral-500/30">
              <th className="text-start pl-8 pt-6 pb-4">#</th>
              <th className="text-start pt-6 pb-4">Name</th>
              <th className="text-start pt-6 pb-4">Description</th>
              <th className="text-end pr-8 pt-6 pb-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((cat, index) => (
              <tr key={index} className="border-b border-neutral-500/30">
                <td className="pl-8 pr-4 py-2">{cat.id}.</td>
                <td className="pr-4 py-2">{cat.name}</td>
                <td className="pr-4 py-2">{cat.description}</td>
                <td className="pr-8">
                  <div className="flex justify-end gap-2">
                    <span>toggle</span>
                    <span>edit</span>
                    <span>delete</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="w-full">
              <td colSpan="3" className="px-8 py-6 text-slate-700 text-sm">
                Showing 1 to 12 of 32 projects
              </td>
              <td colSpan="1" className="px-8 py-6">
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
