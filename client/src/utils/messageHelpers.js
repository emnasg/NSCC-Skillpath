/**
 * Generate default message for handshake/skillswap requests
 */
export const generateRequestMessage = ({
  senderName = "[personA]",
  receiverName = "[personB]",
  learningSkills = ["[matching skill1]", "[matching skill 2]"],
  offeringSkills = ["[offer match 1]", "[offer match 2]"],
}) => {
  const learning = learningSkills.join(", and ");
  const offering = offeringSkills.join(", and ");

  return `Hello ${receiverName}! I'm ${senderName}, and I believe we have complementary skills. I'm learning ${learning}, and could use your help, while I can offer you my ${offering} expertise. Want to make this work?`;
};
