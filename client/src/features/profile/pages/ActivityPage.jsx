import { Header } from "../../../components/layout/Header.jsx";
import { FunnelIcon, ChevronDownIcon } from "@heroicons/react/24/outline";
import { useState } from "react";
import { Tabs } from "../../../components/ui/tabs.jsx";
import { SkillswapRequest } from "../../../components/ui/skillswap-request.jsx";
import { REQUEST_STATUSES } from "../../../components/ui/requestStatus.js";
import { useRequests } from "../hooks/useRequests.js";
import { Loader2 } from "lucide-react";

export const ActivityPage = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState("All");

  // Use custom hook for requests management
  const {
    incomingRequests,
    outgoingRequests,
    loading,
    error,
    handleAccept,
    handleDecline,
    handleCancel,
    handleMarkDone,
    handleConfirm,
    handleSessionCompleted,
  } = useRequests();

  const filterOptions = [
    "All",
    "Pending",
    "Mark Session as Done",
    "Waiting for Confirmation",
    "Confirm Session",
    "Session Completed",
    "Declined",
  ];

  // Get status text for filtering
  const getStatusText = (status) => {
    if (status === REQUEST_STATUSES.PENDING) return "Pending";
    if (status === REQUEST_STATUSES.ACCEPTED_MARK_AS_DONE)
      return "Mark Session as Done";
    if (status === REQUEST_STATUSES.ACCEPTED_AWAITING_CONFIRMATION)
      return "Waiting for Confirmation";
    if (status === REQUEST_STATUSES.ACCEPTED_CONFIRM_SESSION)
      return "Confirm Session";
    if (status === REQUEST_STATUSES.SESSION_COMPLETED)
      return "Session Completed";
    if (status === REQUEST_STATUSES.DECLINED) return "Declined";
    return status;
  };

  // Apply filter to requests
  const filterRequests = (requestsList) => {
    if (selectedFilter === "All") return requestsList;
    return requestsList.filter(
      (request) => getStatusText(request.status) === selectedFilter
    );
  };

  const filteredIncoming = filterRequests(incomingRequests);
  const filteredOutgoing = filterRequests(outgoingRequests);

  // Tab configuration
  const tabs = [
    {
      label: "Sent Request",
      content: loading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-[#004780]" />
        </div>
      ) : error ? (
        <div className="flex items-center justify-center py-12">
          <p className="text-red-500">{error}</p>
        </div>
      ) : filteredOutgoing.length === 0 ? (
        <div className="flex items-center justify-center py-12">
          <p className="text-gray-500">No sent requests found.</p>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {filteredOutgoing.map((request) => (
            <SkillswapRequest
              key={request.id}
              requestId={request.id}
              type={request.type}
              delivery={request.delivery}
              requestStatus={request.status}
              otherUser={request.otherUser}
              message={request.message}
              onAccept={handleAccept}
              onDecline={handleDecline}
              onCancel={handleCancel}
              onMarkDone={handleMarkDone}
              onConfirm={handleConfirm}
              onSessionCompleted={handleSessionCompleted}
            />
          ))}
        </div>
      ),
    },
    {
      label: "Received Request",
      content: loading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-[#004780]" />
        </div>
      ) : error ? (
        <div className="flex items-center justify-center py-12">
          <p className="text-red-500">{error}</p>
        </div>
      ) : filteredIncoming.length === 0 ? (
        <div className="flex items-center justify-center py-12">
          <p className="text-gray-500">No received requests found.</p>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {filteredIncoming.map((request) => (
            <SkillswapRequest
              key={request.id}
              requestId={request.id}
              type={request.type}
              delivery={request.delivery}
              requestStatus={request.status}
              otherUser={request.otherUser}
              message={request.message}
              onAccept={handleAccept}
              onDecline={handleDecline}
              onMarkDone={handleMarkDone}
              onConfirm={handleConfirm}
              onSessionCompleted={handleSessionCompleted}
            />
          ))}
        </div>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="container mx-auto px-8 py-8 max-w-[900px]">
        <div className="bg-[#edf1f4] rounded-xl p-6 flex flex-col gap-6">
          {/* Header */}
          <div className="flex items-start justify-between w-full">
            <h1 className="text-[28px] font-black text-black tracking-[-0.7px] leading-[1.8]">
              Activity
            </h1>
            <div className="relative">
              <button
                onClick={() => setIsFilterOpen(!isFilterOpen)}
                className="bg-white flex items-center gap-[8px] px-[12px] py-[8px] rounded-[8px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.1),0px_0px_0px_0.5px_rgba(0,0,0,0.15)] hover:bg-gray-50 transition-colors"
              >
                <FunnelIcon className="w-[24px] h-[24px] text-black" />
                <span className="font-medium text-[16px] text-black leading-[1.5]">
                  {selectedFilter}
                </span>
                <ChevronDownIcon
                  className={`w-[16px] h-[16px] text-black transition-transform ${
                    isFilterOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* Filter Dropdown */}
              {isFilterOpen && (
                <div className="absolute right-0 mt-2 bg-white rounded-[8px] shadow-[0px_4px_6px_0px_rgba(0,0,0,0.1)] z-50 min-w-[200px] overflow-hidden">
                  {filterOptions.map((option) => (
                    <button
                      key={option}
                      onClick={() => {
                        setSelectedFilter(option);
                        setIsFilterOpen(false);
                      }}
                      className={`w-full text-left px-[12px] py-[8px] font-medium text-[14px] leading-[1.5] transition-colors ${
                        selectedFilter === option
                          ? "bg-[#004780] text-white"
                          : "text-black hover:bg-[#edf1f4]"
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Tabs Component */}
          <Tabs tabs={tabs} defaultTab={activeTab} onTabChange={setActiveTab} />
        </div>
      </main>
    </div>
  );
};
