const projects = [
  {
    title: "AI Voice Calling CRM SaaS",
    slug: "ai-voice-calling-crm",
    tagline: "Voice-AI CRM for recruitment and credit-card sales calls",
    description:
      "A multi-tenant CRM SaaS for Forge India Connect that runs AI-driven voice calls for recruitment and credit-card sales/enquiry flows in Tamil, English, and Tanglish.",
    overview:
      "Built as the core product for Forge India Connect Pvt. Ltd., the platform lets recruiters and sales teams run AI voice campaigns, track leads, and monitor live calls from a single dashboard, with role-based access for Admins, Recruiters, Sales Agents, and Supervisors.",
    problem:
      "Manual outbound calling for recruitment screening and credit-card sales enquiries doesn't scale, and existing voice-AI tools don't support natural Tamil/English/Tanglish conversation or plug cleanly into an India-first telephony stack.",
    solution:
      "Designed a FastAPI + MongoDB backend around campaigns, leads, and call logs, with an OpenAI Realtime/Responses + Whisper + TTS pipeline for the voice layer, and n8n workflows to automate lead routing and follow-ups.",
    architecture:
      "React/Vite/TypeScript/Tailwind frontend on Vercel, talking to a FastAPI backend (Motor/MongoDB Atlas, Redis, Celery) on Render/EC2. Twilio, Exotel, and Knowlarity handle telephony; n8n orchestrates automation between the CRM, telephony, and messaging layers.",
    keyFeatures: [
      "Role-based dashboards for Admin, Recruiter, Sales Agent, and Supervisor",
      "Live call monitoring and campaign/lead management",
      "Tamil, English, and Tanglish voice conversation support",
      "n8n-driven automation for lead routing and follow-ups",
    ],
    contribution:
      "Building the full stack end-to-end: FastAPI backend (auth, models, routes, websockets, services) and the React frontend (dashboard, campaigns, leads, call logs, live calls, reports).",
    technologies: [
      "React", "Vite", "TypeScript", "Tailwind CSS", "FastAPI", "MongoDB", "Redis",
      "Celery", "OpenAI APIs", "Twilio", "n8n", "AWS EC2", "AWS S3",
    ],
    category: "ai-ml",
    deployment: "Vercel (frontend) + Render / AWS EC2 (backend)",
    featured: true,
    order: 1,
  },
  {
    title: "AI Image Generation — Stable Diffusion LoRA",
    slug: "ai-image-generation-lora",
    tagline: "Custom LoRA model training and a FastAPI generation service",
    description:
      "A Stable Diffusion image-generation system built around a custom-trained LoRA model, served through a secured FastAPI endpoint.",
    overview:
      "Trained a custom LoRA model on a Tesla T4 GPU via Google Colab using kohya-ss, then wrapped it in a FastAPI service for on-demand image generation, tunneled through ngrok for external testing.",
    problem:
      "Off-the-shelf diffusion models don't capture a specific visual style consistently, and there was no lightweight way to expose a trained model as an authenticated API for testing outside Colab.",
    solution:
      "Trained and tuned a LoRA (rank, steps, learning rate) to reduce overfitting, then built a FastAPI generation service with API-key authentication and ngrok tunneling so the model could be called and tested from Postman.",
    architecture:
      "Google Colab (Tesla T4 GPU) for training with kohya-ss → FastAPI inference service → ngrok tunnel for external access, with API-key middleware guarding the generation endpoint.",
    keyFeatures: [
      "Custom LoRA model training on a Tesla T4 GPU",
      "FastAPI generation service with API-key authentication",
      "ngrok tunneling for external access during development",
      "Endpoint testing and validation via Postman",
    ],
    contribution:
      "Trained the LoRA model, diagnosed and reduced overfitting, and built the FastAPI serving layer from scratch.",
    technologies: ["Python", "FastAPI", "Stable Diffusion", "LoRA", "Kohya-ss", "Google Colab", "ngrok"],
    category: "ai-ml",
    deployment: "Google Colab (training) + FastAPI via ngrok (serving)",
    featured: true,
    order: 2,
  },
  {
    title: "Agri E-Commerce Website",
    slug: "agri-e-commerce",
    tagline: "MERN storefront for agricultural products",
    description: "A full-stack e-commerce platform for agricultural products, built on the MERN stack.",
    overview:
      "A storefront and order-management system built with React on the frontend and a Node/Express/MongoDB Atlas backend.",
    keyFeatures: ["Product catalog and cart", "Order management", "REST API backend"],
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB Atlas"],
    category: "full-stack",
    deployment: "Vercel (frontend) + Render (backend)",
    featured: false,
    order: 3,
  },
  {
    title: "Employee Onboarding Portal",
    slug: "employee-onboarding-portal",
    tagline: "MERN portal for streamlining new-hire onboarding",
    description: "A portal for managing employee onboarding workflows end-to-end.",
    overview:
      "A React frontend paired with a Node/Express/MongoDB Atlas backend to track onboarding tasks and documentation for new hires.",
    keyFeatures: ["Onboarding task tracking", "Document management", "REST API backend"],
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB Atlas"],
    category: "full-stack",
    deployment: "Vercel (frontend) + Render (backend)",
    featured: false,
    order: 4,
  },
  {
    title: "SBI Credit Card Customer Portal",
    slug: "sbi-credit-card-portal",
    tagline: "MERN self-service portal for credit-card customers",
    description: "A customer-facing portal for credit-card account management, built on the MERN stack.",
    overview:
      "A React frontend backed by a Node/Express/MongoDB Atlas API for customer self-service on credit-card accounts.",
    keyFeatures: ["Customer account dashboard", "REST API backend", "MongoDB Atlas data layer"],
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB Atlas"],
    category: "full-stack",
    deployment: "Vercel (frontend) + Render (backend)",
    featured: false,
    order: 5,
  },
  {
    title: "Ridesharer Web Application",
    slug: "ridesharer",
    tagline: "Django ride-sharing web app",
    description: "A ride-sharing web application built with Python, Django, and MySQL.",
    overview: "A Django-based web app for coordinating shared rides, backed by a MySQL database.",
    keyFeatures: ["Ride listing and matching", "Django backend", "MySQL data layer"],
    technologies: ["Python", "Django", "MySQL"],
    category: "full-stack",
    deployment: "",
    featured: false,
    order: 6,
  },
];

export default projects;
