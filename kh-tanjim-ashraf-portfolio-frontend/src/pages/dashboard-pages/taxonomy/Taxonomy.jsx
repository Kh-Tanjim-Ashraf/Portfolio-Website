import CategoryListRecordLayout from "../../../components/layout/crud/RecordList/PageContainer";
import CategoryTable from "./sections/CategoryTable";
import TagListRecordLayout from "../../../components/layout/crud/RecordList/PageContainer";
import TagTable from "./sections/TagTable";

export default function Taxonomy() {
  return (
    <div className="grid grid-cols-2 gap-6">
      {/* Category */}
      <CategoryListRecordLayout
        heading="Categories"
        enableSelectOption={false}
        newRecordBtnValue="Add Category"
      >
        {/* Category List Table */}
        <CategoryTable />
      </CategoryListRecordLayout>

      {/* Tag */}
      <TagListRecordLayout
        heading="Tags"
        enableSelectOption={false}
        newRecordBtnValue="Add Tag"
      >
        {/* Tag List Table */}
        <TagTable />
      </TagListRecordLayout>
    </div>
  );
}
