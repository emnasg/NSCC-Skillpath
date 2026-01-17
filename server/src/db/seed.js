import prisma from './prismaClient.js';
import { hashPassword } from '../common/utils/password.js';
import { logger } from '../config/logger.js';
import { recalculateOnboardingStatus } from '../modules/users/users.service.js';

async function main() {
  logger.info('Starting database seed...');

  // ============================================
  // Skills Seeding
  // ============================================
  logger.info('Seeding skills...');

  const skillsData = [
    // Programming Languages
    { name: 'JavaScript', description: 'Programming language for web development' },
    { name: 'Python', description: 'High-level programming language' },
    { name: 'Java', description: 'Object-oriented programming language' },
    { name: 'TypeScript', description: 'Typed superset of JavaScript' },
    { name: 'C++', description: 'General-purpose programming language' },
    { name: 'C#', description: 'Microsoft programming language' },
    { name: 'Go', description: 'Google programming language' },
    { name: 'Rust', description: 'Systems programming language' },

    // Web Development
    { name: 'React', description: 'JavaScript library for building user interfaces' },
    { name: 'Vue.js', description: 'Progressive JavaScript framework' },
    { name: 'Angular', description: 'TypeScript-based web framework' },
    { name: 'Node.js', description: 'JavaScript runtime for server-side development' },
    { name: 'Express.js', description: 'Web application framework for Node.js' },
    { name: 'Next.js', description: 'React framework for production' },
    { name: 'HTML/CSS', description: 'Markup and styling languages' },
    { name: 'Tailwind CSS', description: 'Utility-first CSS framework' },

    // Backend & Databases
    { name: 'SQL', description: 'Structured Query Language for databases' },
    { name: 'MySQL', description: 'Relational database management system' },
    { name: 'PostgreSQL', description: 'Advanced open-source relational database' },
    { name: 'MongoDB', description: 'NoSQL document database' },
    { name: 'Redis', description: 'In-memory data structure store' },
    { name: 'REST API', description: 'RESTful API design and development' },
    { name: 'GraphQL', description: 'Query language for APIs' },
    { name: 'Prisma', description: 'Next-generation ORM for Node.js' },

    // DevOps & Tools
    { name: 'Git', description: 'Version control system' },
    { name: 'Docker', description: 'Containerization platform' },
    { name: 'Kubernetes', description: 'Container orchestration platform' },
    { name: 'AWS', description: 'Amazon Web Services cloud platform' },
    { name: 'CI/CD', description: 'Continuous Integration and Deployment' },
    { name: 'Linux', description: 'Unix-like operating system' },

    // Mobile Development
    { name: 'React Native', description: 'Framework for building mobile apps' },
    { name: 'Flutter', description: 'UI toolkit for mobile development' },
    { name: 'iOS Development', description: 'Apple mobile platform development' },
    { name: 'Android Development', description: 'Google mobile platform development' },

    // Data Science & AI
    { name: 'Data Analysis', description: 'Analyzing and interpreting data' },
    { name: 'Machine Learning', description: 'AI technique for pattern recognition' },
    { name: 'Pandas', description: 'Python data analysis library' },
    { name: 'NumPy', description: 'Python numerical computing library' },
    { name: 'TensorFlow', description: 'Machine learning framework' },

    // Design & UI/UX
    { name: 'UI Design', description: 'User interface design' },
    { name: 'UX Design', description: 'User experience design' },
    { name: 'Figma', description: 'Collaborative design tool' },
    { name: 'Adobe XD', description: 'UX/UI design and prototyping tool' },
    { name: 'Photoshop', description: 'Image editing software' },

    // Soft Skills
    { name: 'Public Speaking', description: 'Speaking effectively in front of audiences' },
    { name: 'Technical Writing', description: 'Writing technical documentation' },
    { name: 'Project Management', description: 'Planning and executing projects' },
    { name: 'Team Leadership', description: 'Leading and motivating teams' },
    { name: 'Problem Solving', description: 'Analyzing and solving complex problems' },
    { name: 'Communication', description: 'Effective verbal and written communication' },
    { name: 'Time Management', description: 'Managing time efficiently' },
    { name: 'Mentoring', description: 'Guiding and teaching others' },

    // Other Technical Skills
    { name: 'System Design', description: 'Designing scalable systems' },
    { name: 'Algorithms', description: 'Problem-solving algorithms and data structures' },
    { name: 'Data Structures', description: 'Organizing and storing data efficiently' },
    { name: 'Cybersecurity', description: 'Protecting systems and data' },
    { name: 'Blockchain', description: 'Distributed ledger technology' },
    { name: 'Resume Writing', description: 'Creating effective resumes' },
    { name: 'Interview Preparation', description: 'Preparing for technical interviews' },
  ];

  const createdSkills = [];
  for (const skillData of skillsData) {
    const skill = await prisma.skill.upsert({
      where: { name: skillData.name },
      update: {},
      create: skillData,
    });
    createdSkills.push(skill);
  }

  logger.info({ count: createdSkills.length }, 'Skills seeded successfully');

  // ============================================
  // Users Seeding
  // ============================================
  logger.info('Seeding users...');

  const usersData = [
    // First user: Josh Johnston - Main demo user
    {
      email: 'josh.johnston@nscc.ca',
      username: 'joshjohnston',
      password: 'Password123!',
      firstName: 'Josh',
      lastName: 'Johnston',
      bio: 'Full-stack developer passionate about React, Node.js, and modern web technologies. Love building scalable applications and sharing knowledge with others!',
    },
    // Second user: Kushal Soni
    {
      email: 'kushal.soni@nscc.ca',
      username: 'kushalsoni',
      password: 'Password123!',
      firstName: 'Kushal',
      lastName: 'Soni',
      bio: 'Software engineer specializing in TypeScript, Express.js, and database design. Always eager to learn new frameworks and mentor others.',
    },
    // Third user: Emmanuel Asiegbu - For onboarding demo (no bio, no skills)
    // Note: username is required by schema, but bio will be empty and no skills for onboarding demo
    {
      email: 'emmanuel.asiegbu@nscc.ca',
      username: 'emmanuela', // Required by schema, but user will complete onboarding
      password: 'Password123!',
      firstName: 'Emmanuel',
      lastName: 'Asiegbu',
      bio: '', // Empty bio for onboarding demo
    },
    // User 4-12: Additional users with both technical and non-technical skills
    {
      email: 'sarah.chen@nscc.ca',
      username: 'sarahchen',
      password: 'Password123!',
      firstName: 'Sarah',
      lastName: 'Chen',
      bio: 'UI/UX designer with expertise in Figma and Adobe XD. Strong communication and project management skills. Looking to learn React and frontend development.',
    },
    {
      email: 'michael.rodriguez@nscc.ca',
      username: 'michaelr',
      password: 'Password123!',
      firstName: 'Michael',
      lastName: 'Rodriguez',
      bio: 'Backend engineer specializing in Python, SQL, and REST APIs. Excellent problem-solving and mentoring abilities. Want to learn React and TypeScript.',
    },
    {
      email: 'priya.patel@nscc.ca',
      username: 'priyap',
      password: 'Password123!',
      firstName: 'Priya',
      lastName: 'Patel',
      bio: 'Data scientist with Python, Machine Learning, and Data Analysis expertise. Strong technical writing skills. Interested in learning web development.',
    },
    {
      email: 'david.kim@nscc.ca',
      username: 'davidkim',
      password: 'Password123!',
      firstName: 'David',
      lastName: 'Kim',
      bio: 'DevOps engineer with Git, Docker, and AWS experience. Great at team leadership and time management. Eager to learn frontend frameworks.',
    },
    {
      email: 'lisa.anderson@nscc.ca',
      username: 'lisaanderson',
      password: 'Password123!',
      firstName: 'Lisa',
      lastName: 'Anderson',
      bio: 'Full-stack developer experienced in JavaScript, React, and Node.js. Strong public speaking and communication skills. Want to learn Python and data science.',
    },
    {
      email: 'james.wilson@nscc.ca',
      username: 'jameswilson',
      password: 'Password123!',
      firstName: 'James',
      lastName: 'Wilson',
      bio: 'Mobile developer specializing in React Native and Flutter. Excellent problem-solving abilities. Looking to expand backend and database knowledge.',
    },
    {
      email: 'maria.garcia@nscc.ca',
      username: 'mariag',
      password: 'Password123!',
      firstName: 'Maria',
      lastName: 'Garcia',
      bio: 'Database administrator with deep knowledge of MySQL, PostgreSQL, and MongoDB. Strong mentoring and project management skills. Want to learn frontend development.',
    },
    {
      email: 'robert.taylor@nscc.ca',
      username: 'robertt',
      password: 'Password123!',
      firstName: 'Robert',
      lastName: 'Taylor',
      bio: 'Cybersecurity expert with system design and algorithms expertise. Great communication and technical writing skills. Interested in learning web frameworks.',
    },
    {
      email: 'jennifer.lee@nscc.ca',
      username: 'jenniferl',
      password: 'Password123!',
      firstName: 'Jennifer',
      lastName: 'Lee',
      bio: 'Frontend developer passionate about Vue.js, Angular, and Tailwind CSS. Strong UI/UX design skills. Looking to learn backend development and databases.',
    },
  ];

  const createdUsers = [];
  for (const userData of usersData) {
    const hashedPassword = await hashPassword(userData.password);
    const user = await prisma.user.upsert({
      where: { email: userData.email },
      update: {},
      create: {
        ...userData,
        password: hashedPassword,
      },
    });
    createdUsers.push(user);
  }

  logger.info({ count: createdUsers.length }, 'Users seeded successfully');

  // ============================================
  // User Skills Seeding
  // ============================================
  logger.info('Seeding user skills for all users...');

  // Create a map of all skills by name for easy lookup
  const skillMap = {};
  for (const skill of createdSkills) {
    skillMap[skill.name] = skill;
  }

  // Define user skills configuration
  // Format: { strengths: [skillNames], learningNeeds: [skillNames] }
  const userSkillsConfig = [
    // Josh Johnston (user 0) - Main demo user - Full-stack with both technical and non-technical skills
    {
      userIndex: 0,
      strengths: ['JavaScript', 'React', 'Node.js', 'Communication', 'Problem Solving'],
      learningNeeds: ['Python', 'SQL', 'Machine Learning', 'Public Speaking'],
    },
    // Kushal Soni (user 1) - Backend expert with soft skills
    {
      userIndex: 1,
      strengths: ['TypeScript', 'Express.js', 'SQL', 'Mentoring', 'Technical Writing'],
      learningNeeds: ['React', 'Vue.js', 'UI Design', 'Project Management'],
    },
    // Emmanuel Asiegbu (user 2) - No skills for onboarding demo
    {
      userIndex: 2,
      strengths: [], // No skills for onboarding demo
      learningNeeds: [],
    },
    // Sarah Chen (user 3) - Designer with soft skills
    {
      userIndex: 3,
      strengths: ['UI Design', 'Figma', 'Adobe XD', 'Communication', 'Project Management'],
      learningNeeds: ['React', 'JavaScript', 'HTML/CSS', 'Git'],
    },
    // Michael Rodriguez (user 4) - Backend with mentoring skills
    {
      userIndex: 4,
      strengths: ['Python', 'SQL', 'REST API', 'Mentoring', 'Problem Solving'],
      learningNeeds: ['React', 'TypeScript', 'Node.js', 'Time Management'],
    },
    // Priya Patel (user 5) - Data scientist with writing skills
    {
      userIndex: 5,
      strengths: ['Python', 'Machine Learning', 'Data Analysis', 'Pandas', 'Technical Writing'],
      learningNeeds: ['React', 'Node.js', 'Express.js', 'Communication'],
    },
    // David Kim (user 6) - DevOps with leadership skills
    {
      userIndex: 6,
      strengths: ['Git', 'Docker', 'AWS', 'Team Leadership', 'Time Management'],
      learningNeeds: ['JavaScript', 'TypeScript', 'React', 'Problem Solving'],
    },
    // Lisa Anderson (user 7) - Full-stack with communication skills
    {
      userIndex: 7,
      strengths: ['JavaScript', 'React', 'Node.js', 'Public Speaking', 'Communication'],
      learningNeeds: ['Python', 'Data Analysis', 'Machine Learning', 'Mentoring'],
    },
    // James Wilson (user 8) - Mobile developer with problem-solving
    {
      userIndex: 8,
      strengths: ['React Native', 'Flutter', 'Problem Solving', 'Communication'],
      learningNeeds: ['SQL', 'Python', 'Node.js', 'Project Management'],
    },
    // Maria Garcia (user 9) - Database expert with mentoring
    {
      userIndex: 9,
      strengths: ['MySQL', 'PostgreSQL', 'MongoDB', 'Mentoring', 'Project Management'],
      learningNeeds: ['React', 'Vue.js', 'JavaScript', 'Time Management'],
    },
    // Robert Taylor (user 10) - Cybersecurity with communication
    {
      userIndex: 10,
      strengths: ['Cybersecurity', 'System Design', 'Algorithms', 'Communication', 'Technical Writing'],
      learningNeeds: ['React', 'Vue.js', 'Angular', 'Public Speaking'],
    },
    // Jennifer Lee (user 11) - Frontend with design skills
    {
      userIndex: 11,
      strengths: ['Vue.js', 'Angular', 'Tailwind CSS', 'UI Design', 'Figma'],
      learningNeeds: ['SQL', 'Python', 'Node.js', 'Mentoring'],
    },
  ];

  // Assign skills to all users
  let totalStrengths = 0;
  let totalLearningNeeds = 0;

  for (const config of userSkillsConfig) {
    if (config.userIndex >= createdUsers.length) {
      logger.warn({ userIndex: config.userIndex }, 'User index out of range, skipping');
      continue;
    }

    const user = createdUsers[config.userIndex];
    const username = user.username || user.email;

    // Clear existing skills for this user
    await prisma.userSkill.deleteMany({
      where: { userId: user.id },
    });

    // Prepare skills data
    const strengthsData = [];
    const learningNeedsData = [];

    // Add strengths
    for (const skillName of config.strengths) {
      const skill = skillMap[skillName];
      if (skill) {
        strengthsData.push({
          userId: user.id,
          skillId: skill.id,
          type: 'STRENGTH',
        });
      } else {
        logger.warn({ skillName, username }, 'Skill not found for strength assignment');
      }
    }

    // Add learning needs
    for (const skillName of config.learningNeeds) {
      const skill = skillMap[skillName];
      if (skill) {
        learningNeedsData.push({
          userId: user.id,
          skillId: skill.id,
          type: 'LEARNING_NEED',
        });
      } else {
        logger.warn({ skillName, username }, 'Skill not found for learning need assignment');
      }
    }

    // Add strengths and learning needs
    if (strengthsData.length > 0) {
      await prisma.userSkill.createMany({
        data: strengthsData,
        skipDuplicates: true,
      });
      totalStrengths += strengthsData.length;
    }
    if (learningNeedsData.length > 0) {
      await prisma.userSkill.createMany({
        data: learningNeedsData,
        skipDuplicates: true,
      });
      totalLearningNeeds += learningNeedsData.length;
    }

    logger.info(
      {
        username,
        strengths: strengthsData.length,
        learningNeeds: learningNeedsData.length,
      },
      `Skills assigned to ${username}`
    );
  }

  logger.info(
    {
      totalUsers: userSkillsConfig.length,
      totalStrengths,
      totalLearningNeeds,
    },
    'All user skills assigned successfully'
  );

  // ============================================
  // Recalculate Onboarding Status
  // ============================================
  logger.info('Recalculating onboarding status for all users...');

  let onboardedCount = 0;
  let notOnboardedCount = 0;

  for (const user of createdUsers) {
    try {
      const isOnboarded = await recalculateOnboardingStatus(user.id);
      if (isOnboarded) {
        onboardedCount++;
        logger.info({ userId: user.id, username: user.username }, 'User is onboarded');
      } else {
        notOnboardedCount++;
        logger.info({ userId: user.id, username: user.username }, 'User is not onboarded (missing bio or skills)');
      }
    } catch (error) {
      logger.error({ userId: user.id, username: user.username, error: error.message }, 'Failed to recalculate onboarding status');
    }
  }

  logger.info(
    {
      totalUsers: createdUsers.length,
      onboarded: onboardedCount,
      notOnboarded: notOnboardedCount,
    },
    'Onboarding status recalculation completed'
  );

  // ============================================
  // Handshake Seeding for Josh Johnston (Main Demo User)
  // ============================================
  logger.info('Seeding handshakes for Josh Johnston (main demo user)...');

  const joshJohnston = createdUsers[0]; // Josh Johnston
  // Users 4-12 (indices 3-11) for handshakes (excluding first 3 main users)
  // Filter out users without skills (like Emmanuel for onboarding demo)
  const handshakeUsersWithSkills = [];
  for (const user of createdUsers.slice(3)) {
    const skillCount = await prisma.userSkill.count({
      where: {
        userId: user.id,
        deletedAt: null,
      },
    });
    if (skillCount > 0) {
      handshakeUsersWithSkills.push(user);
    }
  }
  
  const handshakeUsers = handshakeUsersWithSkills;

  if (handshakeUsers.length < 6) {
    logger.warn({ count: handshakeUsers.length }, 'Not enough users with skills for handshake seeding (need at least 6)');
  } else {
    // Helper function to check if skill swap exists between two users
    const checkSkillSwap = async (senderId, receiverId) => {
      const senderStrengths = await prisma.userSkill.findMany({
        where: {
          userId: senderId,
          type: 'STRENGTH',
          deletedAt: null,
        },
        select: { skillId: true },
      });

      const receiverLearningNeeds = await prisma.userSkill.findMany({
        where: {
          userId: receiverId,
          type: 'LEARNING_NEED',
          deletedAt: null,
        },
        select: { skillId: true },
      });

      const senderStrengthIds = senderStrengths.map((s) => s.skillId);
      const receiverLearningNeedIds = receiverLearningNeeds.map((r) => r.skillId);
      return senderStrengthIds.some((id) => receiverLearningNeedIds.includes(id));
    };

    // Clear existing handshakes for Josh Johnston
    await prisma.handshake.deleteMany({
      where: {
        OR: [
          { senderId: joshJohnston.id },
          { receiverId: joshJohnston.id },
        ],
      },
    });

    const handshakes = [];
    let completedHandshakeCount = 0;

    // 1. PENDING - Outgoing (Josh sends to user 4)
    const pendingOutgoingUser = handshakeUsers[0];
    const isSkillSwap1 = await checkSkillSwap(joshJohnston.id, pendingOutgoingUser.id);
    handshakes.push({
      senderId: joshJohnston.id,
      receiverId: pendingOutgoingUser.id,
      message: 'Hi! I would love to learn Python and SQL from you. Would you be interested in a handshake?',
      isSkillSwap: isSkillSwap1,
      status: 'PENDING',
      createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
    });

    // 2. PENDING - Incoming (user 5 sends to Josh)
    const pendingIncomingUser = handshakeUsers[1];
    const isSkillSwap2 = await checkSkillSwap(pendingIncomingUser.id, joshJohnston.id);
    handshakes.push({
      senderId: pendingIncomingUser.id,
      receiverId: joshJohnston.id,
      message: 'Hello Josh! I\'m interested in learning React and JavaScript. Would you be available for a session?',
      isSkillSwap: isSkillSwap2,
      status: 'PENDING',
      createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
    });

    // 3. ACCEPTED - Outgoing (Josh sends to user 6, user 6 accepted)
    const acceptedOutgoingUser = handshakeUsers[2];
    const isSkillSwap3 = await checkSkillSwap(joshJohnston.id, acceptedOutgoingUser.id);
    handshakes.push({
      senderId: joshJohnston.id,
      receiverId: acceptedOutgoingUser.id,
      message: 'Hi! I\'d like to learn Git and Docker from you. Are you available?',
      isSkillSwap: isSkillSwap3,
      status: 'ACCEPTED',
      acceptedAt: new Date(Date.now() - 12 * 60 * 60 * 1000), // 12 hours ago
      createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
    });

    // 4. ACCEPTED - Incoming (user 7 sends to Josh, Josh accepted)
    const acceptedIncomingUser = handshakeUsers[3];
    const isSkillSwap4 = await checkSkillSwap(acceptedIncomingUser.id, joshJohnston.id);
    handshakes.push({
      senderId: acceptedIncomingUser.id,
      receiverId: joshJohnston.id,
      message: 'Hey Josh! I\'m looking to learn React and Node.js. Can you help me out?',
      isSkillSwap: isSkillSwap4,
      status: 'ACCEPTED',
      acceptedAt: new Date(Date.now() - 6 * 60 * 60 * 1000), // 6 hours ago
      createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
    });

    // 5. AWAITING_LEARNER_CONFIRMATION - Outgoing (Josh sends to user 8, user 8 marked done)
    const awaitingOutgoingUser = handshakeUsers[4];
    const isSkillSwap5 = await checkSkillSwap(joshJohnston.id, awaitingOutgoingUser.id);
    handshakes.push({
      senderId: joshJohnston.id,
      receiverId: awaitingOutgoingUser.id,
      message: 'Hello! I\'m interested in learning React Native. Would you be willing to teach me?',
      isSkillSwap: isSkillSwap5,
      status: 'AWAITING_LEARNER_CONFIRMATION',
      acceptedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), // 5 days ago
      sessionCoordinatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
      createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // 7 days ago
    });

    // 6. AWAITING_LEARNER_CONFIRMATION - Incoming (user 9 sends to Josh, Josh marked done)
    const awaitingIncomingUser = handshakeUsers[5];
    const isSkillSwap6 = await checkSkillSwap(awaitingIncomingUser.id, joshJohnston.id);
    handshakes.push({
      senderId: awaitingIncomingUser.id,
      receiverId: joshJohnston.id,
      message: 'Hi Josh! I\'d love to learn React and JavaScript from you. Are you available?',
      isSkillSwap: isSkillSwap6,
      status: 'AWAITING_LEARNER_CONFIRMATION',
      acceptedAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000), // 4 days ago
      sessionCoordinatedAt: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
      createdAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000), // 6 days ago
    });

    // 7. COMPLETED - Skill Swap (Josh sends to user 6, both get 300 XP)
    // Find a user where skill swap is possible
    let completedSkillSwapUser = null;
    let isSkillSwap7 = false;
    for (let i = 0; i < handshakeUsers.length; i++) {
      const user = handshakeUsers[i];
      const isSwap = await checkSkillSwap(joshJohnston.id, user.id);
      if (isSwap) {
        completedSkillSwapUser = user;
        isSkillSwap7 = true;
        break;
      }
    }
    
    if (completedSkillSwapUser && isSkillSwap7) {
      // Skill swap - both get 300 XP
      await prisma.handshake.create({
        data: {
          senderId: joshJohnston.id,
          receiverId: completedSkillSwapUser.id,
          message: 'Hi! I\'d like to learn about Cybersecurity and System Design. I can teach you React in return!',
          isSkillSwap: true,
          status: 'COMPLETED',
          acceptedAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000), // 10 days ago
          sessionCoordinatedAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000), // 8 days ago
          completedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), // 5 days ago
          createdAt: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000), // 12 days ago
        },
      });

      // Award XP: Skill swap = 300 XP each
      await prisma.user.update({
        where: { id: joshJohnston.id },
        data: {
          xp: { increment: 300 },
          handshakesCompleted: { increment: 1 },
        },
      });
      await prisma.user.update({
        where: { id: completedSkillSwapUser.id },
        data: {
          xp: { increment: 300 },
          handshakesCompleted: { increment: 1 },
        },
      });
      completedHandshakeCount++;
      logger.info('Created completed skill swap handshake with XP awarded');
    }

    // 8. COMPLETED - Simple Handshake (Josh sends to another user, only receiver gets 100 XP)
    // Find a user where skill swap is NOT possible (simple handshake)
    let completedSimpleUser = null;
    let isSkillSwap8 = false;
    for (let i = 0; i < handshakeUsers.length; i++) {
      const user = handshakeUsers[i];
      // Skip if this is the same user as skill swap
      if (completedSkillSwapUser && user.id === completedSkillSwapUser.id) {
        continue;
      }
      const isSwap = await checkSkillSwap(joshJohnston.id, user.id);
      if (!isSwap) {
        completedSimpleUser = user;
        isSkillSwap8 = false;
        break;
      }
    }
    
    if (completedSimpleUser && !isSkillSwap8) {
      // Simple handshake - only receiver gets 100 XP
      await prisma.handshake.create({
        data: {
          senderId: joshJohnston.id,
          receiverId: completedSimpleUser.id,
          message: 'Hello! I\'m interested in learning Vue.js and Angular. Can you help me?',
          isSkillSwap: false,
          status: 'COMPLETED',
          acceptedAt: new Date(Date.now() - 9 * 24 * 60 * 60 * 1000), // 9 days ago
          sessionCoordinatedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // 7 days ago
          completedAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000), // 4 days ago
          createdAt: new Date(Date.now() - 11 * 24 * 60 * 60 * 1000), // 11 days ago
        },
      });

      // Award XP: Simple handshake = 0 XP for sender, 100 XP for receiver
      await prisma.user.update({
        where: { id: joshJohnston.id },
        data: {
          handshakesCompleted: { increment: 1 },
        },
      });
      await prisma.user.update({
        where: { id: completedSimpleUser.id },
        data: {
          xp: { increment: 100 },
          handshakesCompleted: { increment: 1 },
        },
      });
      completedHandshakeCount++;
      logger.info('Created completed simple handshake with XP awarded');
    }

    // 9. DECLINED - Incoming (another user sends to Josh, Josh declined)
    // Find a user that hasn't been used yet for handshakes
    let declinedIncomingUser = null;
    const usedUserIds = new Set();
    usedUserIds.add(pendingOutgoingUser.id);
    usedUserIds.add(pendingIncomingUser.id);
    usedUserIds.add(acceptedOutgoingUser.id);
    usedUserIds.add(acceptedIncomingUser.id);
    usedUserIds.add(awaitingOutgoingUser.id);
    usedUserIds.add(awaitingIncomingUser.id);
    if (completedSkillSwapUser) usedUserIds.add(completedSkillSwapUser.id);
    if (completedSimpleUser) usedUserIds.add(completedSimpleUser.id);
    
    for (const user of handshakeUsers) {
      if (!usedUserIds.has(user.id)) {
        declinedIncomingUser = user;
        break;
      }
    }
    
    // If all users are used, use the first available one (but different from pending incoming)
    if (!declinedIncomingUser && handshakeUsers.length > 0) {
      // Try to find one that's not the pending incoming user
      for (const user of handshakeUsers) {
        if (user.id !== pendingIncomingUser.id) {
          declinedIncomingUser = user;
          break;
        }
      }
      // If still not found, just use the first one
      if (!declinedIncomingUser) {
        declinedIncomingUser = handshakeUsers[0];
      }
    }
    
    if (declinedIncomingUser) {
      const isSkillSwap9 = await checkSkillSwap(declinedIncomingUser.id, joshJohnston.id);
      handshakes.push({
        senderId: declinedIncomingUser.id,
        receiverId: joshJohnston.id,
        message: 'Hi Josh! I\'m looking to learn React. Are you available?',
        isSkillSwap: isSkillSwap9,
        status: 'DECLINED',
        createdAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000), // 8 days ago
      });
    }

    // Create all other handshakes
    if (handshakes.length > 0) {
      await prisma.handshake.createMany({
        data: handshakes,
      });
      logger.info({ count: handshakes.length }, 'Handshakes created for Josh Johnston');
    }

    logger.info(
      {
        totalHandshakes: handshakes.length + completedHandshakeCount,
        completedHandshakes: completedHandshakeCount,
      },
      'Handshake seeding completed for Josh Johnston'
    );
  }

  // ============================================
  // Summary
  // ============================================
  logger.info('Database seed completed successfully');
  logger.info({
    skills: createdSkills.length,
    users: createdUsers.length,
    totalStrengths,
    totalLearningNeeds,
  }, 'Seed summary');

  // Log demo user credentials
  logger.info('');
  logger.info('=== DEMO USER CREDENTIALS ===');
  logger.info('Main Demo User (Josh Johnston):');
  logger.info('  Email: josh.johnston@nscc.ca');
  logger.info('  Username: joshjohnston');
  logger.info('  Password: Password123!');
  logger.info('');
  logger.info('Second Demo User (Kushal Soni):');
  logger.info('  Email: kushal.soni@nscc.ca');
  logger.info('  Username: kushalsoni');
  logger.info('  Password: Password123!');
  logger.info('');
  logger.info('Onboarding Demo User (Emmanuel Asiegbu):');
  logger.info('  Email: emmanuel.asiegbu@nscc.ca');
  logger.info('  Username: emmanuela');
  logger.info('  Password: Password123!');
  logger.info('  Note: This user has empty bio and no skills for onboarding demo');
  logger.info('');
  logger.info('(All users use the same password: Password123!)');
  logger.info('');
  logger.info('=== ONBOARDING STATUS ===');
  logger.info(`- ${onboardedCount} users are onboarded (have username + bio + skills)`);
  logger.info(`- ${notOnboardedCount} users are not onboarded (missing bio or skills)`);
  logger.info('');
  logger.info('=== JOSH JOHNSTON HANDSHAKES ===');
  logger.info('Josh Johnston has handshakes with the following statuses:');
  logger.info('  - PENDING (outgoing): Josh sent a handshake request');
  logger.info('  - PENDING (incoming): Josh received a handshake request');
  logger.info('  - ACCEPTED (outgoing): Josh sent, other user accepted');
  logger.info('  - ACCEPTED (incoming): Josh received, Josh accepted');
  logger.info('  - AWAITING_LEARNER_CONFIRMATION (outgoing): Josh sent, helper marked done, waiting for Josh to confirm');
  logger.info('  - AWAITING_LEARNER_CONFIRMATION (incoming): Josh received, Josh marked done, waiting for learner to confirm');
  logger.info('  - COMPLETED (skill swap): Both users received 300 XP');
  logger.info('  - COMPLETED (simple): Only helper received 100 XP');
  logger.info('  - DECLINED (incoming): Josh declined a handshake request');
  logger.info('');
  logger.info('All handshakes are with users 4-12 (excluding the first 3 main demo users)');
}

main()
  .catch((e) => {
    logger.error(e, 'Error seeding database');
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

