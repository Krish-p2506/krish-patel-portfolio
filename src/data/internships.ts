import { Internship } from '../types';

/**
 * ============================================================================
 * INTERNSHIPS & WORK EXPERIENCE DATA
 * ============================================================================
 * Add, edit, or remove your internships/experience below.
 * They will be automatically rendered in an alternating vertical timeline.
 * 
 * Properties:
 * - id: Unique string identifier (e.g. 'internship-1')
 * - company: Company / Organization Name
 * - role: Your Job Title / Role
 * - duration: Timeframe (e.g. 'May 2024 – July 2024')
 * - location: Location or 'Remote'
 * - type: 'Internship' | 'Full-time' | 'Apprenticeship' | 'Contract'
 * - description: High-level overview of your contribution
 * - responsibilities: Array of key bullet points
 * - technologies: Array of technologies used
 * - keyAchievement: Notable measurable highlight or impact
 * - companyLogo: Path to company logo image (e.g. '/internships/edunet.png') or fallback icon name
 */
export const internshipsData: Internship[] = [
  {
    id: "internship-1",
    company: "Edunet Foundation",
    role: "Data Analytics Intern",
    duration: "Aug 2026 – Sept 2026",
    location: "Remote",
    type: "Internship",
    description:
      "Selected for a 4-week Data Analytics internship by Edunet Foundation under the VOIS for Tech Program, supported by Vodafone Idea Foundation. The internship focused on Data Analytics, Python, Data Visualization, AI & LLMs, and project-based learning.",
    responsibilities: [
      "Learned key concepts, tools, and techniques used in Data Analytics.",
      "Performed hands-on data analysis using Python on HR, agriculture, business, and operations datasets.",
      "Analyzed datasets and prepared reports with the assistance of AI and LLM tools.",
      "Worked on data visualization concepts and practical analysis techniques.",
      "Developed an independent project with guidance from an assigned mentor."
    ],
    technologies: [
      "Python",
      "Data Analytics",
      "Data Visualization",
      "AI & LLMs"
    ],
    keyAchievement:
      "Completed a project-based Data Analytics internship and gained hands-on experience analyzing real-world datasets and preparing analytical reports.",
    companyLogo: "/internships/edunet.png"
  },
  {
    id: "internship-2",
    company: "Brainybeam Info-Tech PVT LTD",
    role: "Data Science & Machine Learning Intern",
    duration: "June 2026 – July 2026",
    location: "Ahmedabad,Gujrat(Remote)",
    type: "Internship",
    description: "Developed and fine-tuned predictive machine learning pipelines for customer churn analysis and automated classification of incoming service queries.",
    responsibilities: [
      "Engineered automated ETL data processing pipelines handling 500k+ records using Pandas, NumPy, and SQL.",
      "Implemented and evaluated supervised classification models (XGBoost, Random Forest, Logistic Regression) improving prediction accuracy by 14%.",
      "Collaborated with senior software architects to containerize and deploy ML inference endpoints using Flask and Docker.",
      "Conducted extensive Exploratory Data Analysis (EDA) and synthesized key business findings into executive Power BI dashboards.",
    ],
    technologies: ["Python", "Scikit-Learn", "Pandas", "NumPy", "SQL", "Flask", "Power BI", "Git"],
    keyAchievement: "Reduced query processing latency by 35% by optimizing feature selection and vectorization logic.",
    companyLogo: "/internships/brainybeam.png"
  },
  {
  id: "internship-3",

  company: "Microsoft Elevate",

  role: "Power BI Intern",

  duration: "Feb 2026 – March 2026",

  location: "Online",

  type: "Internship",

  description:
    "Completed a 4-week Microsoft Elevate internship focused on Power BI and emerging technologies, with hands-on learning, technical mentoring, Microsoft Learn courses, and project-based work.",

  responsibilities: [
    "Learned Power BI concepts and developed practical skills in data analysis and visualization.",

    "Completed curated learning content through Microsoft Learn and the Learning Management System.",

    "Participated in technical and mentoring sessions focused on emerging technologies and industry-relevant skills.",

    "Worked individually on a project with mentor guidance to identify a problem and develop a practical solution.",

    "Completed project submission and assessment as part of the internship program."
  ],

  technologies: [
    "Power BI",
    "Data Analytics",
    "Data Visualization",
    "Microsoft Learn"
  ],

  keyAchievement:
    "Successfully completed the 4-week Microsoft Elevate internship and earned a co-branded certificate with the AICTE logo.",

  companyLogo: "/internships/microsoft.png"
},
{
  id: "internship-4",

  company: "ApexPlanet Software Pvt. Ltd.",

  role: "Data Analyst Intern",

  duration: "2 Months",

  location: "Online",

  type: "Internship",

  description:
    "Completed a 2-month Data Analyst internship focused on end-to-end data analytics, including data cleaning, exploratory data analysis, SQL-based business analysis, interactive dashboarding, statistical validation, and data storytelling.",

  responsibilities: [
    "Performed data immersion, profiling, and quality assessment to identify missing values, duplicates, inconsistent formats, and outliers.",

    "Cleaned and transformed datasets using Python and Pandas, including standardizing data formats and creating analysis-ready features.",

    "Conducted exploratory data analysis using descriptive statistics and visualizations to identify trends, patterns, and relationships.",

    "Wrote SQL queries to answer business questions using filtering, aggregation, grouping, and multi-table joins.",

    "Defined key performance indicators (KPIs) and performed deep-dive analysis to generate actionable business insights.",

    "Designed and developed interactive dashboards using Power BI to present KPIs, trends, and analytical findings.",

    "Applied statistical methods and hypothesis testing to validate business findings using p-values and confidence intervals.",

    "Created data-driven presentations and storytelling reports to communicate analytical insights and business recommendations.",

    "Consolidated project work into a professional GitHub portfolio documenting the complete end-to-end data analytics workflow."
  ],

  technologies: [
    "Python",
    "Pandas",
    "SQL",
    "Power BI",
    "Data Cleaning",
    "EDA",
    "Data Visualization",
    "Statistics",
    "Hypothesis Testing"
  ],

  keyAchievement:
    "Successfully completed an end-to-end Data Analyst internship involving data preparation, EDA, SQL analysis, KPI development, interactive dashboarding, statistical validation, and portfolio development.",

  companyLogo: "/internships/apexplanet.png"
}
];
