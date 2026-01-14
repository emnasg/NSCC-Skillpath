import prisma from './prismaClient.js';
import { hashPassword } from '../common/utils/password.js';
import { logger } from '../config/logger.js';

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
    },
    {
      email: 'bob.smith@nscc.ca',
      username: 'bobsmith',
      password: 'Password123!',
      firstName: 'Bob',
      lastName: 'Smith',
    },
    {
      email: 'charlie.brown@nscc.ca',
      username: 'charlieb',
      password: 'Password123!',
      firstName: 'Charlie',
      lastName: 'Brown',
    },
    {
      email: 'diana.prince@nscc.ca',
      username: 'dianap',
      password: 'Password123!',
      firstName: 'Diana',
      lastName: 'Prince',
    },
    {
      email: 'emma.watson@nscc.ca',
      username: 'emmaw',
      password: 'Password123!',
      firstName: 'Emma',
      lastName: 'Watson',
    },
    {
      email: 'frank.miller@nscc.ca',
      username: 'frankm',
      password: 'Password123!',
      firstName: 'Frank',
      lastName: 'Miller',
    },
    {
      email: 'grace.hopper@nscc.ca',
      username: 'graceh',
      password: 'Password123!',
      firstName: 'Grace',
      lastName: 'Hopper',
    },
    {
      email: 'henry.ford@nscc.ca',
      username: 'henryf',
      password: 'Password123!',
      firstName: 'Henry',
      lastName: 'Ford',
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
  logger.info('Seeding sample user skills...');

  // Get skills for assignment
  const skillMap = {};
  const skillNames = [
    'JavaScript',
    'React',
    'Python',
    'SQL',
    'Node.js',
    'Git',
    'UI Design',
    'Communication',
  ];

  for (const skillName of skillNames) {
    const skill = createdSkills.find((s) => s.name === skillName);
    if (skill) {
      skillMap[skillName] = skill;
    }
  }

  // Assign skills to first user (Alice) as an example
  if (createdUsers.length > 0) {
    const alice = createdUsers[0];

    // Clear existing skills for Alice (if any)
    await prisma.userSkill.deleteMany({
      where: { userId: alice.id },
    });

    // Prepare skills data
    const strengthsData = [];
    const learningNeedsData = [];

    if (skillMap['JavaScript']) {
      strengthsData.push({
        userId: alice.id,
        skillId: skillMap['JavaScript'].id,
        type: 'STRENGTH',
      });
    }
    if (skillMap['React']) {
      strengthsData.push({
        userId: alice.id,
        skillId: skillMap['React'].id,
        type: 'STRENGTH',
      });
    }
    if (skillMap['Git']) {
      strengthsData.push({
        userId: alice.id,
        skillId: skillMap['Git'].id,
        type: 'STRENGTH',
      });
    }

    if (skillMap['SQL']) {
      learningNeedsData.push({
        userId: alice.id,
        skillId: skillMap['SQL'].id,
        type: 'LEARNING_NEED',
      });
    }
    if (skillMap['Python']) {
      learningNeedsData.push({
        userId: alice.id,
        skillId: skillMap['Python'].id,
        type: 'LEARNING_NEED',
      });
    }
    if (skillMap['Node.js']) {
      learningNeedsData.push({
        userId: alice.id,
        skillId: skillMap['Node.js'].id,
        type: 'LEARNING_NEED',
      });
    }

    // Add strengths and learning needs
    if (strengthsData.length > 0) {
      await prisma.userSkill.createMany({
        data: strengthsData,
        skipDuplicates: true,
      });
    }
    if (learningNeedsData.length > 0) {
      await prisma.userSkill.createMany({
        data: learningNeedsData,
        skipDuplicates: true,
      });
    }

    logger.info(
      {
        userId: alice.id,
        strengths: strengthsData.length,
        learningNeeds: learningNeedsData.length,
      },
      'Sample user skills assigned to Alice'
    );
  }

  // ============================================
  // Summary
  // ============================================
  logger.info('Database seed completed successfully');
  logger.info({
    skills: createdSkills.length,
    users: createdUsers.length,
  }, 'Seed summary');

  // Log test credentials
  logger.info('Test user credentials:');
  logger.info('Email: alice.johnson@nscc.ca, Username: alicej, Password: Password123!');
  logger.info('Email: bob.smith@nscc.ca, Username: bobsmith, Password: Password123!');
  logger.info('(All users use the same password: Password123!)');
}

main()
  .catch((e) => {
    logger.error(e, 'Error seeding database');
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

