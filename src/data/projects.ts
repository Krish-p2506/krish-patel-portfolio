import { Project } from '../types';

/**
 * ============================================================================
 * FEATURED PROJECTS DATA
 * ============================================================================
 * Add, edit, or remove your personal/academic projects below.
 * 
 * Categories available:
 * - 'Web'
 * - 'Data Science'
 * - 'Machine Learning'
 * - 'AI'
 * - 'Data Analytics'
 * - 'Full-Stack'
 * 
 * Properties:
 * - id: Unique string slug (e.g. 'neuro-vision')
 * - title: Main project title
 * - subtitle: One-line concise tagline
 * - category: Project category for filtering
 * - description: Card preview summary
 * - problemStatement: Detailed problem being solved (shown in modal)
 * - solution: Technical approach and architecture (shown in modal)
 * - features: Bullet points of capabilities (shown in modal)
 * - technologies: Array of technology strings
 * - image: Screenshot or banner image URL (can be an Unsplash URL or '/projects/my-img.png')
 * - githubUrl: Repository link
 * - liveUrl: Live deployment / demo URL (optional)
 * - featured: Highlight card or priority display
 * - metrics: Highlight badge (e.g. '94.8% Accuracy • <200ms Inference')
 */
export const projectsData: Project[] = [
  {
    id: "ai-customer-support-chatbot",
    title: "AI Customer Support Chatbot",
    subtitle: "AI-Powered Customer Support & Ticket Management Platform",
    category: "AI",
    shortDescription:
      "An AI-powered customer support platform that helps users create and manage support tickets while using Gemini AI to analyze queries, suggest categories and priorities, and generate helpful responses.",
    description:
      "An AI-powered customer support platform designed to simplify customer query management using artificial intelligence. It helps users create and manage support tickets while using Google's Gemini AI to analyze customer queries, suggest relevant categories and priorities, and generate helpful responses.",
    problemStatement:
      "Managing customer support queries manually slows down ticket triage, making it harder to categorize requests accurately, detect priority levels, and draft helpful responses quickly.",
    solution:
      "Built a full-stack customer support platform with React, TypeScript, FastAPI, Python, PostgreSQL, and SQLAlchemy, secured by JWT authentication and powered by Google's Gemini AI to analyze queries, suggest categories and priorities, and generate helpful responses.",
    objectives: [
      "Streamline customer query triage by automating initial query analysis with Google's Gemini AI.",
      "Reduce manual effort in ticket categorization, priority detection, and drafting helpful responses.",
      "Provide a secure, structured full-stack workflow for creating and managing support tickets."
    ],
    implementationDetails: [
      "Frontend built with React and TypeScript for interactive ticket creation and management.",
      "Backend API powered by FastAPI and Python with SQLAlchemy ORM connected to PostgreSQL.",
      "Authentication handled with JWT-based login and registration workflows.",
      "Integrated Google's Gemini AI to analyze queries, suggest ticket categories/priorities, and draft responses."
    ],
    features: [
      "AI-Powered Query Analysis: Uses Gemini AI to understand and analyze customer support queries.",
      "Smart Ticket Categorization: Suggests relevant categories based on the customer's query.",
      "Priority Detection: Helps identify the priority of support tickets.",
      "AI-Generated Responses: Generates helpful responses to customer queries using AI.",
      "Ticket Management: Allows users to create and manage support tickets.",
      "User Authentication: Provides a secure login and registration system."
    ],
    featureHighlights: [
      {
        title: "AI-Powered Query Analysis",
        description: "Uses Gemini AI to understand and analyze customer support queries.",
        icon: "BrainCircuit"
      },
      {
        title: "Smart Ticket Categorization",
        description: "Suggests relevant categories based on the customer's query.",
        icon: "Tags"
      },
      {
        title: "Priority Detection",
        description: "Helps identify the priority of support tickets.",
        icon: "Gauge"
      },
      {
        title: "AI-Generated Responses",
        description: "Generates helpful responses to customer queries using AI.",
        icon: "Sparkles"
      },
      {
        title: "Ticket Management",
        description: "Allows users to create and manage support tickets.",
        icon: "Ticket"
      },
      {
        title: "User Authentication",
        description: "Provides a secure login and registration system.",
        icon: "ShieldCheck"
      }
    ],
    technologies: [
      "React",
      "TypeScript",
      "FastAPI",
      "Python",
      "PostgreSQL",
      "Gemini AI",
      "SQLAlchemy",
      "JWT Authentication"
    ],
    liveUrl: "https://ai-customer-support-platform-sepia.vercel.app/",
    liveLabel: "Live Demo",
    visualTheme: "ai",
    featured: true
  },
  {
    id: "powerbi-job-market-analysis",
    title: "Power BI Job Market Analysis Dashboard",
    subtitle: "Developed as part of my 4-week Microsoft Elevate Power BI Internship",
    category: "Data Analytics",
    categoryLabel: "Data Analytics | Business Intelligence",
    context: "Developed as part of my 4-week Microsoft Elevate Power BI Internship.",
    shortDescription:
      "An interactive Microsoft Power BI dashboard analyzing job market trends to highlight in-demand technical skills, top hiring companies, regional distribution, and employment types.",
    description:
      "This project focuses on analyzing job market trends using Microsoft Power BI to help students and job seekers make better career decisions.\n\nThe main objective was to understand which technical skills are currently in demand, which companies are hiring, where job opportunities are available, and what types of employment opportunities are offered.\n\nUsing a job posting dataset, I performed data cleaning, data modeling, and data transformation to create an interactive dashboard that converts raw job data into meaningful insights.",
    problemStatement:
      "Students and job seekers often struggle to identify which technical skills employers actually demand, which companies are actively hiring, and where relevant opportunities are concentrated across regions and employment types.",
    solution:
      "Built an interactive Microsoft Power BI dashboard using Power Query data cleaning, transformation, and data modeling to visualize skill demand, hiring companies, regional distribution, and job types with interactive slicers.",
    objectives: [
      "Understand which technical skills are currently in highest demand across job postings.",
      "Identify top hiring companies and examine regional distribution of job opportunities.",
      "Compare employment types including Full-Time, Contract, and Internship roles to support career decisions."
    ],
    implementationDetails: [
      "Developed as part of a 4-week Microsoft Elevate Power BI Internship.",
      "Performed data cleaning and transformation on the raw job posting dataset using Power Query.",
      "Built relational data models in Microsoft Power BI for accurate cross-filtering and aggregation.",
      "Designed interactive visuals and slicers so users can dynamically explore skills, companies, regions, and job types."
    ],
    features: [
      "In-Demand Technical Skills: Identifies the most frequently required technical skills in job postings.",
      "Top Hiring Companies: Highlights companies with the highest number of job opportunities.",
      "Regional Job Distribution: Analyzes job opportunities across different locations and regions.",
      "Job Type Analysis: Explores different employment types, including Full-Time, Contract, and Internship roles.",
      "Interactive Dashboard: Allows users to explore job market trends through interactive slicers and visualizations.",
      "Data-Driven Insights: Helps students and job seekers understand market demand and make informed learning and career decisions."
    ],
    featureHighlights: [
      {
        title: "In-Demand Technical Skills",
        description: "Identifies the most frequently required technical skills in job postings.",
        icon: "BarChart3"
      },
      {
        title: "Top Hiring Companies",
        description: "Highlights companies with the highest number of job opportunities.",
        icon: "Building2"
      },
      {
        title: "Regional Job Distribution",
        description: "Analyzes job opportunities across different locations and regions.",
        icon: "MapPin"
      },
      {
        title: "Job Type Analysis",
        description: "Explores different employment types, including Full-Time, Contract, and Internship roles.",
        icon: "Briefcase"
      },
      {
        title: "Interactive Dashboard",
        description: "Allows users to explore job market trends through interactive slicers and visualizations.",
        icon: "SlidersHorizontal"
      },
      {
        title: "Data-Driven Insights",
        description: "Helps students and job seekers understand market demand and make informed learning and career decisions.",
        icon: "TrendingUp"
      }
    ],
    technologies: [
      "Microsoft Power BI",
      "Power Query",
      "Data Cleaning",
      "Data Modeling",
      "Data Visualization",
      "Data Analytics"
    ],
    image: "/projects/powerbi-job-market-dashboard.jpg",
    visualTheme: "analytics",
    featured: true
  },
  {
    id: "lifesaver",
    title: "LifeSaver",
    subtitle: "Community-Based Blood & Organ Donation Management Platform",
    category: "Full-Stack",
    categoryLabel: "Full-Stack Development | Social Impact | Blood & Organ Donation System",
    shortDescription:
      "A community-based blood and organ donation platform connecting donors, patients, doctors, and administrators. It helps users register, find suitable blood donors, submit blood requests, and manage donation-related activities through a role-based system.",
    description:
      "LifeSaver is a community-based blood and organ donation management platform designed to connect donors, patients, doctors, and administrators through a centralized web system.\n\nThe backend repository implements role-based registration, PHP session authentication with hashed passwords, and dedicated MySQL-backed dashboards for donors, patients, and doctors. Donors can maintain their contact details and availability status while viewing verified emergency requests matching their blood group; patients can submit blood requests and monitor their status history; and doctors can review pending requests, flag high-priority emergencies, and browse a read-only directory of registered donors.\n\nPublic landing, about, and contact pages also communicate the platform's mission and promote awareness around both blood and organ donation.",
    problemStatement:
      "During urgent medical needs, coordinating between patients requiring blood, available donors, and verifying doctors is slow and error-prone when handled through fragmented manual communication.",
    solution:
      "Developed a centralized PHP and MySQL web application with separate role-based registration and login flows, prepared-statement database queries, and dedicated dashboards that connect patients' blood requests, doctor verification actions, and matching donors.",
    objectives: [
      "Centralize blood donation coordination for donors, patients, doctors, and administrators in one web platform.",
      "Provide separate role-based registration and authenticated dashboard access tailored to each user group.",
      "Streamline blood request submission, medical verification, emergency prioritization, and request status tracking.",
      "Promote awareness of both blood and organ donation through dedicated informational pages."
    ],
    roles: ["Donors", "Patients", "Doctors", "Administrators"],
    features: [
      "Role-Based Registration: Separate registration forms and PHP handlers for donors, patients, doctors, and administrators (admin registration protected by a security code).",
      "User Authentication & Sessions: Role-specific login verifying password hashes via mysqli prepared statements against the matching role table, with PHP session management and logout.",
      "Donor Dashboard & Availability Management: Donors can update phone, city, and availability status (Available / Unavailable) and view verified or high-priority emergency requests matching their blood group with click-to-call contact links.",
      "Blood Request Management & Tracking: Patients can submit blood requests (blood group, city, hospital name, quantity) saved with Pending status and monitor their request history and status updates.",
      "Doctor Verification & Donor Directory: Doctors can approve or reject pending blood requests, mark requests as high priority emergencies, and inspect a read-only directory of registered donors (name, blood group, city, phone).",
      "Database Management: MySQL backend (lifesaver_db) managing donors, patients, doctors, admins, and blood_requests records via config.php.",
      "Organ Donation Awareness: Public Home and About pages highlighting the platform's blood and organ donation mission and quick-response workflow."
    ],
    featureHighlights: [
      {
        title: "Role-Based Registration",
        description: "Separate registration forms and PHP handlers for donors, patients, doctors, and security-code-protected administrators.",
        icon: "UserPlus"
      },
      {
        title: "User Authentication",
        description: "Role-based login with password_hash/password_verify, mysqli prepared statements, PHP sessions, and logout handling.",
        icon: "ShieldCheck"
      },
      {
        title: "Donor Management",
        description: "Logged-in donors update phone, city, and availability status and see emergency requests matching their blood group.",
        icon: "HeartPulse"
      },
      {
        title: "Blood Request Management",
        description: "Patients submit blood requests with blood group, city, hospital name, and quantity stored as Pending in MySQL.",
        icon: "ClipboardList"
      },
      {
        title: "Request Tracking",
        description: "Patients monitor their submitted blood request history along with current status and request date.",
        icon: "Activity"
      },
      {
        title: "Doctor Verification & Donor View",
        description: "Doctors approve, reject, or flag pending requests as high priority and view a read-only registered donor directory.",
        icon: "Stethoscope"
      },
      {
        title: "Database Management",
        description: "MySQL database (lifesaver_db) storing donors, patients, doctors, admins, and blood_requests via mysqli.",
        icon: "Database"
      },
      {
        title: "Organ Donation Awareness",
        description: "Landing and About pages presenting the platform's mission for both blood and organ donation.",
        icon: "Heart"
      }
    ],
    implementationDetails: [
      "Database Connection (config.php): Uses mysqli with utf8mb4 charset targeting the lifesaver_db MySQL database configured for local XAMPP development (localhost / root).",
      "Database Tables Used in Queries: donors, patients, doctors, admins, and blood_requests (fields include patient_id, blood_group, quantity, location, hospital_name, status, handled_by, and request_date).",
      "Authentication & Security: Stores credentials with password_hash(..., PASSWORD_DEFAULT), verifies via password_verify() with prepared statements in login.php, and enforces role-based PHP session checks on donor, patient, and doctor dashboards.",
      "Role-Themed Stylesheets: Uses modular CSS files (style.css, form.css, forms.css, donor.css, patient.css, doctor.css, admin.css, main-red-theme.css) plus Font Awesome 6.5.1 icons.",
      "JavaScript Usage: Handles inline registration/login alerts, redirects, and founder image fallback; HTML pages also reference js/script.js."
    ],
    note: "Implementation Scope Note: Verified directly against the GitHub repository. Core donor, patient, and doctor dashboards, role-based authentication, and registration PHP handlers are present in the repo. Several UI links (dashboard_admin.php, find-donor.html, camps.html, forgot_password.html, terms.html, and js/script.js) are not included in the repository; contact.php simulates a confirmation message without persisting data or sending email; and register-patient.html currently uses action=\"#\" while register_patient.php implements the backend insert handler.",
    technologies: [
      "PHP",
      "MySQL",
      "HTML5",
      "CSS3",
      "JavaScript",
      "XAMPP",
      "Font Awesome"
    ],
    liveUrl: "https://life-saver-alpha.vercel.app/",
    liveLabel: "Live Website",
    githubUrl: "https://github.com/Krish-p2506/Life_Saver",
    githubLabel: "GitHub Repository",
    visualTheme: "healthcare",
    featured: true
  },
  {
    id: "svm-knn-manual-ml",
    title: "SVM & KNN – Manual Machine Learning Implementation",
    subtitle: "From-Scratch Multi-Class Digit Classification with Kernel Trick & Optimal K Estimation",
    category: "Machine Learning",
    categoryLabel: "Data Science | Machine Learning | BrainyBeam Internship",
    context: "Developed as part of my BrainyBeam Internship.",
    shortDescription:
      "Implemented K-Nearest Neighbors (KNN) and Support Vector Machine (SVM) manually from scratch for digit classification. Explored distance calculations, majority voting, optimal K estimation via the Elbow Method, and kernel functions using Python and NumPy.",
    description:
      "Implemented K-Nearest Neighbors (KNN) and Support Vector Machine (SVM) manually for multi-class digit classification on Scikit-learn's load_digits dataset (1,797 handwritten digit samples with 64 normalized pixel features across classes 0–9).\n\nRather than relying on ready-made Scikit-learn estimators, the core algorithms were coded from scratch in Python and NumPy to understand the internal working of distance metrics, majority voting, optimal k estimation via the Elbow Method, kernel matrices, and One-vs-Rest multi-class decision boundaries.\n\nFrom the executed notebook outputs, Euclidean k-NN reached 99.07% test accuracy (optimal k=5), Linear Kernel Multi-Class SVM reached 96.67%, and RBF Kernel Multi-Class SVM reached 96.11%.",
    problemStatement:
      "Relying only on high-level library estimators treats machine learning algorithms as black boxes, making it harder to understand how distance calculations, neighbor selection, and kernel functions shape classification results.",
    solution:
      "Manually coded k-NN (Euclidean and Manhattan distances with majority voting and Elbow Method tuning) and One-vs-Rest Multi-Class SVM (Linear, Polynomial, and RBF kernels trained with a simplified SMO-like gradient update rule) in Python and NumPy for digit classification.",
    objectives: [
      "Implement K-Nearest Neighbors (k-NN) from scratch with custom Euclidean and Manhattan distance calculations and majority voting.",
      "Estimate the optimal number of neighbors (k) using the Elbow Method and Matplotlib visualization.",
      "Manually implement Linear, Polynomial, and RBF kernel functions inside a One-vs-Rest Multi-Class SVM.",
      "Understand the low-level mathematics and mechanics behind classification algorithms."
    ],
    features: [
      "Manual KNN Implementation: Custom KNN class with fit, distance computation, neighbor sorting, majority voting prediction, and accuracy scoring.",
      "Distance Calculations: From-scratch Euclidean and Manhattan distance functions implemented using NumPy.",
      "Optimal K Estimation: Elbow Method loop evaluating k=1 to 15 with a Matplotlib accuracy plot identifying best k=5 (99.07% accuracy).",
      "Manual Kernel Functions: Custom Linear, Polynomial (degree=3, coef0=1), and RBF (gamma=0.05) kernel functions.",
      "Manual Multi-Class SVM: Binary SVM computing the full kernel matrix with simplified SMO-like updates, wrapped in a One-vs-Rest MultiClassSVM classifier.",
      "Digit Classification: Tested on the load_digits dataset (1,797 samples, 64 normalized pixel features, 70/30 train-test split)."
    ],
    featureHighlights: [
      {
        title: "Manual KNN Classifier",
        description: "Custom KNN class using neighbor sorting, majority voting, and accuracy evaluation without estimator libraries.",
        icon: "Network"
      },
      {
        title: "Distance Metrics",
        description: "From-scratch Euclidean and Manhattan distance functions built with NumPy operations.",
        icon: "SlidersHorizontal"
      },
      {
        title: "Optimal K Estimation",
        description: "Elbow Method evaluating k=1 to 15 with Matplotlib plotting, selecting k=5 (99.07% test accuracy).",
        icon: "LineChart"
      },
      {
        title: "Kernel Functions",
        description: "Manually coded Linear, Polynomial (degree=3), and RBF (gamma=0.05) kernels for SVM.",
        icon: "Boxes"
      },
      {
        title: "Multi-Class SVM",
        description: "One-vs-Rest wrapper over binary SVM trained with simplified SMO-like gradient updates on kernel matrices.",
        icon: "BrainCircuit"
      },
      {
        title: "Digit Classification",
        description: "Evaluated on 1,797 handwritten digit samples (64 normalized features across digits 0–9).",
        icon: "Grid"
      }
    ],
    learnings: [
      "Internal working of k-NN and SVM classification algorithms instead of treating estimators as black boxes.",
      "How Euclidean and Manhattan distance calculations influence nearest-neighbor majority voting.",
      "How to evaluate and choose optimal hyperparameters (k) using the Elbow Method and accuracy plots.",
      "How Linear, Polynomial, and RBF kernel functions build kernel matrices for classification boundaries.",
      "Practical end-to-end implementation of One-vs-Rest multi-class classification in Python and NumPy."
    ],
    implementationDetails: [
      "Notebook Source: Manual_Implementation_KNN_SVM.ipynb (Python 3 kernel, 14 cells with genuine Matplotlib Elbow Method plot output).",
      "Dataset & Preprocessing: Scikit-learn load_digits() (1,797 samples × 64 features, labels 0–9), normalized via X / 16.0, split using train_test_split(test_size=0.3, random_state=42).",
      "Recorded k-NN Results (Euclidean): Evaluated k=1..15; peak test accuracy of 0.9907 (99.07%) achieved at k=5, 6, and 7 (selected best_k = 5).",
      "Recorded Multi-Class SVM Results (C=1.0, lr=0.001, epochs=300): Linear Kernel SVM achieved 0.9667 (96.67%) and RBF Kernel SVM achieved 0.9611 (96.11%).",
      "Library Scope: Scikit-learn is used only for load_digits and train_test_split; both classification algorithms and distance/kernel functions are written manually."
    ],
    note: "Repository Verification Note: Verified directly from Manual_Implementation_KNN_SVM.ipynb in GitHub. Pandas is not imported or used in the notebook, so it is omitted from the technology badges. manhattan_distance and polynomial_kernel are implemented in the notebook code, while the saved cell outputs record Euclidean k-NN, Linear SVM, and RBF SVM runs. The preview image is the genuine Elbow Method plot extracted from Cell 6 of the notebook.",
    technologies: [
      "Python",
      "NumPy",
      "Matplotlib",
      "Jupyter Notebook",
      "Scikit-learn",
      "KNN",
      "SVM"
    ],
    metrics: "99.07% KNN • 96.67% Linear SVM • 96.11% RBF SVM",
    image: "/projects/svm-knn-elbow-method.png",
    imageFit: "contain",
    githubUrl: "https://github.com/Krish-p2506/BrainyBeam-Project",
    githubLabel: "GitHub Repository",
    featured: true
  }
];
