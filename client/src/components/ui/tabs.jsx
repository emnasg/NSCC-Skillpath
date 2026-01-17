import { useState } from "react";

/**
 * Tabs Component - Tabbed navigation with content switching
 *
 * @param {Array} tabs - Array of tab objects with { label, content } properties
 * @param {number} defaultTab - Index of the default active tab (default: 0)
 * @param {function} onTabChange - Callback when tab is changed
 */
export const Tabs = ({ tabs = [], defaultTab = 0, onTabChange }) => {
  const [activeTab, setActiveTab] = useState(defaultTab);

  const handleTabChange = (index) => {
    setActiveTab(index);
    if (onTabChange) {
      onTabChange(index);
    }
  };

  return (
    <div className="w-full">
      {/* Tab Navigation */}
      <div className="bg-[#dae1e6] rounded-[12px] p-1 flex gap-1 mb-6">
        {tabs.map((tab, index) => (
          <button
            key={index}
            onClick={() => handleTabChange(index)}
            className={`flex-1 px-3 py-2 text-center font-bold text-base leading-[1.5] transition-all rounded-[8px] ${
              activeTab === index
                ? "bg-white text-black shadow-[0px_1px_2px_0px_rgba(0,0,0,0.1),0px_0px_0px_0.5px_rgba(0,0,0,0.15)]"
                : "bg-transparent text-[rgba(0,0,0,0.6)] hover:text-[rgba(0,0,0,0.8)]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="w-full">{tabs[activeTab]?.content}</div>
    </div>
  );
};
