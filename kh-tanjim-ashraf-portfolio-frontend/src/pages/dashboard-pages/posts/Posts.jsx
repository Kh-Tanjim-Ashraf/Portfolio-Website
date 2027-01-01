import PostListRecordLayout from "../../../components/layout/crud/RecordList/PageContainer";
import PostTable from "./sections/PostTable";

export default function Posts() {
  const postStatusOptions = [
    { name: "Status", value: "status" },
    { name: "Draft", value: "draft" },
    { name: "Published", value: "published" },
  ];

  return (
    <PostListRecordLayout
      heading="Posts"
      selectOptions={postStatusOptions}
      newRecordBtnValue="New Post"
    >
      {/* Post Table */}
      <PostTable />
    </PostListRecordLayout>
  );
}
