export const projects = [
  {
    _id: "p1",
    title: "AI Voice Calling CRM SaaS",
    slug: "ai-voice-calling-crm",
    tagline: "Voice-AI CRM for recruitment and credit-card sales calls",
    description:
      "Full-stack AI voice calling CRM SaaS supporting automated recruitment screening and credit card sales calls with multi-language support (Tamil, English, Tanglish).",
    overview:
      "Built for Forge India Connect Pvt. Ltd., the platform empowers recruitment and sales teams to configure voice-AI campaigns, manage leads, monitor live ongoing calls, and analyze call performance with dedicated role-based views.",
    problem:
      "High volume outbound recruitment screening and credit-card sales qualification require substantial agent bandwidth, and standard voice tools lack natural multilingual support for Tamil, English, and Tanglish.",
    solution:
      "Engineered a scalable Node.js + Express and FastAPI backend (MongoDB, Redis, Celery) integrated with OpenAI Realtime, Whisper, and TTS. Incorporated Retell AI, Bland AI, and Vapi architecture concepts alongside telephony backbones (Twilio, Exotel, Knowlarity) and n8n lead automation.",
    architecture:
      "React + Vite + TypeScript + Tailwind CSS dashboard deployed on Vercel, interfacing with Express/FastAPI microservices on Render & AWS EC2. MongoDB Atlas & Redis handle real-time state, while Celery processes background tasks and AWS S3/Cloudinary store audio recordings.",
    keyFeatures: [
      "Role-based access control (Admin, Recruiter, Sales Agent, Supervisor)",
      "Tamil, English, and Tanglish voice conversation support",
      "Campaign management, lead tracking, live call monitoring & transcript reporting",
      "Telephony integrations: Twilio, Exotel, Knowlarity",
      "Automated lead routing and workflow triggers using n8n",
      "Microservice deployment across Vercel, Render, and AWS EC2",
    ],
    contribution:
      "Architected and developed the full stack: React dashboard interfaces, Node.js/Express & FastAPI backend endpoints, OpenAI speech integration pipeline, and cloud infrastructure.",
    technologies: [
      "React",
      "Vite",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "FastAPI",
      "MongoDB",
      "Redis",
      "Celery",
      "OpenAI Realtime",
      "Whisper",
      "TTS",
      "Twilio",
      "Exotel",
      "Knowlarity",
      "n8n",
      "AWS EC2",
      "AWS S3",
      "Cloudinary",
    ],
    category: "ai-ml",
    deployment: "Vercel (Frontend) + Render / AWS EC2 (Backend)",
    githubUrl: "https://github.com/danish210303",
    liveUrl: "",
    featured: true,
    order: 1,
  },
  {
    _id: "p2",
    title: "AI Image Generation — Stable Diffusion LoRA",
    slug: "ai-image-generation-lora",
    tagline: "Custom LoRA model training & authenticated FastAPI generation service",
    description:
      "Custom Stable Diffusion LoRA model training pipeline on Google Colab, served through an authenticated FastAPI generation API.",
    overview:
      "Trained custom Stable Diffusion LoRA models on Google Colab (Tesla T4 GPU) using the Kohya-ss training framework. Built an async FastAPI image generation microservice with API-key authentication, tunneled via ngrok for external access and tested using Postman.",
    problem:
      "Off-the-shelf diffusion models fail to reproduce specific artistic styles reliably, and local Colab training environments lack persistent authenticated API interfaces for third-party integration.",
    solution:
      "Fine-tuned Stable Diffusion LoRA parameters (rank, learning rate, epoch steps) via Kohya-ss to eliminate overfitting. Developed a FastAPI backend microservice with API key authentication middleware and ngrok tunneling for Postman endpoint verification.",
    architecture:
      "Google Colab (Tesla T4 GPU) + Kohya-ss pipeline -> FastAPI inference microservice -> API-key authentication middleware -> ngrok tunnel gateway -> Postman integration suite.",
    keyFeatures: [
      "Custom Stable Diffusion LoRA model fine-tuning on Tesla T4 GPU",
      "Kohya-ss training pipeline setup and hyperparameter optimization",
      "FastAPI image generation service with API-key authentication",
      "ngrok tunneling for external HTTP/HTTPS endpoint exposure",
      "Comprehensive end-to-end API testing and validation with Postman",
    ],
    contribution:
      "Trained the custom LoRA weights, eliminated overfitting artifacts, developed the FastAPI service, implemented API key security, and created Postman test suites.",
    technologies: [
      "Stable Diffusion",
      "LoRA",
      "Python",
      "Google Colab",
      "Kohya-ss",
      "FastAPI",
      "ngrok",
      "Postman",
    ],
    category: "ai-ml",
    deployment: "Google Colab (Training) + FastAPI via ngrok (Serving)",
    githubUrl: "https://github.com/danish210303",
    liveUrl: "",
    featured: true,
    order: 2,
  },
  {
    _id: "p3",
    title: "Agri E-Commerce Website",
    slug: "agri-e-commerce",
    tagline: "Full-stack MERN e-commerce platform for agricultural products",
    description:
      "A full-stack agricultural e-commerce platform built with React.js, Node.js, Express.js, and MongoDB Atlas.",
    overview:
      "An online marketplace enabling agricultural suppliers and farmers to list, search, and buy seeds, fertilizers, and farming equipment with dynamic cart management and order tracking.",
    problem:
      "Local agricultural producers lack an accessible, fast digital storefront tailored for purchasing agricultural supplies directly with real-time stock updates.",
    solution:
      "Created a responsive React frontend paired with a Node.js + Express backend REST API using MongoDB Atlas for cloud data persistence and Vercel/Render for automatic deployments.",
    architecture:
      "React.js Single Page Application (Vercel) communicating with Node.js/Express REST API (Render) and MongoDB Atlas cloud database cluster.",
    keyFeatures: [
      "Product catalog with category navigation and search filtering",
      "Interactive shopping cart and checkout order management",
      "RESTful Node.js + Express backend with Mongoose data modeling",
      "Cloud deployments on Vercel (frontend) and Render (backend)",
    ],
    contribution:
      "Built full application end-to-end: UI components, Express API routes, MongoDB schemas, and cloud deployment pipelines.",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB Atlas", "Tailwind CSS", "Vercel", "Render"],
    category: "full-stack",
    deployment: "Vercel (Frontend) + Render (Backend)",
    githubUrl: "https://github.com/danish210303",
    liveUrl: "",
    featured: true,
    order: 3,
  },
  {
    _id: "p4",
    title: "Employee Onboarding Portal",
    slug: "employee-onboarding-portal",
    tagline: "MERN workflow portal streamlining new-hire onboarding",
    description:
      "Full-stack MERN portal to digitize employee onboarding, document uploads, task tracking, and administrative oversight.",
    overview:
      "Streamlines company hiring workflows by providing automated task checklists, document submission portals, and real-time completion status for HR managers and new employees.",
    problem:
      "Manual employee onboarding involves fragmented communication, paper document verification, and lack of visibility into candidate onboarding status.",
    solution:
      "Built a structured MERN stack web app featuring personalized candidate checklists, secure document uploading, and an administrative dashboard for HR teams.",
    architecture:
      "React.js client application deployed to Vercel connected via HTTPS REST endpoints to Express.js / Node.js API hosted on Render with MongoDB Atlas storage.",
    keyFeatures: [
      "Candidate onboarding task tracking with visual progress indicators",
      "Document collection, upload status management, and verification",
      "HR manager dashboard for monitoring onboarding completion rates",
      "Full-stack MERN deployment on Vercel and Render",
    ],
    contribution:
      "Designed data schemas, built onboarding progress UI components, implemented Express REST APIs, and managed deployment.",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB Atlas", "REST APIs", "Vercel", "Render"],
    category: "full-stack",
    deployment: "Vercel (Frontend) + Render (Backend)",
    githubUrl: "https://github.com/danish210303",
    liveUrl: "",
    featured: false,
    order: 4,
  },
  {
    _id: "p5",
    title: "SBI Credit Card Sales Platform",
    slug: "sbi-credit-card-sales-platform",
    tagline: "Full-stack MERN customer portal and credit card sales system",
    description:
      "Full-stack MERN portal for credit card customer acquisition, online application tracking, and sales lead processing.",
    overview:
      "A customer-facing application portal and sales backend built with React.js, Node.js, Express.js, and MongoDB Atlas for capturing credit card leads and managing status updates.",
    problem:
      "Financial sales teams require reliable lead validation, quick customer form completion, and transparent status lookup to maximize credit card conversion rates.",
    solution:
      "Engineered an optimized MERN application featuring guided application forms, customer status tracking dashboards, and robust API lead validation logic.",
    architecture:
      "React.js client (Vercel) + Node.js/Express backend service (Render) + MongoDB Atlas cloud database cluster.",
    keyFeatures: [
      "Multi-step credit card application workflow with input validation",
      "Customer account lookup and real-time application status portal",
      "Express REST API backend for lead handling and agent updates",
      "Cloud infrastructure deployment on Vercel and Render",
    ],
    contribution:
      "Developed application UI workflows, Express controller logic, MongoDB models, and production deployment configurations.",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB Atlas", "Tailwind CSS", "Vercel", "Render"],
    category: "full-stack",
    deployment: "Vercel (Frontend) + Render (Backend)",
    githubUrl: "https://github.com/danish210303",
    liveUrl: "",
    featured: false,
    order: 5,
  },
  {
    _id: "p6",
    title: "Ridesharer Web Application",
    slug: "ridesharer",
    tagline: "Django & MySQL full-stack ride-sharing platform",
    description:
      "A full-stack ride-sharing web application built with Python, Django framework, and MySQL database.",
    overview:
      "Connects commuters and drivers by enabling ride offerings, route bookings, passenger seat requests, and user account management within a structured Django application.",
    problem:
      "Coordinating peer-to-peer ride sharing requires robust relational database constraints, clean user authentication, and flexible search queries.",
    solution:
      "Implemented a Django web app utilizing Django ORM and MySQL to manage user profiles, ride listings, vehicle details, and booking confirmations.",
    architecture:
      "Django MVC architecture with Jinja HTML templates, Django ORM database abstraction layer, and MySQL relational database backend.",
    keyFeatures: [
      "Ride listing creation, route scheduling, and seat availability tracking",
      "Passenger ride request workflow and driver approval system",
      "Relational MySQL database schema designed for speed and consistency",
      "Django user authentication and session security",
    ],
    contribution:
      "Built relational schemas in MySQL, implemented Django models/views/templates, and authored query filtering logic.",
    technologies: ["Python", "Django", "MySQL", "HTML5", "CSS3", "JavaScript"],
    category: "full-stack",
    deployment: "Self-Hosted Server",
    githubUrl: "https://github.com/danish210303",
    liveUrl: "",
    featured: false,
    order: 6,
  },
  {
    _id: "p7",
    title: "ML Projects — Predictive & NLP Models",
    slug: "ml-projects-nlp",
    tagline: "Machine Learning & Natural Language Processing suite with Python & Scikit-learn",
    description:
      "Machine Learning and NLP model suite featuring text classification, intent parsing, and predictive analytics algorithms.",
    overview:
      "A series of practical machine learning projects focusing on NLP text pre-processing, TF-IDF vectorization, Naive Bayes sentiment analysis, and Random Forest classification.",
    problem:
      "Unstructured textual datasets require automated feature extraction and classification algorithms to drive data-driven decision making.",
    solution:
      "Developed Python ML pipelines using Scikit-learn, Pandas, and NumPy to execute data cleaning, tokenization, model training, cross-validation, and performance evaluation.",
    architecture:
      "Python 3 machine learning pipeline executed via Jupyter notebooks and modular Python scripts, leveraging Scikit-learn and NLP libraries.",
    keyFeatures: [
      "Natural Language Processing text tokenization, cleaning & TF-IDF vectorization",
      "Classification algorithms: Naive Bayes, Random Forest, Logistic Regression",
      "Performance evaluation using accuracy metrics, precision-recall, and confusion matrices",
      "Predictive pipelines for structured and unstructured datasets",
    ],
    contribution:
      "Designed preprocessing code, trained ML models, performed hyperparameter tuning, and documented evaluation metrics.",
    technologies: ["Python", "Scikit-learn", "NLP", "Pandas", "NumPy", "Jupyter"],
    category: "ai-ml",
    deployment: "Python / Jupyter Runtime",
    githubUrl: "https://github.com/danish210303",
    liveUrl: "",
    featured: false,
    order: 7,
  },
];

export default projects;
