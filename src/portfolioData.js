export const portfolioData = {
  // Header Navigation Items
  about: {
    title: "About Me",
    leftContent: "Hi, I'm a passionate Full Stack Developer. I love building complex, scalable web applications and visualizing data in unique ways.",
    rightContent: "Currently looking for new opportunities. Based in [Your Location]. When I'm not coding, I'm usually [Hobby 1] or [Hobby 2]."
  },
  projects: {
    title: "Key Projects",
    leftContent: "1. E-Commerce Platform: Built with React, Node.js, and MongoDB. Features real-time inventory and stripe integration.",
    rightContent: "2. Portfolio Visualizer: This very website! A React application focusing on interactive UI states and CSS 3D transforms."
  },
  
  // Orbit Navigation Items
  thesis: {
    title: "Master's Thesis",
    leftContent: "Title: 'Optimizing Microservice Communication in Cloud Environments'.",
    rightContent: "Research focused on reducing latency using gRPC vs REST in Kubernetes clusters. Achieved a 40% improvement in throughput.",
    highlights: [
      "Comparative analysis of gRPC vs REST protocols",
      "Kubernetes cluster optimization strategies", 
      "40% throughput improvement achieved",
      "Published in [Conference/Journal Name]"
    ]
  },
  education: {
    title: "Education",
    leftContent: "M.Sc. Computer Science - University of Tech (2023)",
    rightContent: "B.Sc. Software Engineering - State College (2021)",
    degrees: [
      {
        degree: "M.Sc. Computer Science",
        school: "University of Tech",
        year: "2023",
        focus: "Distributed Systems & Cloud Computing",
        icon: "🎓"
      },
      {
        degree: "B.Sc. Software Engineering", 
        school: "State College",
        year: "2021",
        focus: "Full Stack Development",
        icon: "📚"
      }
    ]
  },
  experience: {
    title: "Work Experience",
    leftContent: "3+ years of professional experience in software development across startups and enterprise environments.",
    rightContent: "Specialized in building scalable backend systems and cloud-native applications.",
    timeline: [
      {
        title: "Senior Software Engineer",
        company: "Tech Company Inc.",
        date: "2023 - Present",
        description: "Leading backend development for microservices architecture. Implementing CI/CD pipelines and cloud infrastructure.",
        technologies: ["Node.js", "AWS", "Kubernetes", "GraphQL"],
        icon: "🚀"
      },
      {
        title: "Full Stack Developer",
        company: "Startup XYZ",
        date: "2021 - 2023",
        description: "Built and maintained core product features. Integrated third-party APIs and payment systems.",
        technologies: ["React", "Python", "PostgreSQL", "Docker"],
        icon: "💻"
      },
      {
        title: "Software Engineering Intern",
        company: "Big Corp",
        date: "Summer 2020",
        description: "Developed internal tools and automated testing frameworks. Collaborated with senior engineers on production code.",
        technologies: ["Java", "Spring Boot", "MySQL"],
        icon: "🌱"
      }
    ]
  },
  cloud: {
    title: "Cloud & Infrastructure",
    leftContent: "AWS Certified Solutions Architect Associate. Proficient in EC2, S3, Lambda, and DynamoDB.",
    rightContent: "Experience with Docker containerization and Kubernetes orchestration for scalable deployments.",
    certifications: [
      { name: "Solutions Architect", provider: "AWS", icon: "☁️" },
      { name: "Developer Associate", provider: "AWS", icon: "⚡" },
      { name: "Kubernetes Admin", provider: "CNCF", icon: "⎈" }
    ],
    services: [
      { name: "EC2", category: "aws", icon: "🖥️" },
      { name: "Lambda", category: "aws", icon: "⚡" },
      { name: "S3", category: "aws", icon: "🪣" },
      { name: "DynamoDB", category: "aws", icon: "📊" },
      { name: "RDS", category: "aws", icon: "🗄️" },
      { name: "Docker", category: "devops", icon: "🐳" },
      { name: "Kubernetes", category: "devops", icon: "⎈" },
      { name: "Terraform", category: "devops", icon: "🏗️" },
      { name: "GitHub Actions", category: "devops", icon: "🔄" }
    ]
  },
  api: {
    title: "API & Integration",
    leftContent: "Deep understanding of API Gateway patterns. Experience configuring Kong and AWS API Gateway.",
    rightContent: "Skilled in designing RESTful APIs and GraphQL schemas, ensuring security through rate limiting and JWT authentication.",
    certifications: [
      { name: "API Design", provider: "Postman", icon: "📮" }
    ],
    services: [
      { name: "REST APIs", category: "api", icon: "🔗" },
      { name: "GraphQL", category: "api", icon: "◈" },
      { name: "Kong Gateway", category: "api", icon: "🦍" },
      { name: "AWS API Gateway", category: "aws", icon: "🚪" },
      { name: "OAuth 2.0", category: "api", icon: "🔐" },
      { name: "JWT", category: "api", icon: "🎫" },
      { name: "gRPC", category: "api", icon: "⚡" },
      { name: "WebSockets", category: "api", icon: "🔌" }
    ]
  },

  // Stack Layer Items (These correspond to the layers in the middle component)
  frontend: {
    title: "Frontend Layer",
    leftContent: "My go-to library is React. I focus on creating performant, reusable components with modern hooks.",
    rightContent: "Tech: React, Redux Toolkit, Tailwind CSS, TypeScript, Next.js for SSR."
  },
  backend: {
    title: "Backend Layer",
    leftContent: "I build robust server-side logic primarily using Node.js and Express, sometimes Python/Django.",
    rightContent: "Focus on clean architecture, microservices patterns, and efficient database queries."
  },
  database: {
    title: "Data Persistence Layer",
    leftContent: "Experienced with both SQL and NoSQL paradigms depending on project needs.",
    rightContent: "Tech: PostgreSQL for relational data, MongoDB for document storage, Redis for caching."
  },
  devops: {
    title: "DevOps & Infrastructure Layer",
    leftContent: "Bridging the gap between code and deployment. CI/CD pipelines using GitHub Actions.",
    rightContent: "Tech: Docker, Kubernetes, AWS, Terraform for IaC."
  }
};