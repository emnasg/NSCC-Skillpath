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
    {
      email: 'alice.johnson@nscc.ca',
      username: 'alicej',
      password: 'Password123!',
      firstName: 'Alice',
      lastName: 'Johnson',
      bio: 'Frontend developer passionate about React and modern web technologies. Love building user-friendly interfaces!',
    },
    {
      email: 'bob.smith@nscc.ca',
      username: 'bobsmith',
      password: 'Password123!',
      firstName: 'Bob',
      lastName: 'Smith',
      bio: 'Backend engineer specializing in Python and Node.js. Always eager to learn new technologies and share knowledge.',
    },
    {
      email: 'charlie.brown@nscc.ca',
      username: 'charlieb',
      password: 'Password123!',
      firstName: 'Charlie',
      lastName: 'Brown',
      bio: 'UI/UX designer with a passion for creating beautiful and functional designs. Looking to expand my technical skills.',
    },
    {
      email: 'diana.prince@nscc.ca',
      username: 'dianap',
      password: 'Password123!',
      firstName: 'Diana',
      lastName: 'Prince',
      bio: 'Full-stack developer experienced in TypeScript and Node.js. Interested in learning more about databases and data management.',
    },
    {
      email: 'emma.watson@nscc.ca',
      username: 'emmaw',
      password: 'Password123!',
      firstName: 'Emma',
      lastName: 'Watson',
      bio: 'Database expert with deep knowledge of SQL, MySQL, and PostgreSQL. Excited to learn frontend frameworks.',
    },
    {
      email: 'frank.miller@nscc.ca',
      username: 'frankm',
      password: 'Password123!',
      firstName: 'Frank',
      lastName: 'Miller',
      bio: 'Frontend expert specializing in React, Vue.js, and Angular. Looking to expand backend knowledge.',
    },
    {
      email: 'grace.hopper@nscc.ca',
      username: 'graceh',
      password: 'Password123!',
      firstName: 'Grace',
      lastName: 'Hopper',
      bio: 'DevOps engineer with expertise in Git, Docker, and CI/CD pipelines. Eager to learn frontend development.',
    },
    {
      email: 'henry.ford@nscc.ca',
      username: 'henryf',
      password: 'Password123!',
      firstName: 'Henry',
      lastName: 'Ford',
      bio: 'Data scientist passionate about Python, machine learning, and data analysis. Excited to learn web development.',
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
    // Alice - Frontend expert, wants backend skills
    {
      userIndex: 0, // alice.johnson@nscc.ca
      strengths: ['JavaScript', 'React', 'Git'],
      learningNeeds: ['SQL', 'Python', 'Node.js'],
    },
    // Bob - Backend expert, wants frontend skills (SKILL SWAP with Alice!)
    {
      userIndex: 1, // bob.smith@nscc.ca
      strengths: ['Python', 'SQL', 'Node.js'],
      learningNeeds: ['React', 'JavaScript', 'UI Design'],
    },
    // Charlie - Designer, wants frontend skills
    {
      userIndex: 2, // charlie.brown@nscc.ca
      strengths: ['UI Design', 'Figma', 'Communication'],
      learningNeeds: ['JavaScript', 'React', 'Git'],
    },
    // Diana - Full-stack developer, wants database skills
    {
      userIndex: 3, // diana.prince@nscc.ca
      strengths: ['TypeScript', 'Node.js', 'Express.js'],
      learningNeeds: ['Python', 'SQL', 'MongoDB'],
    },
    // Emma - Database expert, wants frontend skills
    {
      userIndex: 4, // emma.watson@nscc.ca
      strengths: ['SQL', 'MySQL', 'PostgreSQL'],
      learningNeeds: ['React', 'Vue.js', 'Angular'],
    },
    // Frank - Frontend expert, wants backend skills (SKILL SWAP with Bob, Diana, Emma!)
    {
      userIndex: 5, // frank.miller@nscc.ca
      strengths: ['React', 'Vue.js', 'Angular'],
      learningNeeds: ['SQL', 'Python', 'Node.js'],
    },
    // Grace - DevOps expert, wants frontend skills
    {
      userIndex: 6, // grace.hopper@nscc.ca
      strengths: ['Git', 'Docker', 'CI/CD'],
      learningNeeds: ['JavaScript', 'TypeScript', 'React'],
    },
    // Henry - Data scientist, wants web development skills
    {
      userIndex: 7, // henry.ford@nscc.ca
      strengths: ['Python', 'Data Analysis', 'Machine Learning'],
      learningNeeds: ['React', 'Node.js', 'Express.js'],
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
  // Summary
  // ============================================
  logger.info('Database seed completed successfully');
  logger.info({
    skills: createdSkills.length,
    users: createdUsers.length,
    totalStrengths,
    totalLearningNeeds,
  }, 'Seed summary');

  // Log test credentials
  logger.info('Test user credentials:');
  logger.info('Email: alice.johnson@nscc.ca, Username: alicej, Password: Password123!');
  logger.info('Email: bob.smith@nscc.ca, Username: bobsmith, Password: Password123!');
  logger.info('Email: frank.miller@nscc.ca, Username: frankm, Password: Password123!');
  logger.info('(All users use the same password: Password123!)');
  logger.info('');
  logger.info('Onboarding Status:');
  logger.info(`- ${onboardedCount} users are onboarded (have username + bio + skills)`);
  logger.info(`- ${notOnboardedCount} users are not onboarded (missing skills)`);

  // Log expected skill swaps for testing recommendations
  logger.info('');
  logger.info('Expected Skill Swaps (for testing recommendations):');
  logger.info('1. Alice ↔ Bob: Mutual match - Alice needs Python/SQL/Node.js (Bob teaches), Bob needs React/JavaScript (Alice teaches)');
  logger.info('2. Bob ↔ Frank: Mutual match - Bob needs React (Frank teaches), Frank needs SQL/Python/Node.js (Bob teaches)');
  logger.info('3. Emma ↔ Frank: Mutual match - Emma needs React (Frank teaches), Frank needs SQL (Emma teaches)');
  logger.info('');
  logger.info('One-way matches (no skill swap):');
  logger.info('- Charlie needs JavaScript/React/Git (Alice can teach, but Charlie cannot teach Alice)');
  logger.info('- Grace needs JavaScript/React (Alice can teach, but Grace cannot teach Alice)');
  logger.info('- Henry needs React/Node.js (Alice and Diana can teach, but Henry cannot teach them)');
  logger.info('- Frank needs SQL/Python/Node.js (Diana can teach Node.js, but Frank cannot teach Diana)');
  logger.info('');
  logger.info('To test recommendations:');
  logger.info('GET /api/users/{userId}/recommendations');
  logger.info('Example: GET /api/users/{aliceId}/recommendations');
  logger.info('Should return Bob first (skill swap), then other users');
}

main()
  .catch((e) => {
    logger.error(e, 'Error seeding database');
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

