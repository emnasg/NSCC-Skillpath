import { Header } from "../../../components/layout/Header.jsx";
import {
  Activity,
  ACTIVITY_TYPES,
} from "../../../components/activity/Activity.jsx";

// Demo activities for testing UI
const demoActivities = [
  {
    id: 1,
    type: ACTIVITY_TYPES.SKILLSWAP_PENDING,
    title: "Bob Smith initiated a Skillswap request",
    message:
      "Hi! I'd love to learn React from you. I can help you with Python and SQL in return!",
  },
  {
    id: 2,
    type: ACTIVITY_TYPES.HANDSHAKE_PENDING,
    title: "Charlie Brown initiated a Handshake request",
    message:
      "Hey! I'm looking to improve my JavaScript skills. Would you be able to help?",
  },
  {
    id: 3,
    type: ACTIVITY_TYPES.HANDSHAKE_ACCEPTED,
    title: "Accepted Handshake request from Diana Prince",
    message:
      "Hi Diana! I'd love to learn Node.js from you. Let me know when you're free!",
  },
  {
    id: 4,
    type: ACTIVITY_TYPES.HANDSHAKE_AWAITING,
    title: "Session with Frank Miller is ready to confirm",
    message:
      "Hey! Let's do a React session. I'm also happy to learn about Git from you!",
    statusText: "Awaiting Confirmation",
  },
  {
    id: 5,
    type: ACTIVITY_TYPES.HANDSHAKE_COMPLETED,
    title: "Completed Handshake session with Grace Hopper",
    message: "Hi Grace! I'd like to learn more about Git workflows from you.",
    statusText: "Session Completed",
  },
  {
    id: 6,
    type: ACTIVITY_TYPES.HANDSHAKE_DECLINED,
    title: "Declined Handshake request with Henry Ford",
    message: "Hi! I'm interested in learning React. Can we schedule a session?",
  },
];

export const ActivityPage = () => {
  const handleAccept = (id) => {
    console.log("Accept activity:", id);
  };

  const handleDecline = (id) => {
    console.log("Decline activity:", id);
  };

  const handleMarkDone = (id) => {
    console.log("Mark activity as done:", id);
  };

  return (
    <div className="min-h-screen bg-[#e4f5fe]">
      <Header />
      <main className="container mx-auto px-8 py-8">
        <Activity
          activities={demoActivities}
          onAccept={handleAccept}
          onDecline={handleDecline}
          onMarkDone={handleMarkDone}
        />
      </main>
    </div>
  );
};
