export const profile = {
  name: "Shubham Sharma",
  email: "sharmashubham99745@gmail.com",
  location: "Noida, Uttar Pradesh, India",
  github: "https://github.com/shubhamsharma39",
  linkedin: "https://www.linkedin.com/in/shubham-sharma-352576259",
};

export const projects = [
  {
    title: "Production-Grade DevOps Pipeline for Todo Application",
    shortTitle: "From commit to cloud.",
    category: "CI/CD",
    description:
      "A full-stack Todo application with an end-to-end delivery pipeline, containerized services, and infrastructure managed as code.",
    tech: [
      "Docker",
      "GitHub Actions",
      "AWS",
      "Terraform",
      "Kubernetes",
      "Ansible",
      "Nginx",
      "Prometheus",
      "Grafana",
    ],
    github: "https://github.com/shubhamsharma39/Todos-app",
    image: "/projects/devops_pipeline.png",
    details:
      "Docker packages the services, GitHub Actions automates delivery, and Terraform provisions AWS infrastructure. Ansible handles configuration, Kubernetes runs the workloads, and Prometheus and Grafana provide observability.",
  },
  {
    title: "Multi-Tier Bank App with CI/CD",
    category: "CI/CD",
    description:
      "A multi-tier banking application with an automated build, test, and deployment workflow on AWS.",
    tech: ["Linux", "Docker", "GitHub Actions", "AWS", "Nginx"],
    github: "https://github.com/shubhamsharma39/Multi-Tier-BankApp-CI",
    image: "/projects/bank_app.png",
    details:
      "The project connects containerized application services with a CI/CD workflow, making the build and deployment process repeatable. Nginx handles web traffic in the AWS-hosted environment.",
  },
  {
    title: "Terraform Infrastructure Automation",
    category: "Infrastructure",
    description:
      "Repeatable AWS provisioning with Terraform, bringing infrastructure configuration into version control.",
    tech: ["Terraform", "AWS", "Linux"],
    github: "https://github.com/shubhamsharma39/terraform-task-",
    image: "/projects/terraform_infra.png",
    details:
      "Infrastructure is defined declaratively using Terraform rather than configured manually. The repository demonstrates provisioning cloud resources using Infrastructure as Code principles.",
  },
  {
    title: "Kubernetes Starter Project",
    category: "Infrastructure",
    description:
      "A hands-on container orchestration project covering deployments, services, and scaling configurations.",
    tech: ["Kubernetes", "Docker", "YAML", "Linux"],
    github: "https://github.com/shubhamsharma39/kubestarter",
    image: "/projects/kubernetes_cluster.png",
    details:
      "A focused exploration of Kubernetes fundamentals: defining workloads with YAML, exposing applications through services, and configuring scaling for containerized applications.",
  },
  {
    title: "Stock Market Analysis with DevOps Pipeline",
    category: "Applications",
    description:
      "Python-based financial data analysis, packaged with Docker and delivered through a CI/CD workflow on AWS.",
    tech: ["Python", "Docker", "AWS", "CI/CD"],
    github: "https://github.com/shubhamsharma39/stock-market-analysis",
    image: "/projects/stock_analysis.png",
    details:
      "Combines data processing and visualization with application delivery practices. Docker provides a consistent runtime, while CI/CD supports automated testing and deployment to a production-like AWS environment.",
  },
  {
    title: "Recipedia Application with CI/CD Deployment",
    category: "Applications",
    description:
      "A recipe management application with containerized deployment and continuous delivery using GitHub Actions.",
    tech: ["Docker", "GitHub Actions", "AWS", "Linux"],
    github: "https://github.com/shubhamsharma39/Recipedia",
    image: "/projects/recipedia_app.png",
    details:
      "A practical application deployment project using Docker for packaging and GitHub Actions for build and release automation. The application is deployed on AWS infrastructure.",
  },
];

export const certificates = [
  {
    id: "aws-practitioner",
    title: "AWS Cloud Practitioner Essentials",
    provider: "AWS Training",
    date: "July 2026",
    type: "Course completion",
    image: null,
  },
  {
    id: "aws-technical",
    title: "AWS Technical Essentials",
    provider: "AWS Training",
    date: "July 2026",
    type: "Course completion",
    image: null,
  },
  {
    id: "pwskills",
    title: "DevOps & Cloud Computing",
    provider: "PW Skills",
    date: "Aug 2024 – Jun 2025",
    type: "Training certificate",
    image: "/assets/certificates/pwskills-cert.jpg",
  },
  {
    id: "guvi",
    title: "DevOps Certification",
    provider: "GUVI",
    date: null,
    type: "Training certificate",
    image: "/assets/certificates/guvi-cert.jpg",
  },
  {
    id: "blw",
    title: "Networking Training",
    provider: "BLW",
    date: "2024",
    type: "Training certificate",
    image: "/assets/certificates/blw-cert.jpg",
  },
];
