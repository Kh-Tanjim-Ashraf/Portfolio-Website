import Header from "./sections/Header";
import SearchSort from "./sections/SearchSort";

export default function PageContainer({
  className,
  heading,
  enableSelectOption = true,
  selectOptions = null,
  newRecordBtnValue,
  children,
}) {
  return (
    <div className={`p-8 flex flex-col gap-2 ${className}`}>
      {/* Header */}
      <Header heading={heading} />
      <div className="flex flex-col gap-10">
        {/* Search/Sort/New Record Section */}
        <SearchSort
          enableSelectOption={enableSelectOption}
          selectOptions={selectOptions}
          newRecordBtnValue={newRecordBtnValue}
        />
        {/* Record List Table */}
        {children}
      </div>
    </div>
  );
}
