import prisma from '../../db/prismaClient.js';
import { NotFoundError, BadRequestError, ForbiddenError, ConflictError } from '../../common/errors/ApiError.js';
import { logger } from '../../config/logger.js';
import { sendHandshakeRequestEmail } from '../../common/utils/email.js';

/**
 * Generate AI icebreaker message
 * Determines skill based on matching logic and generates appropriate message
 */
export const generateIcebreakerMessage = async (senderId, receiverId) => {
  // Validate both users exist
  const [sender, receiver] = await Promise.all([
    prisma.user.findFirst({
      where: { id: senderId, deletedAt: null, isActive: true },
      select: { id: true, firstName: true, lastName: true, username: true },
    }),
    prisma.user.findFirst({
      where: { id: receiverId, deletedAt: null, isActive: true },
      select: { id: true, firstName: true, lastName: true, username: true },
    }),
  ]);

  if (!sender) {
    throw new NotFoundError('Sender not found');
  }
  if (!receiver) {
    throw new NotFoundError('Receiver not found');
  }

  // Get sender's learning needs
  const senderLearningNeeds = await prisma.userSkill.findMany({
    where: {
      userId: senderId,
      type: 'LEARNING_NEED',
      deletedAt: null,
    },
    include: {
      skill: {
        select: {
          id: true,
          name: true,
        },
      },
    },
  });

  // Get receiver's strengths
  const receiverStrengths = await prisma.userSkill.findMany({
    where: {
      userId: receiverId,
      type: 'STRENGTH',
      deletedAt: null,
    },
    include: {
      skill: {
        select: {
          id: true,
          name: true,
        },
      },
    },
  });

  // Find matching skill (receiver's strength that matches sender's learning need)
  const matchingSkill = receiverStrengths.find((rs) =>
    senderLearningNeeds.some((sln) => sln.skillId === rs.skillId)
  );

  if (!matchingSkill) {
    throw new BadRequestError('No matching skill found between sender and receiver');
  }

  const skillRequested = {
    id: matchingSkill.skill.id,
    name: matchingSkill.skill.name,
  };

  // Get sender's strengths for skill swap detection
  const senderStrengths = await prisma.userSkill.findMany({
    where: {
      userId: senderId,
      type: 'STRENGTH',
      deletedAt: null,
    },
    include: {
      skill: {
        select: {
          id: true,
          name: true,
        },
      },
    },
  });

  // Get receiver's learning needs
  const receiverLearningNeeds = await prisma.userSkill.findMany({
    where: {
      userId: receiverId,
      type: 'LEARNING_NEED',
      deletedAt: null,
    },
    include: {
      skill: {
        select: {
          id: true,
          name: true,
        },
      },
    },
  });

  // Check if this is a skill swap (mutual match)
  const skillSwapMatch = senderStrengths.find((ss) =>
    receiverLearningNeeds.some((rln) => rln.skillId === ss.skillId)
  );

  const isSkillSwap = !!skillSwapMatch;

  // Generate message based on template
  const senderName = sender.firstName && sender.lastName
    ? `${sender.firstName} ${sender.lastName}`
    : sender.username;
  const receiverName = receiver.firstName && receiver.lastName
    ? `${receiver.firstName} ${receiver.lastName}`
    : receiver.username;

  let message;
  if (isSkillSwap) {
    const skillICanTeach = {
      id: skillSwapMatch.skill.id,
      name: skillSwapMatch.skill.name,
    };
    message = `Hello ${receiverName},\n\nI noticed you're skilled in ${skillRequested.name}, and I'd love to learn from you. In return, I'd be happy to share my knowledge of ${skillICanTeach.name} with you. Would you be interested in a skill swap?\n\nLooking forward to connecting!\n\nBest regards,\n${senderName}`;
  } else {
    message = `Hello ${receiverName},\n\nI noticed you're skilled in ${skillRequested.name}, and I'd love to learn from you. Would you be open to sharing your expertise?\n\nLooking forward to connecting!\n\nBest regards,\n${senderName}`;
  }

  const result = {
    message,
    isSkillSwap,
    skillRequested,
  };

  if (isSkillSwap) {
    result.skillSwapDetails = {
      skillIcanTeach: {
        id: skillSwapMatch.skill.id,
        name: skillSwapMatch.skill.name,
      },
    };
  }

  logger.info({ senderId, receiverId, isSkillSwap }, 'AI icebreaker message generated');
  return result;
};

/**
 * Create a handshake request
 */
