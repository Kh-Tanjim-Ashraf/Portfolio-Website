import SkillListRecordLayout from "../../../components/layout/crud/RecordList/PageContainer";
import SkillTable from "./sections/SkillTable";

export default function Projects() {
  const skillCategoryOptions = [
    { name: "Frontend", value: "frontend" },
    { name: "Backend", value: "backend" },
    { name: "Database", value: "database" },
    { name: "DevOps", value: "devops" },
    { name: "Enterprise", value: "enterprise" },
    { name: "AI/ML", value: "ai/ml" },
  ];

  return (
    <SkillListRecordLayout
      heading="Skills"
      selectOptions={skillCategoryOptions}
      newRecordBtnValue="New Skills"
    >
      {/* Skill Table */}
      <SkillTable />
    </SkillListRecordLayout>
  );
}
