import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { Input } from "./input.jsx";

export function Search({ placeholder = "Search", ...props }) {
  return (
    <div className="relative flex-1">
      <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-6 h-6 text-[rgba(0,0,0,0.4)]" />
      <Input
        type="text"
        placeholder={placeholder}
        className="pl-12 pr-4 py-3 w-full bg-white rounded-[12px] text-[16px] font-medium placeholder:text-[rgba(0,0,0,0.6)] border-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[rgba(102,177,255,0.69)] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.1),0px_0px_0px_0.5px_rgba(0,0,0,0.15)]"
        {...props}
      />
    </div>
  );
}