export const createHandshake = async (senderId, handshakeData) => {
  const { receiverId, message } = handshakeData;

  // Validate sender exists
  const sender = await prisma.user.findFirst({
    where: { id: senderId, deletedAt: null, isActive: true },
    select: { id: true, firstName: true, lastName: true, username: true, email: true },
  });

  if (!sender) {
    throw new NotFoundError('Sender not found');
  }

  // Validate receiver exists
  const receiver = await prisma.user.findFirst({
    where: { id: receiverId, deletedAt: null, isActive: true },
    select: { id: true, firstName: true, lastName: true, username: true, email: true },
  });

  if (!receiver) {
    throw new NotFoundError('Receiver not found');
  }

  // Prevent self-handshake
  if (senderId === receiverId) {
    throw new BadRequestError('Cannot send handshake request to yourself');
  }

  // Check if there's already a pending handshake between these users
  const existingHandshake = await prisma.handshake.findFirst({
    where: {
      senderId,
      receiverId,
      status: 'PENDING',
      deletedAt: null,
    },
  });

  if (existingHandshake) {
    throw new ConflictError('A pending handshake request already exists with this user');
  }

  // Determine if this is a skill swap (mutual match)
  // Get sender's strengths
  const senderStrengths = await prisma.userSkill.findMany({
    where: {
      userId: senderId,
      type: 'STRENGTH',
      deletedAt: null,
    },
    select: {
      skillId: true,
    },
  });

  // Get receiver's learning needs
  const receiverLearningNeeds = await prisma.userSkill.findMany({
    where: {
      userId: receiverId,
      type: 'LEARNING_NEED',
      deletedAt: null,
    },
    select: {
      skillId: true,
    },
  });

  // Check if this is a skill swap (sender can teach receiver a skill)
  const senderStrengthIds = senderStrengths.map((ss) => ss.skillId);
  const receiverLearningNeedIds = receiverLearningNeeds.map((rln) => rln.skillId);
  const isSkillSwap = senderStrengthIds.some((skillId) => receiverLearningNeedIds.includes(skillId));

  // Create handshake
  const handshake = await prisma.handshake.create({
    data: {
      senderId,
      receiverId,
      message,
      isSkillSwap,
      status: 'PENDING',
    },
    select: {
      id: true,
      senderId: true,
      receiverId: true,
      message: true,
      isSkillSwap: true,
      status: true,
      createdAt: true,
    },
  });

  // Send email notification asynchronously (don't wait for it)
  const receiverName = receiver.firstName && receiver.lastName
    ? `${receiver.firstName} ${receiver.lastName}`
    : receiver.username;
  const senderName = sender.firstName && sender.lastName
    ? `${sender.firstName} ${sender.lastName}`
    : sender.username;

  sendHandshakeRequestEmail({
    receiverEmail: receiver.email,
    receiverName,
    senderName,
    message,
  }).catch((error) => {
    logger.error({ error, handshakeId: handshake.id }, 'Failed to send handshake email notification');
  });

  logger.info({ handshakeId: handshake.id, senderId, receiverId }, 'Handshake request created');
  return handshake;
};

/**
 * Get user handshakes (both sent and received)
 */
export const getUserHandshakes = async (userId, filters = {}) => {
  const { status, direction } = filters;

  // Validate user exists
  const user = await prisma.user.findFirst({
    where: { id: userId, deletedAt: null },
    select: { id: true },
  });

  if (!user) {
    throw new NotFoundError('User not found');
  }

  // Build where clause
  const where = {
    deletedAt: null,
  };

  if (direction === 'sent') {
    where.senderId = userId;
  } else if (direction === 'received') {
    where.receiverId = userId;
  } else {
    // Both sent and received
    where.OR = [
      { senderId: userId },
      { receiverId: userId },
    ];
  }

  if (status) {
    where.status = status;
  }

  // Get handshakes
  const handshakes = await prisma.handshake.findMany({
    where,
    include: {
      sender: {
        select: {
          id: true,
          email: true,
          firstName: true,
          lastName: true,
          username: true,
        },
      },
      receiver: {
        select: {
          id: true,
          email: true,
          firstName: true,
          lastName: true,
          username: true,
        },
      },
    },
    orderBy: {
      createdAt: 'desc',
    },
  });

  // Transform to response format
  const transformedHandshakes = handshakes.map((handshake) => {
    const isSent = handshake.senderId === userId;
    const otherUser = isSent ? handshake.receiver : handshake.sender;

    const otherUserName = otherUser.firstName && otherUser.lastName
      ? `${otherUser.firstName} ${otherUser.lastName}`
      : otherUser.username;

    return {
      id: handshake.id,
      direction: isSent ? 'sent' : 'received',
      otherUser: {
        id: otherUser.id,
        name: otherUserName,
        email: otherUser.email,
      },
      status: handshake.status,
      message: handshake.message,
      isSkillSwap: handshake.isSkillSwap,
      createdAt: handshake.createdAt,
      acceptedAt: handshake.acceptedAt,
      completedAt: handshake.completedAt,
    };
  });

  logger.info({ userId, count: transformedHandshakes.length }, 'User handshakes retrieved');
  return transformedHandshakes;
};

