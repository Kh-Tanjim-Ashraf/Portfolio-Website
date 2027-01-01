import Button from "../../../../components/ui/Button";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowsRotate } from "@fortawesome/free-solid-svg-icons";
import { faPlus } from "@fortawesome/free-solid-svg-icons";

export default function Header() {
  return (
    <>
      <header className="h-20 flex items-start justify-between">
        <h1 className="text-4xl font-bold">Overview</h1>
        {/* Header Action Buttons */}
        <div className="flex justify-between gap-4">
          {/* Secondary/Utility Button */}
          <Button className="px-4 py-2 rounded-xl bg-amber-600/70 flex items-center gap-2">
            <FontAwesomeIcon icon={faArrowsRotate} size="xs" />
            Refresh Data
          </Button>
          {/* Primary CTA Button */}
          <Button className="px-4 py-2 rounded-xl bg-amber-600/70 flex items-center gap-2">
            <FontAwesomeIcon icon={faPlus} size="xs" />
            New Post
          </Button>
        </div>
      </header>
    </>
  );
}
