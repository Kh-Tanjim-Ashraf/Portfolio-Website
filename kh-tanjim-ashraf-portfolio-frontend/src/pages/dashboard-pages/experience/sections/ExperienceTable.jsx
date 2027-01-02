import Button from "../../../../components/ui/Button";

export default function ExperienceTable() {
  const experiences = [
    {
      id: 1,
      company: "Daffodil Software Ltd",
      role: "Software Engineering Intern (Odoo & Python)",
      employment_type: "Internship",
      location:
        "Daffodil Tower, 102/1, Shukrabad, Mirpur Road, Dhaka-1207, Bangladesh",
      start_date: "January 2020",
      end_date: "April 2020",
      is_current: false,
      work_mode: "On-site",
      description: `EMIS Attendance Automation: Built and integrated an automated attendance tracking module using Python, Odoo, and SQLAlchemy, eliminating manual spreadsheet entry across 1,000+ daily student records.`,
      company_url: "https://daffodilsoft.com/",
      display_order: 1,
    },
    {
      id: 2,
      company: "Creative IT Institute",
      role: "Jr. Python Developer & Technical Instructor",
      employment_type: "Full-time",
      location:
        "Momtaz Plaza (4th Floor), Opposite of Labaid Hospital, House: 07, Road: 04, Dhanmondi, Dhaka 1205, Bangladesh",
      start_date: "February 2021",
      end_date: "April 2022",
      is_current: false,
      work_mode: "On-site",
      description: `Real-Time WebRTC Application: Designed and built a low-latency peer-to-peer video-chat platform using WebRTC, WebSockets, and Django Channels to power live remote classes.
Developer Training & Curriculum Design: Trained 300+ students in full-stack Python, Django, PostgreSQL, and Git, designing hands-on project milestones that achieved an 85%+ project completion rate.`,
      company_url: "https://www.creativeitinstitute.com/",
      display_order: 2,
    },
    {
      id: 3,
      company: "TechForing Ltd",
      role: "Backend Developer",
      employment_type: "Full-time",
      location:
        "71-75 Shelton Street, Covent Garden, London, WC2H 9JQ, United Kingdom",
      start_date: "July 2022",
      end_date: "December 2022",
      is_current: false,
      work_mode: "Remote",
      description: `Core API & Third-Party Integrations: Designed and shipped RESTful APIs and internal workflow tools using Python, Django, and DRF, integrating 5+ third-party payment, CRM, and communication APIs.
Authentication & Access Control: Implemented OAuth2 social login and granular role-based access control (RBAC) across client applications, securing multi-user permissions without degrading login latency.
Relational Query Tuning: Refactored slow PostgreSQL and MySQL reporting queries, reducing average endpoint response times by ~35% during peak traffic windows.`,
      company_url: "https://www.techforing.com/",
      display_order: 3,
    },
    {
      id: 4,
      company: "TechForing Ltd",
      role: "Backend Developer (DevOps Focused - Promoted)",
      employment_type: "Full-time",
      location:
        "71-75 Shelton Street, Covent Garden, London, WC2H 9JQ, United Kingdom",
      start_date: "January 2023",
      end_date: "December 2023",
      is_current: false,
      work_mode: "Remote",
      description: `CI/CD Pipeline Automation: Established automated build, test, and deployment pipelines using Jenkins, Docker, and AWS, reducing staging-to-production release cycles from 2+ hours to under 12 minutes.
Containerization & Multi-Domain Routing: Containerized multi-service Django applications with Docker Compose and configured NGINX reverse proxies with SSL termination across 6+ client and internal domains.
Server Provisioning & Automated Backups: Built Bash automation scripts for Linux server hardening, health checks, and scheduled database backups, cutting manual deployment errors to near zero.
`,
      company_url: "https://www.techforing.com/",
      display_order: 4,
    },
    {
      id: 5,
      company: "DOER Services PLC",
      role: "Software Engineer",
      employment_type: "Full-time",
      location:
        "Dilkusha Center (8th Floor), 28 Dilkusha C/A, Motijheel, Dhaka-1000",
      start_date: "February 2024",
      end_date: "December 2025",
      is_current: false,
      work_mode: "On-site",
      description: `End-to-End MVP Architecture: Owned full-stack technical design and delivery for 4 production MVPs from database modeling through deployment using Python, Django, FastAPI, and React.
Asynchronous & Event-Driven Pipelines: Decoupled heavy I/O and notification workloads from synchronous HTTP cycles using Redis, Celery, and RabbitMQ, increasing peak API throughput by ~45%.
PostgreSQL Schema & Query Optimization: Eliminated N+1 ORM bottlenecks and implemented composite indexing on high-traffic PostgreSQL tables, lowering p95 API latency by ~40%.
`,
      company_url: "https://doer.com.bd/",
      display_order: 5,
    },
    {
      id: 6,
      company: "DOER Services PLC",
      role: "Mid-Level Software Engineer (Promoted)",
      employment_type: "Full-time",
      location:
        "Dilkusha Center (8th Floor), 28 Dilkusha C/A, Motijheel, Dhaka-1000",
      start_date: "January 2026",
      end_date: "Present",
      is_current: true,
      work_mode: "On-site",
      description: `Monolith-to-Multi-Tenant Refactoring: Led the architectural decomposition of a legacy monolithic codebase into isolated, modular multi-tenant services, cutting redundant compute overhead by ~30% and enabling independent tenant scaling.
iBAS++ Enterprise GovTech Delivery: Owned core backend services and WebSocket messaging pipelines for the Government of Bangladesh's iBAS++ financial chat-operating system, sustaining sub-200ms message delivery across concurrent user sessions.
Hybrid Cloud & Container Standardization: Designed multi-stage Docker configurations and automated hybrid-cloud deployment workflows across 8+ microservices, reducing release rollback time by ~60% and improving service uptime.
Engineering Mentorship & Cross-Team Delivery: Directed architectural code reviews and mentored 4 junior developers while partnering with UI/UX, QA, and ML teams to ship production releases on schedule.
`,
      company_url: "https://doer.com.bd/",
      display_order: 6,
    },
  ];

  return (
    <div className="bg-slate-500/20 rounded-2xl">
      <div className="wrapper p-4 border border-neutral-500/30 rounded-2xl">
        <table className="table-auto bg-slate-500/30 w-full rounded-2xl">
          <thead>
            <tr className="border-b border-neutral-500/30">
              <th className="text-start pl-8 pt-6 pb-4">#</th>
              <th className="text-start pt-6 pb-4">Company</th>
              <th className="text-start pt-6 pb-4">Role</th>
              <th className="text-start pt-6 pb-4">Is Current</th>
              <th className="text-start pt-6 pb-4">Employment Type</th>
              <th className="text-end pr-8 pt-6 pb-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {experiences.map((exp, index) => (
              <tr key={index} className="border-b border-neutral-500/30">
                <td className="pl-8 pr-4 py-2">{exp.id}.</td>
                <td className="pr-4 py-2">{exp.company}</td>
                <td className="pr-4 py-2">{exp.role}</td>
                <td className="pr-8 py-2">{exp.is_current ? "Yes" : "No"}</td>
                <td className="pr-4 py-2">{exp.employment_type}</td>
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