/**
 * Get handshake details by ID
 */
export const getHandshakeById = async (handshakeId, userId) => {
  const handshake = await prisma.handshake.findFirst({
    where: {
      id: handshakeId,
      deletedAt: null,
    },
    include: {
      sender: {
        select: {
          id: true,
          email: true,
          firstName: true,
          lastName: true,
          username: true,
        },
      },
      receiver: {
        select: {
          id: true,
          email: true,
          firstName: true,
          lastName: true,
          username: true,
        },
      },
    },
  });

  if (!handshake) {
    throw new NotFoundError('Handshake not found');
  }

  // Verify user has access to this handshake
  if (handshake.senderId !== userId && handshake.receiverId !== userId) {
    throw new ForbiddenError('You do not have access to this handshake');
  }

  const isSent = handshake.senderId === userId;

  const senderName = handshake.sender.firstName && handshake.sender.lastName
    ? `${handshake.sender.firstName} ${handshake.sender.lastName}`
    : handshake.sender.username;
  const receiverName = handshake.receiver.firstName && handshake.receiver.lastName
    ? `${handshake.receiver.firstName} ${handshake.receiver.lastName}`
    : handshake.receiver.username;

  return {
    id: handshake.id,
    direction: isSent ? 'sent' : 'received',
    sender: {
      id: handshake.sender.id,
      name: senderName,
      email: handshake.sender.email,
    },
    receiver: {
      id: handshake.receiver.id,
      name: receiverName,
      email: handshake.receiver.email,
    },
    message: handshake.message,
    isSkillSwap: handshake.isSkillSwap,
    status: handshake.status,
    createdAt: handshake.createdAt,
    acceptedAt: handshake.acceptedAt,
    completedAt: handshake.completedAt,
    sessionCoordinatedAt: handshake.sessionCoordinatedAt,
  };
};

/**
 * Accept a handshake request
 */
export const acceptHandshake = async (handshakeId, userId) => {
  const handshake = await prisma.handshake.findFirst({
    where: {
      id: handshakeId,
      deletedAt: null,
    },
  });

  if (!handshake) {
    throw new NotFoundError('Handshake not found');
  }

  // Verify user is the receiver
  if (handshake.receiverId !== userId) {
    throw new ForbiddenError('Only the receiver can accept a handshake request');
  }

  // Verify status is PENDING
  if (handshake.status !== 'PENDING') {
    throw new BadRequestError(`Cannot accept handshake with status: ${handshake.status}`);
  }

  // Update handshake
  const updatedHandshake = await prisma.handshake.update({
    where: { id: handshakeId },
    data: {
      status: 'ACCEPTED',
      acceptedAt: new Date(),
    },
    select: {
      id: true,
      status: true,
      acceptedAt: true,
    },
  });

  logger.info({ handshakeId, userId }, 'Handshake accepted');
  return updatedHandshake;
};

/**
 * Decline a handshake request
 */
export const declineHandshake = async (handshakeId, userId) => {
  const handshake = await prisma.handshake.findFirst({
    where: {
      id: handshakeId,
      deletedAt: null,
    },
  });

  if (!handshake) {
    throw new NotFoundError('Handshake not found');
  }

  // Verify user is the receiver
  if (handshake.receiverId !== userId) {
    throw new ForbiddenError('Only the receiver can decline a handshake request');
  }

  // Verify status is PENDING
  if (handshake.status !== 'PENDING') {
    throw new BadRequestError(`Cannot decline handshake with status: ${handshake.status}`);
  }

  // Update handshake
  const updatedHandshake = await prisma.handshake.update({
    where: { id: handshakeId },
    data: {
      status: 'DECLINED',
    },
    select: {
      id: true,
      status: true,
    },
  });

  logger.info({ handshakeId, userId }, 'Handshake declined');
  return updatedHandshake;
};

/**
 * Cancel a handshake request
 */
export const cancelHandshake = async (handshakeId, userId) => {
  const handshake = await prisma.handshake.findFirst({
    where: {
      id: handshakeId,
      deletedAt: null,
    },
  });

  if (!handshake) {
    throw new NotFoundError('Handshake not found');
  }

  // Verify user is the sender
  if (handshake.senderId !== userId) {
    throw new ForbiddenError('Only the sender can cancel a handshake request');
  }

  // Verify status is PENDING
  if (handshake.status !== 'PENDING') {
    throw new BadRequestError(`Cannot cancel handshake with status: ${handshake.status}`);
  }

  // Update handshake
  const updatedHandshake = await prisma.handshake.update({
    where: { id: handshakeId },
    data: {
      status: 'CANCELLED',
    },
    select: {
      id: true,
      status: true,
    },
  });

  logger.info({ handshakeId, userId }, 'Handshake cancelled');
  return updatedHandshake;
};

