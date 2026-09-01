# Vivek Sonawane — Cloud Engineer Portfolio

<p align="center">
  <img src="docs/screenshots/01-home.png" alt="Vivek Sonawane Portfolio Home" width="100%">
</p>

<h2 align="center">☁️ Cloud Engineer • AWS • DevOps • Automation</h2>

<p align="center">
  A modern portfolio built to showcase AWS cloud engineering, DevOps automation,
  infrastructure projects, technical skills, professional experience, and contact information.
</p>

<p align="center">
  <a href="https://portfolio-git-main-vivekkoli22.vercel.app/">
    <img src="https://img.shields.io/badge/Live%20Portfolio-Vercel-black?style=for-the-badge&logo=vercel" alt="Live Portfolio">
  </a>
  <a href="https://github.com/vivekkoli22/portfolio">
    <img src="https://img.shields.io/badge/Source-GitHub-181717?style=for-the-badge&logo=github" alt="GitHub">
  </a>
  <a href="https://www.linkedin.com/in/vivek-sonawane-b92655361">
    <img src="https://img.shields.io/badge/LinkedIn-Profile-0A66C2?style=for-the-badge&logo=linkedin" alt="LinkedIn">
  </a>
</p>

---

## 🌐 Live Portfolio

**Live Website:** https://portfolio-git-main-vivekkoli22.vercel.app/

**GitHub Repository:** https://github.com/vivekkoli22/portfolio

The portfolio is deployed on Vercel and connected to GitHub for Git-based deployments.

---

## ✨ Highlights

- Responsive personal portfolio for Cloud / DevOps engineering
- AWS-focused hero section and professional introduction
- About section with cloud engineering focus
- Technical skills dashboard with proficiency indicators
- Detailed AWS and DevOps project showcase
- Internship / professional experience section
- Professional soft-skills and engineering mindset section
- Direct contact form and recruiter CTA
- GitHub, LinkedIn and Instagram profile links
- Resume download CTA
- Modern animations, visual effects and interactive UI
- Vercel deployment with GitHub integration

---

## 🧰 Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React, Vite |
| Styling | CSS / Tailwind CSS |
| Cloud | AWS |
| DevOps | Docker, Jenkins, Terraform, CI/CD |
| Programming | Python |
| Operating System | Linux |
| Databases | MySQL, Amazon RDS, DynamoDB |
| Version Control | Git, GitHub |
| Deployment | Vercel |

---

# 📸 Portfolio Screenshots

## 01. Home — Cloud Engineer Hero

The landing section introduces Vivek Sonawane as a Cloud Engineer focused on designing, deploying and automating scalable AWS infrastructure.

<p align="center">
  <img src="docs/screenshots/01-home.png" alt="Home section" width="100%">
</p>

---

## 02. About — Cloud & DevOps Focus

The About section presents the engineering profile, AWS focus and core areas including cloud infrastructure, automation and DevOps.

<p align="center">
  <img src="docs/screenshots/02-about.png" alt="About section" width="100%">
</p>

---

## 03. Technical Skills

The technical skills section highlights AWS services, DevOps tools and database technologies with visual proficiency indicators.

<p align="center">
  <img src="docs/screenshots/03-skills.png" alt="Technical skills section" width="100%">
</p>

---

## 04. Projects — Real AWS Infrastructure

Projects are presented around practical cloud architecture and deployment scenarios, including three-tier Java deployment and AWS scaling/load-balancing infrastructure.

<p align="center">
  <img src="docs/screenshots/04-projects.png" alt="Projects section" width="100%">
</p>

---

## 05. Experience — AWS Cloud Engineer Internship

The experience section highlights hands-on internship work involving AWS infrastructure, Well-Architected practices, automation, monitoring and cost optimization.

<p align="center">
  <img src="docs/screenshots/05-experience.png" alt="Experience section" width="100%">
</p>

---

## 06. Professional Soft Skills

The portfolio also presents engineering-oriented soft skills such as problem solving, automation mindset, attention to detail, technical writing, continuous learning and cost awareness.

<p align="center">
  <img src="docs/screenshots/06-soft-skills.png" alt="Professional soft skills section" width="100%">
