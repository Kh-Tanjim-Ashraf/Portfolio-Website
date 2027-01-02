import Button from "../../../../components/ui/Button";

export default function SkillTable() {
  const skills = [
    {
      id: 1,
      name: "React",
      category: "Frontend",
      proficiency: "90",
      is_featured: true,
    },
    {
      id: 2,
      name: "Django & DRF",
      category: "Backend",
      proficiency: "95",
      is_featured: true,
    },
    {
      id: 3,
      name: "PostgreSQL",
      category: "Database",
      proficiency: "88",
      is_featured: true,
    },
    {
      id: 4,
      name: "TypeScript",
      category: "Frontend",
      proficiency: "85",
      is_featured: true,
    },
    {
      id: 5,
      name: "Docker",
      category: "DevOps",
      proficiency: "85",
      is_featured: true,
    },
    {
      id: 6,
      name: "Odoo",
      category: "Enterprise",
      proficiency: "92",
      is_featured: true,
    },
    {
      id: 7,
      name: "LangGraph & AI Pipelines",
      category: "AI / ML",
      proficiency: "80",
      is_featured: false,
    },
    {
      id: 8,
      name: "Tailwind CSS",
      category: "Frontend",
      proficiency: "92",
      is_featured: false,
    },
    {
      id: 9,
      name: "Redis & Celery",
      category: "Backend",
      proficiency: "84",
      is_featured: false,
    },
    {
      id: 10,
      name: "NGINX & CI/CD",
      category: "DevOps",
      proficiency: "78",
      is_featured: false,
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
              <th className="text-start pt-6 pb-4">Category</th>
              <th className="text-start pt-6 pb-4">Proficiency</th>
              <th className="text-start pt-6 pb-4">Featured</th>
              <th className="text-end pr-8 pt-6 pb-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {skills.map((skill, index) => (
              <tr key={index} className="border-b border-neutral-500/30">
                <td className="pl-8 pr-4 py-2">{skill.id}.</td>
                <td className="pr-4 py-2">{skill.name}</td>
                <td className="pr-4 py-2">{skill.category}</td>
                <td className="pr-4 py-2">{skill.proficiency}</td>
                <td className="pr-8 py-2">
                  {skill.is_featured ? "Yes" : "No"}
                </td>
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
              <td colSpan="5" className="px-8 py-6 text-slate-700 text-sm">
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
