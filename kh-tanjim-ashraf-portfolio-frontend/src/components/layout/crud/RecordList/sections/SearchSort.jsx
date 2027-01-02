import Button from "../../../../ui/Button";
import Search from "../../../../ui/composite/Search";
import Select from "../../../../ui/Select";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus } from "@fortawesome/free-solid-svg-icons";

export default function SearchSort({
  enableSelectOption,
  selectOptions,
  newRecordBtnValue,
}) {
  return (
    <div className="flex gap-4 pb-6 border-b border-neutral-500/30">
      {/* Search Input */}
      <Search />
      {/* Status Options */}
      {enableSelectOption ? (
        <Select
          className="px-4 py-2 text-neutral-500 border border-slate-500/30 rounded-xl appearance-none pr-10"
          options={selectOptions}
        />
      ) : (
        ""
      )}
      {/* Primary CTA Button */}
      <Button className="px-4 py-2 rounded-xl bg-amber-600/70 flex items-center gap-2">
        <FontAwesomeIcon icon={faPlus} size="xs" />
        {newRecordBtnValue}
      </Button>
    </div>
  );
}
