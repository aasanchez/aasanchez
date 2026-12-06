// All CV content for the home page lives in this file.
// In headline fields, *text* renders in the italic accent style.
// Source: the master CV in the jobapplications repository.

export interface Role {
  company: string;
  role: string;
  period: string;
  location?: string;
  intro?: string;
  summary?: string[];
  tags?: string[];
}

export interface EducationItem {
  school: string;
  degree: string;
  period: string;
  note?: string;
}

export interface CV {
  name: string;
  role: string;
  location: string;
  /** Leave empty to hide the email address on the public page. */
  email: string;
  hero: { headline: string; intro: string };
  about: { headline: string; text: string };
  experience: { headline: string; items: Role[] };
  skills: { headline: string; groups: { name: string; items: string[] }[] };
  education: { headline: string; items: EducationItem[] };
  contact: { headline: string; text: string; links: { label: string; url: string }[] };
}

export const cv: CV = {
  "name": "Alexis Sánchez",
  "role": "Technology and Engineering Leader",
  "location": "Málaga, Spain",
  "email": "",
  "hero": {
    "headline": "I lead engineering teams that build *reliable* platforms.",
    "intro": "I have built software for more than 20 years and led engineering teams for more than ten, across iGaming, EV charging and payroll platforms. Most recently, I led engineering for the B2B game aggregation platform of QTech Games."
  },
  "about": {
    "headline": "Engineering strategy, *hands on* the code.",
    "text": "I scale engineering teams, modernise platforms and keep engineering work tied to business results. My focus is engineering strategy, platform modernisation, cybersecurity and practical AI adoption. I still build: Go and Python services, Kubernetes platforms, and AI tools with human review before anything reaches production."
  },
  "experience": {
    "headline": "Where I have *worked*.",
    "items": [
      {
        "company": "QTech Games",
        "role": "Head of Engineering",
        "period": "Dec 2024 – Sep 2026",
        "location": "Málaga, Spain",
        "intro": "Led the multidisciplinary engineering and integration teams of a B2B game aggregation platform for operators, game providers and aggregators, reporting to the CTO.",
        "summary": [
          "Defined and delivered the global integration roadmap for 140 partners in multiple markets.",
          "Led workforce planning, mentoring and capability development for 50 engineers.",
          "Optimised GitLab CI/CD pipelines and automated testing, security checks and releases, lowering deployment lead time by 60%.",
          "Deployed the Grafana LGTM stack and built an observability-first culture, reducing mean time to resolution by 34%.",
          "Built a RAG pipeline for customer support in Go, Python and pgVector, cutting average answer response time by more than two-thirds."
        ],
        "tags": [
          "Go",
          "Python",
          "React",
          "Java",
          "Kubernetes",
          "AWS",
          "LangGraph"
        ]
      },
      {
        "company": "WA Technology",
        "role": "Software Engineering Manager",
        "period": "Feb 2024 – Oct 2024",
        "location": "Remote, Malta",
        "intro": "Led the casino engineering teams of a B2B white-label casino platform for crypto and regular operators, reporting to the CTO.",
        "summary": [
          "Directed five crypto casino launches and set secure development practices and release standards, reducing production incidents by 67%.",
          "Moved services from a PHP monolith to Go microservices, increasing system throughput 1.5×.",
          "Improved delivery efficiency by 27% through CI/CD, infrastructure standards and observability."
        ],
        "tags": [
          "Go",
          "PHP",
          "Kubernetes",
          "Azure",
          "OpenTelemetry"
        ]
      },
      {
        "company": "EVA Global",
        "role": "Director of Engineering",
        "period": "Jan 2022 – Sep 2023",
        "location": "Málaga, Spain",
        "intro": "Led the growth of the software engineering department for an EV charging business with IoT charging devices and dynamic pricing, reporting to the CTO.",
        "summary": [
          "Grew the engineering organisation from 6 to 117 engineers through workforce planning, recruitment and structured onboarding.",
          "Turned strategic priorities into an engineering roadmap and improved delivery predictability by 70%.",
          "Introduced engineering standards, code review and QA processes, reducing production defects by 45%."
        ],
        "tags": [
          "Go",
          "TypeScript",
          "Kubernetes",
          "Keycloak",
          "OpenAPI"
        ]
      },
      {
        "company": "Zartis, for Payslip.com",
        "role": "Senior Software Engineer / Architect",
        "period": "Nov 2020 – Oct 2021",
        "location": "Málaga, Spain",
        "intro": "Designed the software architecture for new product migrations at Payslip.com, a global payroll platform.",
        "summary": [
          "Led the payroll engine migration, raising its throughput 1.35×.",
          "Introduced end-to-end testing and built internal tooling for project visibility."
        ],
        "tags": [
          "Go",
          "React",
          "Neo4j"
        ]
      },
      {
        "company": "Game Lounge Group",
        "role": "Head of Development",
        "period": "Oct 2019 – Sep 2020",
        "location": "St. Julian's, Malta",
        "intro": "Led the software engineering teams of an iGaming affiliate company, reporting to the CTO.",
        "summary": [
          "Led 60 engineers and set up a 34-person engineering team for the Spain market expansion.",
          "Led the move to Kubernetes and improved CI/CD on AWS, cutting release lead time by more than a quarter.",
          "Improved architecture and quality practices, cutting production defects to less than a third of their previous level."
        ],
        "tags": [
          "Kubernetes",
          "AWS",
          "PHP",
          "Go"
        ]
      },
      {
        "company": "RoundTable Ltd",
        "role": "Head of Frontend Engineering",
        "period": "Nov 2017 – Nov 2019",
        "location": "St. Julian's, Malta",
        "intro": "Led the front-end teams of a casino platform company that sold white-label and turnkey solutions.",
        "summary": [
          "Grew the front-end team from 24 to 37 engineers.",
          "Designed an internal framework for new brand launches that cut implementation time by 48%."
        ],
        "tags": [
          "Angular",
          "TypeScript"
        ]
      },
      {
        "company": "FPO Gambling Ltd",
        "role": "Director of Engineering",
        "period": "Nov 2015 – Sep 2017",
        "location": "Sliema, Malta",
        "intro": "Led the engineering department of a casino operator, with 40 engineers, reporting to the founder.",
        "summary": [
          "Designed a microservices architecture of 75 services and improved application performance by 35%.",
          "Led the migration to AWS, raising availability to 98%.",
          "Designed game data processing on Hadoop, cutting processing time by more than a third."
        ],
        "tags": [
          "AWS",
          "Hadoop",
          "Microservices"
        ]
      },
      {
        "company": "Universidad Yacambu",
        "role": "Associate Professor, part-time",
        "period": "Jan 2014 – Oct 2015",
        "location": "Cabudare, Venezuela",
        "intro": "Taught microcontroller, electronics and embedded programming courses to more than 100 students a year.",
        "summary": [
          "Gave 10 conference presentations and judged 20 dissertations."
        ]
      },
      {
        "company": "Corpoclic C.A.",
        "role": "Senior Software Developer Team Lead, part-time",
        "period": "Sep 2014 – Sep 2015",
        "location": "Barquisimeto, Venezuela",
        "intro": "Led the development team of two operator-run casino brands, JuegaEnLinea and GameBet, reporting to the CTO.",
        "tags": [
          "Java",
          "AWS",
          "PostgreSQL"
        ]
      },
      {
        "company": "Disproweb C.A.",
        "role": "Software Developer",
        "period": "Jul 2012 – Sep 2014",
        "location": "Barquisimeto, Venezuela",
        "intro": "Started as a developer and went on to lead a team of five that delivered more than 400 websites, SaaS products and back-office systems.",
        "tags": [
          "Python",
          "PHP",
          "PostgreSQL"
        ]
      },
      {
        "company": "Good News Consulting Group",
        "role": "Software Developer, part-time",
        "period": "Jan 2009 – Oct 2012",
        "location": "Barquisimeto, Venezuela",
        "intro": "Designed and ran business systems while studying: ERP, CRM, e-commerce and automation, with 99.98% uptime.",
        "tags": [
          "PHP",
          "Perl",
          "MySQL"
        ]
      }
    ]
  },
  "skills": {
    "headline": "What I *work with*.",
    "groups": [
      {
        "name": "Leadership",
        "items": [
          "Engineering strategy",
          "Technology roadmaps",
          "Platform modernisation",
          "Delivery governance",
          "Workforce planning"
        ]
      },
      {
        "name": "Backend",
        "items": [
          "Go",
          "Python",
          "Java",
          "Node.js",
          "PHP",
          "REST",
          "gRPC",
          "Microservices"
        ]
      },
      {
        "name": "Cloud & DevOps",
        "items": [
          "AWS",
          "Azure",
          "GCP",
          "Kubernetes",
          "Terraform",
          "Helm",
          "GitLab CI/CD"
        ]
      },
      {
        "name": "AI & LLM",
        "items": [
          "RAG",
          "Agents with human review",
          "pgVector",
          "LangChain",
          "LangGraph"
        ]
      },
      {
        "name": "Observability & Security",
        "items": [
          "Grafana LGTM",
          "Prometheus",
          "OpenTelemetry",
          "Keycloak",
          "OAuth 2.0",
          "DevSecOps"
        ]
      },
      {
        "name": "Data & Frontend",
        "items": [
          "PostgreSQL",
          "Redis",
          "Kafka",
          "Elasticsearch",
          "React",
          "Next.js",
          "TypeScript"
        ]
      },
      {
        "name": "Languages",
        "items": [
          "Spanish (native)",
          "English (C1)",
          "Portuguese (B1)"
        ]
      }
    ]
  },
  "education": {
    "headline": "Education and *recognition*.",
    "items": [
      {
        "school": "Universidad Yacambu",
        "degree": "Electronic and Computer Engineering, Computer Sciences",
        "period": "2006 – 2012"
      },
      {
        "school": "Engineering Competition of the Bolivarian Army",
        "degree": "Second place, with the Universidad Yacambu team",
        "period": "2011",
        "note": "Built the first RPG-7V1 simulator for the Venezuelan Army."
      },
      {
        "school": "PHP Venezuela",
        "degree": "Founding member, volunteer",
        "period": "2004 – Present"
      }
    ]
  },
  "contact": {
    "headline": "Let's *talk*.",
    "text": "I am open to engineering leadership roles and conversations about platforms, teams and AI in engineering.",
    "links": [
      {
        "label": "LinkedIn",
        "url": "https://www.linkedin.com/in/aasanchezo/"
      },
      {
        "label": "GitHub",
        "url": "https://github.com/aasanchez"
      }
    ]
  }
};
