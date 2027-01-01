import { useState } from "react";
import Button from "../../../../components/ui/Button";
import Input from "../../../../components/ui/Input";
import Select from "../../../../components/ui/Select";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import { faPlus } from "@fortawesome/free-solid-svg-icons";

export default function SearchSort() {
  const [searchInput, setSearchInput] = useState("");
  const selectOptions = [
    { name: "Status", value: "status" },
    { name: "Draft", value: "draft" },
    { name: "Published", value: "published" },
  ];

  return (
    <div className="flex gap-4 pb-6 border-b border-neutral-500/30">
      {/* Search Input */}
      <div className="wrapper grid items-center grow">
        {/* Search icon will disappear if any text gets written */}
        {searchInput === "" && (
          <FontAwesomeIcon
            icon={faMagnifyingGlass}
            className="col-start-1 row-start-1 pl-2 text-neutral-500"
          />
        )}
        <Input
          type="text"
          className={`col-start-1 row-start-1 ${searchInput === "" ? "pl-8" : "pl-4"} pr-4 py-2 border border-slate-500/30 rounded-xl`}
          name="Search"
          value={searchInput}
          placeholder="Search"
          setInput={setSearchInput}
        />
      </div>
      {/* Status Options */}
      <div className="relative inline-block">
        <Select
          className="px-4 py-2 text-neutral-500 border border-slate-500/30 rounded-xl appearance-none pr-10"
          optionsArray={selectOptions}
        />

        <svg
          aria-hidden="true"
          className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-500"
          viewBox="0 0 20 20"
          fill="none"
        >
          <path
            d="m5 7.5 5 5 5-5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      {/* Primary CTA Button */}
      <Button className="px-4 py-2 rounded-xl bg-amber-600/70 flex items-center gap-2">
        <FontAwesomeIcon icon={faPlus} size="xs" />
        New Post
      </Button>
    </div>
  );
}
