import { SkillItem } from '../types';

/**
 * ============================================================================
 * SKILLS & TECHNOLOGIES DATA
 * ============================================================================
 * Configured with official industry logos and clear categorization.
 * 
 * Categories available:
 * - 'Programming'
 * - 'Web Development'
 * - 'Data / AI / ML'
 * - 'Database & Tools'
 */
export const skillsData: SkillItem[] = [
  // --------------------------------------------------------------------------
  // 1. PROGRAMMING LANGUAGES
  // --------------------------------------------------------------------------
  {
    name: "Python",
    category: "Programming",
    description: "Core language for Data Science, ML pipelines, automation, and backend APIs.",
    iconName: "Python",
    color: "#3776ab",
    highlight: true,
  },
  {
    name: "Java",
    category: "Programming",
    description: "Object-oriented programming, enterprise architecture, and data structures.",
    iconName: "Java",
    color: "#ea2d2e",
  },
  {
    name: "C",
    category: "Programming",
    description: "Foundational low-level concepts, memory management, algorithms, and pointers.",
    iconName: "C",
    color: "#00599c",
  },
  {
    name: "SQL",
    category: "Programming",
    description: "Complex relational queries, indexing, joins, aggregations, and schema design.",
    iconName: "Database",
    color: "#e38c00",
    highlight: true,
  },

  // --------------------------------------------------------------------------
  // 2. WEB DEVELOPMENT
  // --------------------------------------------------------------------------
  {
    name: "JavaScript",
    category: "Web Development",
    description: "Modern ES6+, asynchronous programming, DOM manipulation, and dynamic client logic.",
    iconName: "JavaScript",
    color: "#f7df1e",
    highlight: true,
  },
  {
    name: "HTML5",
    category: "Web Development",
    description: "Semantic web structure, accessibility standards, and modern markup conventions.",
    iconName: "HTML5",
    color: "#e34f26",
  },
  {
    name: "CSS3",
    category: "Web Development",
    description: "Responsive layouts, Flexbox, CSS Grid, keyframe animations, and 3D transforms.",
    iconName: "CSS3",
    color: "#1572b6",
  },
  {
    name: "PHP",
    category: "Web Development",
    description: "Server-side scripting, form processing, server architecture, and database connectivity.",
    iconName: "PHP",
    color: "#777bb4",
  },

  // --------------------------------------------------------------------------
  // 3. DATA / AI / ML
  // --------------------------------------------------------------------------
  {
    name: "Machine Learning",
    category: "Data / AI / ML",
    description: "Supervised & unsupervised learning, classification, regression, and clustering algorithms.",
    iconName: "BrainCircuit",
    color: "#a855f7",
    highlight: true,
  },
  {
    name: "Deep Learning & CNN",
    category: "Data / AI / ML",
    description: "Neural network architectures, convolutional networks for computer vision and feature extraction.",
    iconName: "Network",
    color: "#ec4899",
    highlight: true,
  },
  {
    name: "TensorFlow & Keras",
    category: "Data / AI / ML",
    description: "Building, training, optimizing, and evaluating deep neural network models at scale.",
    iconName: "TensorFlow",
    color: "#ff6f00",
    highlight: true,
  },
  {
    name: "Scikit-Learn",
    category: "Data / AI / ML",
    description: "Statistical modeling, hyperparameter tuning, model evaluation metrics, and preprocessing pipelines.",
    iconName: "ScikitLearn",
    color: "#f7931e",
  },
  {
    name: "Pandas",
    category: "Data / AI / ML",
    description: "High-performance data wrangling, cleaning, transformation, and analytical aggregations.",
    iconName: "Pandas",
    color: "#150458",
    highlight: true,
  },
  {
    name: "NumPy",
    category: "Data / AI / ML",
    description: "Multi-dimensional array computations, vectorization, linear algebra, and mathematical operations.",
    iconName: "NumPy",
    color: "#4dabcf",
  },
  {
    name: "Matplotlib & Seaborn",
    category: "Data / AI / ML",
    description: "Exploratory data visualization, statistical plots, distribution heatmaps, and storytelling charts.",
    iconName: "BarChart3",
    color: "#11557c",
  },
  {
    name: "Natural Language Processing (NLP)",
    category: "Data / AI / ML",
    description: "Text preprocessing, tokenization, sentiment classification, and semantic embeddings.",
    iconName: "MessageSquareCode",
    color: "#06b6d4",
  },

  // --------------------------------------------------------------------------
  // 4. DATABASE & TOOLS
  // --------------------------------------------------------------------------
  {
    name: "PostgreSQL",
    category: "Database & Tools",
    description: "Advanced relational database management, ACID transactions, complex indexing, and JSONB queries.",
    iconName: "PostgreSQL",
    color: "#336791",
    highlight: true,
  },
  {
    name: "MySQL",
    category: "Database & Tools",
    description: "Relational database architecture, stored procedures, indexing strategies, and query optimization.",
    iconName: "MySQL",
    color: "#00758f",
  },
  {
    name: "SQLAlchemy",
    category: "Database & Tools",
    description: "Python Object Relational Mapping (ORM) for robust, abstracted database transactions and modeling.",
    iconName: "SQLAlchemy",
    color: "#d71f00",
  },
  {
    name: "Git",
    category: "Database & Tools",
    description: "Distributed version control system, branching strategies, commit history, merges, and rebasing.",
    iconName: "Git",
    color: "#f05032",
    highlight: true,
  },
  {
    name: "GitHub",
    category: "Database & Tools",
    description: "Remote repository hosting, pull requests, code reviews, collaboration, and CI/CD automation.",
    iconName: "GitHub",
    color: "#f1f5f9",
    highlight: true,
  },
  {
    name: "Tableau",
    category: "Database & Tools",
    description: "Visual data analytics, interactive business dashboards, parameter controls, and enterprise reporting.",
    iconName: "Tableau",
    color: "#e97627",
    highlight: true,
  },
  {
    name: "Power BI",
    category: "Database & Tools",
    description: "Interactive business intelligence dashboards, DAX queries, data modeling, and KPI reports.",
    iconName: "PowerBI",
    color: "#f2c811",
    highlight: true,
  },
  {
    name: "VS Code",
    category: "Database & Tools",
    description: "Primary engineering IDE configured with modern extensions, debuggers, formatters, and linters.",
    iconName: "VSCode",
    color: "#007acc",
  },
];
