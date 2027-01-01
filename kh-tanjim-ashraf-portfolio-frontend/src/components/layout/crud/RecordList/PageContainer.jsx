import Header from "./sections/Header";
import SearchSort from "./sections/SearchSort";

export default function PageContainer({
  heading,
  selectOptions,
  newRecordBtnValue,
  children,
}) {
  return (
    <div className="p-8 flex flex-col gap-2">
      {/* Header */}
      <Header heading={heading} />
      <div className="flex flex-col gap-10">
        {/* Search/Sort/New Record Section */}
        <SearchSort
          selectOptions={selectOptions}
          newRecordBtnValue={newRecordBtnValue}
        />
        {/* Record List Table */}
        {children}
      </div>
    </div>
  );
}