</p>

---

## 07. Contact

A recruiter-friendly contact section provides a direct way to send a message and connect through Instagram.

<p align="center">
  <img src="docs/screenshots/07-contact.png" alt="Contact section" width="100%">
</p>

---

## 08. Footer / Final CTA

The final section provides direct contact information, social links, GitHub access and portfolio navigation.

<p align="center">
  <img src="docs/screenshots/08-footer.png" alt="Portfolio footer" width="100%">
</p>

---

# ☁️ Featured Projects

### 1. Java Application Deployment — Three-Tier Architecture

- Deployed a Java web application using a three-tier architecture.
- Proxy / web layer using Nginx.
- Application layer using Tomcat.
- Database layer using Amazon RDS MySQL.
- Configured EC2 instances, VPC, public/private subnets and security groups.
- Applied network segmentation and database security practices.

### 2. Auto Scaling Group & Load Balancer Deployment

- Designed a fault-tolerant AWS architecture using ASG and Application Load Balancer.
- Configured Launch Templates for automatic EC2 provisioning.
- Integrated health checks for automatic instance recovery.
- Used User Data scripts to automate deployment tasks.

### 3. Automated CI/CD Pipeline — MEAN Stack

- Built a Jenkins-based CI/CD pipeline.
- Containerized the application using Docker.
- Integrated GitHub Webhooks for automated pipeline triggers.
- Deployed the containerized application on AWS EC2.
- Reduced manual deployment steps through automation.

---

# 🏗️ Architecture Focus

The portfolio demonstrates practical knowledge of cloud infrastructure concepts such as:

```text
                         Internet
                             │
                             ▼
                  Application Load Balancer
                             │
              ┌──────────────┼──────────────┐
              ▼              ▼              ▼
            EC2            EC2            EC2
         Application    Application    Application
              │              │              │
              └──────────────┼──────────────┘
                             │
                             ▼
                       Amazon RDS
                          MySQL
```

Supporting AWS services include:

```text
AWS
├── VPC
│   ├── Public Subnets
│   ├── Private Subnets
│   ├── Security Groups
│   └── Network ACLs
├── EC2
├── ALB
├── Auto Scaling
├── RDS
├── S3
├── IAM
├── Lambda
└── CloudWatch
```

---

# 💻 Run Locally

Clone the repository:

```bash
git clone https://github.com/vivekkoli22/portfolio.git
cd portfolio
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL provided by Vite, usually:

```text
http://localhost:5173
```

---

# 📦 Production Build

Create a production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

The optimized production output is generated in:

```text
dist/
```

---

# 🚀 Deployment

The project is deployed using Vercel.

```text
Local Development
       │
       ▼
      Git
       │
       ▼
    GitHub
       │
       ▼
     Vercel
       │
       ▼
 Live Portfolio
```

After pushing changes to the connected GitHub branch, Vercel can automatically create a new deployment.

---

# 📁 Project Structure

```text
portfolio/
├── public/
├── src/
│   ├── components/
│   ├── assets/
│   ├── App.jsx
│   └── main.jsx
├── docs/
│   └── screenshots/
│       ├── 01-home.png
│       ├── 02-about.png
│       ├── 03-skills.png
│       ├── 04-projects.png
│       ├── 05-experience.png
│       ├── 06-soft-skills.png
│       ├── 07-contact.png
│       └── 08-footer.png
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

# 👨‍💻 About

**Vivek Sonawane**  
Cloud Engineer | DevOps Engineer

Focused on:

- AWS Cloud Infrastructure
- DevOps Automation
- CI/CD
- Docker
- Terraform
- Jenkins
- Linux
- Python
- Secure and scalable cloud architectures

---

# 🔗 Connect

- 🌐 Portfolio: https://portfolio-git-main-vivekkoli22.vercel.app/
- 💻 GitHub: https://github.com/vivekkoli22
- 💼 LinkedIn: https://www.linkedin.com/in/vivek-sonawane-b92655361
- 📸 Instagram: https://www.instagram.com/vivek_koli22/

---

## 📄 License

This is a personal portfolio project by **Vivek Sonawane**.

© 2026 Vivek Sonawane. All rights reserved.
