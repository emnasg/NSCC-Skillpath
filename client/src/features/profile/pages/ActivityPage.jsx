import { useState } from "react";
import { Header } from "../../../components/layout/Header.jsx";
import {
  Activity,
  ACTIVITY_TYPES,
} from "../../../components/activity/Activity.jsx";

// Mock data - replace with real data from API
const initialActivities = [
  {
    id: 1,
    type: ACTIVITY_TYPES.SKILLSWAP_PENDING,
    title: "Trish initiated a Skillswap request",
    message: "Request Message",
  },
  {
    id: 2,
    type: ACTIVITY_TYPES.HANDSHAKE_PENDING,
    title: "Trish initiated a Handshake request",
    message: "Request Message",
  },
  {
    id: 3,
    type: ACTIVITY_TYPES.HANDSHAKE_ACCEPTED,
    title: "Accepted Handshake request with Ryan",
    message: "Request Message",
  },
  {
    id: 4,
    type: ACTIVITY_TYPES.HANDSHAKE_AWAITING,
    title: "Accepted Handshake request with Ryan",
    message: "Request Message",
    statusText: "Awaiting Confirmation from Trish",
  },
  {
    id: 5,
    type: ACTIVITY_TYPES.HANDSHAKE_COMPLETED,
    title: "Completed Handshake session with Ryan",
    message: "Request Message",
    statusText: "Session Completed",
  },
  {
    id: 6,
    type: ACTIVITY_TYPES.HANDSHAKE_DECLINED,
    title: "Declined Handshake request with Robert",
    message: "Request Message",
  },
];

export const ActivityPage = () => {
  const [activities, setActivities] = useState(initialActivities);

  const handleAccept = async (id) => {
    console.log("Accept activity:", id);
    
    // TODO: Make actual API call
    // await api.acceptActivity(id);
    
    // Update the activity state to show "Mark as Done" button
    setActivities((prevActivities) =>
      prevActivities.map((activity) => {
        if (activity.id === id) {
          return {
            ...activity,
            type: ACTIVITY_TYPES.HANDSHAKE_ACCEPTED,
            title: activity.title.replace("initiated", "Accepted"),
          };
        }
        return activity;
      })
    );
  };

  const handleDecline = async (id) => {
    console.log("Decline activity:", id);
    
    // TODO: Make actual API call
    // await api.declineActivity(id);
    
    // Update the activity state to declined
    setActivities((prevActivities) =>
      prevActivities.map((activity) => {
        if (activity.id === id) {
          return {
            ...activity,
            type: ACTIVITY_TYPES.HANDSHAKE_DECLINED,
            title: activity.title.replace("initiated", "Declined"),
          };
        }
        return activity;
      })
    );
  };

  const handleMarkDone = async (id) => {
    console.log("Mark done activity:", id);
    
    // TODO: Make actual API call
    // await api.markActivityDone(id);
    
    // Update the activity state to completed
    setActivities((prevActivities) =>
      prevActivities.map((activity) => {
        if (activity.id === id) {
          return {
            ...activity,
            type: ACTIVITY_TYPES.HANDSHAKE_COMPLETED,
            title: activity.title.replace("Accepted", "Completed"),
            statusText: "Session Completed",
          };
        }
        return activity;
      })
    );
  };

  return (
    <div className="min-h-screen bg-[#e4f5fe]">
      <Header />
      <main className="container mx-auto px-8 py-8">
        <Activity
          activities={activities}
          onAccept={handleAccept}
          onDecline={handleDecline}
          onMarkDone={handleMarkDone}
        />
      </main>
    </div>
  );
};
