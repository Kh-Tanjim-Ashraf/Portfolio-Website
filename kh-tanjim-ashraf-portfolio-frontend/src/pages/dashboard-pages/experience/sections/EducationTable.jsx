import Button from "../../../../components/ui/Button";

export default function EducationTable() {
  const education = [
    {
      id: 1,
      institution: "University of Greenwich",
      degree: "Bachelor's",
      field_of_study: "Computing",
      start_year: 2016,
      end_year: 2022,
      grade: 3.2,
      description: `Completed a Bachelor’s in Computing in 2022 with a CGPA of 3.20 out of 4.00, gaining a strong foundation in software development, systems analysis, and core computing principles.`,
    },
    {
      id: 2,
      institution: "Tejgaon College",
      degree: "Higher Secondary Certificate",
      field_of_study: "Science",
      start_year: 2012,
      end_year: 2014,
      grade: 3.5,
      description: `Earned my Higher Secondary Certificate (HSC) from Tejgaon College, Dhaka, in 2014 with a GPA of 3.50 out of 5.00, building advanced analytical and academic skills prior to university.`,
    },
    {
      id: 3,
      institution: "Junior Laboratory High School",
      degree: "Secondary School Certificate",
      field_of_study: "Science",
      start_year: 2010,
      end_year: 2011,
      grade: 4.5,
      description: `Completed my Secondary School Certificate (SSC) at Junior Laboratory High School, Dhaka, in 2011, achieving a GPA of 4.50 out of 5.00.`,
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
            {education.map((edu, index, array) => {
              const isLastRow = index === array.length - 1;
              const verticalPadding = isLastRow ? "pt-2 pb-6" : "py-2";

              return (
                <tr
                  key={index}
                  className={isLastRow ? "" : "border-b border-neutral-500/30"}
                >
                  <td className={`pl-8 pr-4 ${verticalPadding}`}>{edu.id}.</td>
                  <td className={`pr-4 ${verticalPadding}`}>
                    {edu.institution}
                  </td>
                  <td className={`pr-4 ${verticalPadding}`}>{edu.degree}</td>
                  <td className={`pr-4 ${verticalPadding}`}>
                    {edu.field_of_study}
                  </td>
                  <td className={`pr-4 ${verticalPadding}`}>{edu.grade}</td>
                  <td className={`pr-8 ${verticalPadding}`}>
                    <div className="flex justify-end gap-2">
                      <span>toggle</span>
                      <span>edit</span>
                      <span>delete</span>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