/**
 * Mark session as done (Helper/Receiver)
 * Updates status to AWAITING_LEARNER_CONFIRMATION
 */
export const markSessionDone = async (handshakeId, userId) => {
  const handshake = await prisma.handshake.findFirst({
    where: {
      id: handshakeId,
      deletedAt: null,
    },
  });

  if (!handshake) {
    throw new NotFoundError('Handshake not found');
  }

  // Verify user is the receiver (helper)
  if (handshake.receiverId !== userId) {
    throw new ForbiddenError('Only the receiver (helper) can mark session as done');
  }

  // Verify status is ACCEPTED
  if (handshake.status !== 'ACCEPTED') {
    throw new BadRequestError(`Cannot mark session done with status: ${handshake.status}`);
  }

  // Update handshake
  const updatedHandshake = await prisma.handshake.update({
    where: { id: handshakeId },
    data: {
      status: 'AWAITING_LEARNER_CONFIRMATION',
      sessionCoordinatedAt: new Date(),
    },
    select: {
      id: true,
      status: true,
      sessionCoordinatedAt: true,
    },
  });

  logger.info({ handshakeId, userId }, 'Session marked as done');
  return updatedHandshake;
};

/**
 * Confirm session happened (Learner/Sender)
 * Updates status to COMPLETED and awards XP based on handshake type
 */
export const confirmSession = async (handshakeId, userId) => {
  const handshake = await prisma.handshake.findFirst({
    where: {
      id: handshakeId,
      deletedAt: null,
    },
  });

  if (!handshake) {
    throw new NotFoundError('Handshake not found');
  }

  // Verify user is the sender (learner)
  if (handshake.senderId !== userId) {
    throw new ForbiddenError('Only the sender (learner) can confirm session');
  }

  // Verify status is AWAITING_LEARNER_CONFIRMATION
  if (handshake.status !== 'AWAITING_LEARNER_CONFIRMATION') {
    throw new BadRequestError(`Cannot confirm session with status: ${handshake.status}`);
  }

  const senderXp = handshake.isSkillSwap ? 300 : 0;
  const receiverXp = handshake.isSkillSwap ? 300 : 100;

  // Update handshake and award XP in a transaction
  const result = await prisma.$transaction(async (tx) => {
    // Update handshake status
    const updatedHandshake = await tx.handshake.update({
      where: { id: handshakeId },
      data: {
        status: 'COMPLETED',
        completedAt: new Date(),
      },
      select: {
        id: true,
        status: true,
        completedAt: true,
        isSkillSwap: true,
      },
    });

    // Award XP to sender if applicable, and always increment handshakesCompleted
    let senderXpResult;
    if (senderXp > 0) {
      const updatedSender = await tx.user.update({
        where: { id: handshake.senderId },
        data: {
          xp: { increment: senderXp },
          handshakesCompleted: { increment: 1 },
        },
        select: {
          xp: true,
        },
      });
      senderXpResult = {
        xp: senderXp,
        totalXp: updatedSender.xp,
      };
    } else {
      // Still increment handshakesCompleted even if no XP
      const updatedSender = await tx.user.update({
        where: { id: handshake.senderId },
        data: {
          handshakesCompleted: { increment: 1 },
        },
        select: {
          xp: true,
        },
      });
      senderXpResult = {
        xp: 0,
        totalXp: updatedSender.xp,
      };
    }

    // Award XP to receiver
    const updatedReceiver = await tx.user.update({
      where: { id: handshake.receiverId },
      data: {
        xp: { increment: receiverXp },
        handshakesCompleted: { increment: 1 },
      },
      select: {
        xp: true,
      },
    });

    const receiverXpResult = {
      xp: receiverXp,
      totalXp: updatedReceiver.xp,
    };

    return {
      handshake: updatedHandshake,
      xpAwarded: {
        sender: senderXpResult,
        receiver: receiverXpResult,
      },
    };
  });

  logger.info(
    { handshakeId, userId, senderXp, receiverXp, isSkillSwap: handshake.isSkillSwap },
    'Session confirmed and XP awarded'
  );

  return {
    id: result.handshake.id,
    status: result.handshake.status,
    completedAt: result.handshake.completedAt,
    isSkillSwap: result.handshake.isSkillSwap,
    xpAwarded: result.xpAwarded,
  };
};

