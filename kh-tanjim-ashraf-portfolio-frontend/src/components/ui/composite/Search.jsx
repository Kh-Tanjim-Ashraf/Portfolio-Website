import { useState } from "react";
import Input from "../Input";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";

export default function Search() {
  const [searchInput, setSearchInput] = useState("");
  return (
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
  );
}
