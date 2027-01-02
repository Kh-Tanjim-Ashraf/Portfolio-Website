import ExperienceListRecordLayout from "../../../components/layout/crud/RecordList/PageContainer";
import ExperienceTable from "./sections/ExperienceTable";
import EducationListRecordLayout from "../../../components/layout/crud/RecordList/PageContainer";
import EducationTable from "./sections/EducationTable";

export default function Experiences() {
  const EmploymentTypeOptions = [
    { name: "Web", value: "web" },
    { name: "Mobile", value: "mobile" },
    { name: "API", value: "api" },
    { name: "ML", value: "ml" },
    { name: "Other", value: "other" },
  ];

  return (
    <>
      {/* Experience */}
      <ExperienceListRecordLayout
        heading="Experiences"
        selectOptions={EmploymentTypeOptions}
        newRecordBtnValue="Add Experience"
      >
        {/* Experiences Table */}
        <ExperienceTable />
      </ExperienceListRecordLayout>

      {/* Education */}
      <EducationListRecordLayout
        heading="Education"
        enableSelectOption={false}
        newRecordBtnValue="Add Education"
      >
        {/* Education Table */}
        <EducationTable />
      </EducationListRecordLayout>
    </>
  );
}
