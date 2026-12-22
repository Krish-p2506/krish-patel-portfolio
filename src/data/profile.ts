import { ProfileConfig } from '../types';

/**
 * ============================================================================
 * PROFILE & PERSONAL CONFIGURATION
 * ============================================================================
 * Edit your personal details, biography, education, statistics, and photos below.
 * Everything in this file is dynamically rendered across the portfolio.
 */
export const profileData: ProfileConfig = {
  // 1. Basic Identity
  name: "KRISH PATEL",
  logoText: "Krish.dev",
  roleBadge: "IT Student • Data Science & AI Enthusiast • Software Developer",

  // 2. Hero Section Tagline & Typing Words
  heroTagline: "Turning Data and Ideas into Intelligent Solutions.",
  typewriterWords: [
    "Machine Learning Solutions",
    "Modern Web Applications",
    "Data-Driven Insights",
    "Next-Gen User Interfaces",
    "Intelligent Systems"
  ],

  // 3. Images / Photos (You can replace these with your own image URLs or local assets in /public)
  heroAvatar: "profile.jpg", // Replace with your own image URL or local asset
  aboutAvatar: "profile1.png", // Replace with your own image URL or local asset

  // 4. About Section Details

aboutGreeting:
  "Hello! I'm an IT student with a strong interest in Data Science, Artificial Intelligence, and Machine Learning.",

aboutParagraphs: [
  "I enjoy learning how data and technology can be used to solve real-world problems. I have been exploring Python, Data Analysis, Machine Learning, Deep Learning, and AI while working on projects and improving my practical skills.",

  "I am continuously learning and building projects to strengthen my knowledge and gain hands-on experience. My goal is to grow as a technology professional and build intelligent solutions using Data, AI, and Machine Learning."
],

  // 5. Education
  education: {
    degree: "Bachelor of Technology in Information Technology",
    institution: "[GTU University / SVIT Vasad]",
    year: "2023 - 2027",
    gpa: "9.67 / 10",
    specialization: "Information & Technology"
  },

  // 6. Career Interests / Focus Areas
  careerInterests: [
    "Applied Machine Learning & Deep Learning",
    "Data Analytics & Business Intelligence",
    "Quality Assurance & Software Testing",
    "Python and Java Devlopment",
    "Interactive UI/UX & Web Performance"
  ],

  // 7. Core Ambition / Goals
  goals: "Eager to contribute to forward-thinking engineering teams, build impactful AI-driven products, and continuously expand my skill set through challenging real-world problems.",

  // 8. Statistics Counter (Animated in About section)
  stats: [
    {
      label: "Projects Completed",
      value: 10,
      suffix: "+",
      description: "Full-stack apps, ML models & data pipelines"
    },
    {
      label: "Internships & Exp",
      value: 5,
      suffix: "+",
      description: "Hands-on industry & research experience"
    },
    {
      label: "Tech Mastered",
      value: 20,
      suffix: "+",
      description: "Languages, frameworks & analytical tools"
    },
    {
      label: "Certifications",
      value: 3,
      suffix: "+",
      description: "Accredited courses & achievements"
    }
  ],

  // 9. Contact & Availability
  contactEmail: "krrishh32@gmail.com",
  location: "Open for Global Remote & Relocation",
  availableForWork: false,
  statusText: "",

  // 10. Resume / CV Configuration
  resume: {
    downloadUrl: "resume.pdf", // Replace with direct link to your PDF, e.g. "/resume.pdf"
    previewTitle: "IT Undergraduate & Software Engineer",
    focusAreas: "Data Analyst, Data Science, Machine Learning, Python, Java",
    verifiedQualifications: "Data Science, Machine Learning, Modern React & Full-Stack Systems"
  }
};
