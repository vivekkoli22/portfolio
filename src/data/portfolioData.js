// ============================================================
// portfolioData.js — Centralized configuration for Vivek Sonawane's Portfolio
// All external links, personal info, and content in one place.
// Update this file to change any content across the entire site.
// ============================================================

export const personalInfo = {
  name: "Vivek Sonawane",
  firstName: "Vivek",
  brandName: "Vivek Sonawane",
  title: "Cloud Engineer",
  location: "Pune, Maharashtra",
  phone: "+91-7249628347",
  emails: {
    primary: "viveksonawane564@gmail.com",
    secondary: "viveksonawane564@gmail.com",
  },
  summary:
    "Highly skilled and detail-oriented Cloud Engineer with hands-on experience deploying, managing, and automating AWS infrastructure. I design scalable, fault-tolerant architectures and apply robust security best practices using EC2, S3, RDS, VPC, Auto Scaling, and Load Balancers — backed by CI/CD automation and a strong Well-Architected mindset.",
  resumeUrl: "/Vivek_Sonawane_Resume.pdf",
};

export const socialLinks = {
  github: "https://github.com/vivekkoli22",
  linkedin: "https://www.linkedin.com/in/viveksonawane22/",
  instagram: "https://www.instagram.com/vivek_koli22/",
};

export const heroContent = {
  greeting: "Hi, I'm Vivek Sonawane",
  titleHighlight: "Cloud Engineer",
  subtitle:
    "I design, deploy, and automate scalable AWS infrastructure — from three-tier architectures to CI/CD pipelines.",
  ctaPrimary: { text: "View My Work", href: "#projects" },
  ctaSecondary: {
    text: "Contact Me",
    href: "mailto:viveksonawane564@gmail.com?subject=Hiring Inquiry – Portfolio&body=Hello Vivek,%0D%0A%0D%0AI came across your portfolio and would like to discuss an opportunity with you.%0D%0A%0D%0ALooking forward to hearing from you.%0D%0ABest Regards,",
  },
  ctaResume: { text: "Download Resume", href: "/Vivek_Sonawane_Resume.pdf" },
};

export const aboutContent = {
  heading: "Hello!",
  bio: `Hi, my name is <span class="text-black text-xl font-black mx-1 tracking-wide uppercase">Vivek Sonawane</span>, a Cloud Engineer based in Pune, India, focused on building secure, scalable, and highly available infrastructure on AWS.`,
  techStack: ["AWS", "Docker", "Terraform"],
};

export const skillsContent = {
  badge: "My Process",
  heading: "Here's how I turn infrastructure ideas into reliable systems",
  description:
    "I follow a structured, security-first approach to designing and automating cloud infrastructure end to end.",
  cards: [
    {
      number: "01",
      title: "Assess",
      text: "I start by understanding workload requirements, scalability needs, and security constraints to lay a solid architectural foundation.",
    },
    {
      number: "02",
      title: "Architect",
      text: "Designing VPCs, subnets, security groups, and multi-tier architectures that balance performance, cost, and resilience.",
    },
    {
      number: "03",
      title: "Automate",
      text: "Provisioning and configuring infrastructure with Terraform, CI/CD pipelines, and User Data scripts for repeatable deployments.",
    },
    {
      number: "04",
      title: "Deploy",
      text: "Rigorous testing, health checks, monitoring with CloudWatch, and seamless rollout to production with zero downtime.",
    },
  ],
  endText: "Ready to ship!",
};

// Technical Skills Data
export const technicalSkills = {
  categories: [
    {
      title: "Cloud — AWS",
      skills: [
        { name: "EC2", level: 90 },
        { name: "S3", level: 90 },
        { name: "RDS", level: 88 },
        { name: "VPC", level: 88 },
        { name: "IAM", level: 85 },
        { name: "Auto Scaling (ASG)", level: 88 },
        { name: "Load Balancer (ALB)", level: 88 },
        { name: "Route 53", level: 80 },
        { name: "Lambda", level: 78 },
        { name: "SNS / SQS", level: 75 },
        { name: "CloudWatch", level: 85 },
      ],
    },
    {
      title: "DevOps Tools",
      skills: [
        { name: "CI/CD", level: 88 },
        { name: "Docker", level: 85 },
        { name: "Terraform", level: 82 },
        { name: "Jenkins", level: 82 },
        { name: "Shell Scripting", level: 85 },
      ],
    },
    {
      title: "Databases",
      skills: [
        { name: "MySQL", level: 85 },
        { name: "RDS", level: 85 },
        { name: "DynamoDB", level: 78 },
      ],
    },
    {
      title: "Operating Systems & Languages",
      skills: [
        { name: "Linux", level: 88 },
        { name: "Python", level: 78 },
      ],
    },
    {
      title: "Tools & Version Control",
      skills: [
        { name: "Git", level: 88 },
        { name: "VS Code", level: 90 },
      ],
    },
  ],
};

// Additional Activities (from resume) — repurposed section
export const contentCreation = {
  badge: "Beyond the Cloud",
  heading: "Writing & Knowledge Sharing",
  description: "Alongside cloud engineering, I write about infrastructure, automation, and what I learn along the way.",
  categories: [
    {
      title: "Technical Blogging",
      description: "Writing about AWS architecture patterns, automation workflows, and lessons learned from hands-on cloud projects.",
      stats: "Ongoing",
      icon: "✍️",
    },
    {
      title: "Technical Writing",
      description: "Documenting deployment processes, runbooks, and infrastructure decisions clearly for other engineers.",
      stats: "Documentation",
      icon: "📄",
    },
  ],
};

