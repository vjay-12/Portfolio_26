export interface Stat {
  label: string;
  value: string;
}

export interface Competency {
  category: string;
  skills: string[];
}

export interface Experience {
  role: string;
  company: string;
  location: string;
  period: string;
  achievements: string[];
  skills: string[];
}

export interface Project {
  title: string;
  description: string;
  image: string;
  tags: string[];
  liveUrl?: string;
  liveUrlLabel?: string;
  githubUrl?: string;
  featured?: boolean;
}

export interface Education {
  degree: string;
  field: string;
  institution: string;
  period: string;
  details: {
    gpa?: string;
    focus?: string;
  };
}

export interface Certification {
  name: string;
  issuer: string;
}

export interface PortfolioData {
  name: string;
  title: string;
  subtitle: string;
  email: string;
  location: string;
  socials: {
    linkedin: string;
    github: string;
    twitter: string;
    medium: string;
  };
  stats: Stat[];
  competencies: Competency[];
  experiences: Experience[];
  projects: Project[];
  education: Education[];
  certifications: Certification[];
}

export const portfolioData: PortfolioData = {
  name: "Vijay B",
  title: "AI & Machine Learning Specialist | Software Developer",
  subtitle: "Integrated M.Tech in Data Science graduate from VIT. Worked as a Software Developer at Ninestars R&D, designing agentic AI systems, RAG pipelines, and robust backend services, and at BOSCH in the Computer Vision team.",
  email: "vijaybaskaran1212@gmail.com",
  location: "Vellore, Tamilnadu",
  socials: {
    linkedin: "https://linkedin.com/in/vijay-b-a42779233",
    github: "https://github.com/vijayb-12",
    twitter: "https://leetcode.com/vijayb12/",
    medium: "https://www.hackerrank.com/vijay_b12"
  },
  stats: [
    { label: "Experience", value: "2+ Years" },
    { label: "Focus", value: "AI & DEV" },
    { label: "Based in", value: "India" },
    { label: "Availability", value: "Open to Work" }
  ],
  competencies: [
    {
      category: "AI & Machine Learning",
      skills: ["PyTorch", "TensorFlow", "Deep Learning", "Computer Vision", "Mediapipe", "OpenCV", "NLP", "LLMs", "RAG"]
    },
    {
      category: "Web & Backend Development",
      skills: ["Python", "Django", "Flask", "REST APIs", "Neo4j DB", "PostgreSQL", "MinIO", "JavaScript", "HTML/CSS"]
    },
    {
      category: "Tools & Technologies",
      skills: ["VS Code", "PyCharm", "Jupyter Notebook", "Google Colab", "Anaconda", "GitHub", "Tableau", "Power BI"]
    }
  ],
  experiences: [
    {
      role: "Engineer - R&D",
      company: "Ninestars Information Technologies",
      location: "Bangalore",
      period: "July 2025 - Present",
      achievements: [
        "Contributed to AOTM.ai backend development: built REST APIs, WebSockets, and database configurations for the IAP AI orchestration platform.",
        "Created robust APIs and automation scripts for DMV using Neo4j graph database.",
        "Developed scalable backend services using Django (Python) integrated with PostgreSQL and MinIO for relational and object storage.",
        "Conducted research on AI models and evaluated backend approaches for platform use cases.",
        "Designed and implemented Agentic AI solutions by integrating RAG architectures and multi-agent systems, building custom tools to enhance AI-driven capabilities."
      ],
      skills: ["Django", "Python", "RAG", "Agentic AI", "Neo4j", "PostgreSQL", "MinIO", "REST APIs"]
    },
    {
      role: "Computer Vision Intern",
      company: "Bosch Global Software Technologies - BOSCH",
      location: "Bangalore",
      period: "September 2024 - June 2025",
      achievements: [
        "Worked with the Computer Vision team to build and enhance Python-based CV tools and applications, including auto-labelers and GenAI-powered image generation.",
        "Contributed to the implementation of 5 key usecases on the CV platform, enhancing existing functionalities and exploring emerging technologies.",
        "Researched and integrated worker stress detection and automated product sorting/counting use cases to drive platform optimization."
      ],
      skills: ["Python", "Computer Vision", "Deep Learning", "GenAI", "Image Generation"]
    },
    {
      role: "Data Scientist Intern",
      company: "Cloudhalo Tech",
      location: "Remote",
      period: "August 2023 - October 2023",
      achievements: [
        "Applied machine learning techniques to analyze stock market data, implementing indicators like KMeans, Volume Weighted Average Price (VWAP), and Moving Average (MA) to enhance predictive accuracy of stock prices.",
        "Conducted in-depth analysis of historical data, processing over 10,000 data points to identify patterns and trends to support investment decisions.",
        "Crafted insightful data visualizations to simplify complex market dynamics for diverse stakeholders."
      ],
      skills: ["Python", "Machine Learning", "KMeans", "Data Visualization", "Pandas", "NumPy"]
    }
  ],
  projects: [
    {
      title: "AOTM Trust - A Compliance Platform",
      description: "A compliance management platform built using Python, Django, and REST APIs, enabling compliance creation, workflow automation, and scalable backend services. Implemented LMS and PMS modules with audit trails, role-based access control, and reporting systems to ensure regulatory compliance.",
      image: "/images/neuroflow.png",
      tags: ["Python", "Django", "REST APIs", "RBAC"],
      featured: true
    },
    {
      title: "AOTM ProofX - Automated Proofreading Platform",
      description: "AOTM ProofX is an automated document, artwork, and packaging proofreading platform. I built the complete backend — a modular Django architecture handling project and connector management (SFTP, AWS S3), job orchestration with version control and automated report generation, and a real-time WebSocket-based chatbot infrastructure for comparison recommendations. It also includes a granular role-based access control system spanning organizations, teams, and users, enabling secure client onboarding and permission management across tenants.",
      image: "/images/deepscribe.png",
      tags: ["Django", "Django REST Framework", "Django Channels", "Daphne", "Celery", "PostgreSQL", "Redis", "MinIO", "Docker"],
      featured: true
    },
    {
      title: "Facial Stress Detection Model",
      description: "Developed a facial stress detection model using two approaches: a facial landmark-based method with 468 landmarks using Mediapipe, and a CNN model trained on a reframed FER2013 dataset, achieving 97% accuracy for real-time stress detection using self-captured data.",
      image: "/images/visionguard.png",
      tags: ["Mediapipe", "CNN", "Deep Learning", "Python"],
      liveUrl: "https://github.com/vijayb-12",
      githubUrl: "https://github.com/vijayb-12"
    },
    {
      title: "Brain Tumor Detection from MRI Images",
      description: "Reviewed 20+ research papers to identify key methodologies for brain tumor detection and implemented deep learning models like U-Net and Cycle-GAN on MRI scans, achieving 98% accuracy.",
      image: "/images/deepscribe.png",
      tags: ["U-Net", "Cycle-GAN", "EfficientNet", "Deep Learning"],
      liveUrl: "https://github.com/vijayb-12",
      githubUrl: "https://github.com/vijayb-12"
    },
    {
      title: "Marker Based AR Using Speech Recognition",
      description: "Developed an immersive educational tool in Python combining marker-based Augmented Reality (ARUCO) with AssemblyAI speech recognition API, achieving 90% transcription accuracy for voice-activated 3D animal displays.",
      image: "/images/neuroflow.png",
      tags: ["ARUCO", "AssemblyAI", "OpenCV", "Python"],
      liveUrl: "https://github.com/vijayb-12",
      githubUrl: "https://github.com/vijayb-12"
    },
    {
      title: "Sentimental Analysis of Commodity News (Gold)",
      description: "Analyzed 10,000+ gold-related news articles using NLP to derive market sentiment insights and designed/deployed a Random Forest classifier that achieved 97% accuracy in predicting market trends and correlating them with gold price movements.",
      image: "/images/sentix.png",
      tags: ["NLP", "Random Forest", "Python", "Data Analysis"],
      liveUrl: "https://github.com/vijayb-12",
      githubUrl: "https://github.com/vijayb-12"
    },
    {
      title: "Smart Watch Price Prediction",
      description: "Collaborated with Google Developers team under SmartInternz to build a smartwatch price prediction model by processing historical data and implementing Random Forest Regression, deployed via a Flask web application.",
      image: "/images/visionguard.png",
      tags: ["Machine Learning", "Random Forest", "Flask", "Pandas"],
      liveUrl: "https://github.com/vijayb-12",
      githubUrl: "https://github.com/vijayb-12"
    },
    {
      title: "Recommender Systems for Personalized Business Marketing (Research)",
      description: "Co-authored a research chapter titled 'Recommender Systems for Personalized Business Marketing: Employing Artificial Intelligence and Business Intelligence in Machine Learning Techniques' (published Dec 2023), exploring ML-driven personalization algorithms.",
      image: "/images/sentix.png",
      tags: ["Recommender Systems", "Machine Learning", "Artificial Intelligence", "Research"],
      liveUrl: "https://www.researchgate.net/publication/376274478_Recommender_Systems_for_Personalized_Business_Marketing_Employing_Artificial_Intelligence_and_Business_Intelligence_in_Machine_Learning_Techniques",
      liveUrlLabel: "Research Paper"
    }
  ],
  education: [
    {
      degree: "Integrated M.Tech",
      field: "Computer Science with Specialization in Data Science",
      institution: "Vellore Institute of Technology",
      period: "2020 - 2025",
      details: {
        focus: "Data Science, Machine Learning, Computer Vision, Natural Language Processing"
      }
    }
  ],
  certifications: [
    { name: "Microsoft Certified Azure AI Fundamentals (AI-900)", issuer: "Microsoft" },
    { name: "Applied Data Science Powered by Google Developers", issuer: "SmartInternz Externship" },
    { name: "Python for Data Science, AI & Development", issuer: "Coursera" },
    { name: "Machine Learning A-Z: AI, Python", issuer: "Udemy" }
  ]
};
