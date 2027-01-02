import SkillListRecordLayout from "../../../components/layout/crud/RecordList/PageContainer";
import SkillTable from "./sections/SkillTable";

export default function Projects() {
  const projectCategoryOptions = [
    { name: "Web", value: "web" },
    { name: "Mobile", value: "mobile" },
    { name: "API", value: "api" },
    { name: "ML", value: "ml" },
    { name: "Other", value: "other" },
  ];

  return (
    <SkillListRecordLayout
      heading="Skills"
      selectOptions={projectCategoryOptions}
      newRecordBtnValue="New Skills"
    >
      {/* Skill Table */}
      <SkillTable />
    </SkillListRecordLayout>
  );
}
