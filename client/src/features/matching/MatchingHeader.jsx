import { Button } from "../../components/ui/button.jsx";
import { FunnelIcon } from "@heroicons/react/24/outline";

export const MatchingHeader = ({ onFilterClick }) => {
  return (
    <div className="flex items-center justify-between w-full">
      <h2 className="text-[28px] font-black tracking-tight leading-[1.18]">
        Current matches
      </h2>
      <Button
        variant="secondary"
        onClick={onFilterClick}
        className="gap-2 flex items-center"
      >
        <FunnelIcon className="w-6 h-6" />
        Current Matches
      </Button>
    </div>
  );
};
