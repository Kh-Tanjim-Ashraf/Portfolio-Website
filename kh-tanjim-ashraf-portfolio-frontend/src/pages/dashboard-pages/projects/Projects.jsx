import ProjectListRecordLayout from "../../../components/layout/crud/RecordList/PageContainer";
import ProjectTable from "./sections/ProjectTable";

export default function Projects() {
  const projectCategoryOptions = [
    { name: "Web", value: "web" },
    { name: "Mobile", value: "mobile" },
    { name: "API", value: "api" },
    { name: "ML", value: "ml" },
    { name: "Other", value: "other" },
  ];

  return (
    <ProjectListRecordLayout
      heading="Projects"
      selectOptions={projectCategoryOptions}
      newRecordBtnValue="New Project"
    >
      {/* Project Table */}
      <ProjectTable />
    </ProjectListRecordLayout>
  );
}
