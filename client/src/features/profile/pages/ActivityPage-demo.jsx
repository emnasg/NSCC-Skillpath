import { Header } from "../../../components/layout/Header.jsx";
import { Activity } from "../../../components/activity/Activity.jsx";
import { FunnelIcon } from "@heroicons/react/24/outline";
import { useState } from "react";

// Demo handshakes matching backend API response structure
const demoHandshakes = [
  {
    id: 1,
    status: "PENDING",
    isSkillSwap: true,
    direction: "received",
    message:
      "Hi! I'd love to learn React from you. I can help you with Python and SQL in return!",
    otherUser: {
      name: "Bob Smith",
    },
  },
  {
    id: 2,
    status: "PENDING",
    isSkillSwap: false,
    direction: "received",
    message:
      "Hey! I'm looking to improve my JavaScript skills. Would you be able to help?",
    otherUser: {
      name: "Charlie Brown",
    },
  },
  {
    id: 3,
    status: "ACCEPTED",
    isSkillSwap: false,
    direction: "received",
    message:
      "Hi! I'd love to learn Node.js from you. Let me know when you're free!",
    otherUser: {
      name: "Diana Prince",
    },
  },
  {
    id: 4,
    status: "AWAITING_LEARNER_CONFIRMATION",
    isSkillSwap: false,
    direction: "sent",
    message:
      "Hey! Let's do a React session. I'm also happy to learn about Git from you!",
    otherUser: {
      name: "Frank Miller",
    },
  },
  {
    id: 5,
    status: "COMPLETED",
    isSkillSwap: false,
    direction: "sent",
    message: "Hi Grace! I'd like to learn more about Git workflows from you.",
    otherUser: {
      name: "Grace Hopper",
    },
  },
  {
    id: 6,
    status: "DECLINED",
    isSkillSwap: false,
    direction: "received",
    message: "Hi! I'm interested in learning React. Can we schedule a session?",
    otherUser: {
      name: "Henry Ford",
    },
  },
];

export const ActivityPage = () => {
  const [activeTab, setActiveTab] = useState("received");

  const handleAccept = (id) => {
    console.log("Accept activity:", id);
  };

  const handleDecline = (id) => {
    console.log("Decline activity:", id);
  };

  const handleMarkDone = (id) => {
    console.log("Mark activity as done:", id);
  };

  // Filter handshakes based on active tab
  const filteredHandshakes = demoHandshakes.filter(
    (handshake) => handshake.direction === activeTab
  );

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
            <button className="bg-white h-12 flex items-center gap-2 px-3 py-3 rounded-xl">
              <FunnelIcon className="w-6 h-6 text-black" />
              <span className="font-medium text-base text-black leading-[1.5]">
                All
              </span>
            </button>
          </div>

          {/* Tabs */}
          <div className="flex w-full border-b border-[rgba(0,0,0,0.15)]">
            <button
              onClick={() => setActiveTab("received")}
              className={`flex-1 flex items-center justify-center p-3 font-bold text-base leading-[1.5] h-12 ${
                activeTab === "received"
                  ? "text-black border-b-2 border-black"
                  : "text-[rgba(0,0,0,0.6)]"
              }`}
            >
              Received Request
            </button>
            <button
              onClick={() => setActiveTab("sent")}
              className={`flex-1 flex items-center justify-center p-3 font-bold text-base leading-[1.5] h-12 ${
                activeTab === "sent"
                  ? "text-black border-b-2 border-black"
                  : "text-[rgba(0,0,0,0.6)]"
              }`}
            >
              Sent Request
            </button>
          </div>

          {/* Activities List */}
          <Activity
            handshakes={filteredHandshakes}
            onAccept={handleAccept}
            onDecline={handleDecline}
            onMarkDone={handleMarkDone}
          />
        </div>
      </main>
    </div>
  );
};