// Leadership / Engagement — none listed on resume, kept empty
export const leadershipList = [];

// Work Experience / Internships
export const internshipsList = [
  {
    organization: "Cravita Technologies India Pvt. Ltd.",
    role: "AWS Cloud Engineer Intern",
    duration: "March 2025",
    skills: ["AWS Infrastructure", "Well-Architected Framework", "Automation", "Monitoring & Cost Optimization"],
    tech: ["EC2", "S3", "RDS", "Lambda", "IAM", "VPC", "CloudWatch", "AWS CLI"],
  },
];

// Soft Skills — inferred from resume activities and project scope
export const softSkillsList = [
  { name: "Problem Solving", icon: "🧩", desc: "Breaking down complex infrastructure requirements into secure, modular architectures." },
  { name: "Automation Mindset", icon: "⚙️", desc: "Automating repetitive provisioning and deployment tasks to eliminate manual error." },
  { name: "Attention to Detail", icon: "🔍", desc: "Careful configuration of security groups, IAM roles, and network ACLs to close gaps." },
  { name: "Technical Writing", icon: "✍️", desc: "Documenting architecture decisions and runbooks clearly for other engineers." },
  { name: "Continuous Learning", icon: "📚", desc: "Staying current with AWS services, DevOps tooling, and cloud best practices." },
  { name: "Cost Awareness", icon: "💰", desc: "Optimizing infrastructure for performance without losing sight of cloud spend." },
];

export const projects = [
  {
    id: "three-tier-java-app",
    number: "01",
    badge: "🚀 Flagship Project",
    title: "Java Application Deployment (Three-Tier Architecture)",
    description:
      "Deployed a Java web application using a three-tier architecture — a proxy/web layer, an application layer, and a database layer. Configured EC2 instances running Nginx (web) and Tomcat (application server), set up RDS for the backend MySQL database with automated backups, and designed a VPC with public/private subnets, security groups, and network ACLs for secure network segmentation.",
    techTags: ["AWS", "EC2", "Nginx", "Tomcat", "RDS", "MySQL", "VPC", "Security Groups"],
    links: {
      github: "https://github.com/vivekkoli22",
      demo: null,
    },
    isFlagship: true,
  },
  {
    id: "asg-alb-deployment",
    number: "02",
    badge: null,
    title: "Auto-Scaling Group & Load Balancer Deployment",
    description:
      "Designed and deployed a fault-tolerant web application architecture using Auto Scaling Groups (ASG) and an Application Load Balancer (ALB) on AWS. Configured launch templates for automatic EC2 provisioning, integrated health checks for automatic instance recovery, and automated deployment workflows using User Data scripts to ensure zero downtime.",
    techTags: ["AWS", "Auto Scaling", "Application Load Balancer", "EC2", "User Data Scripts"],
    links: {
      github: "https://github.com/vivekkoli22",
      demo: null,
    },
    isFlagship: false,
  },
  {
    id: "cicd-mean-pipeline",
    number: "03",
    badge: null,
    title: "Automated CI/CD Pipeline for MEAN Stack Application",
    description:
      "Built a complete CI/CD pipeline using Jenkins to automate the build, test, and deployment process for a MEAN stack application. Containerized the app with Docker for consistency across environments, integrated GitHub webhooks to trigger builds automatically on commit, and deployed the containerized app to AWS EC2 with zero manual intervention.",
    techTags: ["Jenkins", "Docker", "CI/CD", "GitHub Webhooks", "AWS EC2"],
    links: {
      github: "https://github.com/vivekkoli22",
      demo: null,
    },
    isFlagship: false,
  },
  {
    id: "s3-static-hosting",
    number: "04",
    badge: null,
    title: "Static Website Deployment on Amazon S3",
    description:
      "Created and deployed a static web application using Amazon S3 for high-availability hosting. Configured S3 bucket policies and permissions for secure public read access, managed IAM roles for content delivery, and optimized static assets — improving load speed by 30% and reducing storage costs by 15%.",
    techTags: ["AWS S3", "IAM", "Static Hosting", "Cost Optimization"],
    links: {
      github: "https://github.com/vivekkoli22",
      demo: null,
    },
    isFlagship: false,
  },
];

// No certifications listed on resume yet — kept empty until added
export const certificates = {
  featured: [],
  viewAllUrl: "",
};

export const education = {
  degree: "B.Tech – Computer Science & Engineering",
  institution: "KCES's College of Engineering and Management, Jalgaon",
  cgpa: "",
  graduation: "2025",
  twelfth: "HSC – Nutan Maratha College, Jalgaon (75.50%)",
  tenth: "",
};

export const footerContent = {
  taglines: [
    "Cloud Engineering & Automation",
    "AWS · Docker · Terraform",
    "Scalable Infrastructure",
  ],
  credential: "B.Tech CSE · Cloud Engineer",
  copyright: `© ${new Date().getFullYear()} Vivek Sonawane | Built with React`,
};

// EmailJS Configuration
// Will read directly from environment variables in Vite (starting with VITE_)
export const emailjsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || "YOUR_EMAILJS_SERVICE_ID",
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "YOUR_EMAILJS_TEMPLATE_ID",
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "YOUR_EMAILJS_PUBLIC_KEY",
};
