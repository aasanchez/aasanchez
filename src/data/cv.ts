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
    "text": "I lead engineering organisations that build and run B2B platforms. I work on engineering strategy, platform modernisation, delivery, security and the practical use of AI in software teams. I like to stay close to the code, mostly in Go, Python and TypeScript, on cloud and Kubernetes platforms."
  },
  "experience": {
    "headline": "Where I have *worked*.",
    "items": [
      {
        "company": "QTech Games",
        "role": "Head of Engineering",
        "period": "Dec 2024 – Sep 2026",
        "location": "Málaga, Spain",
        "intro": "Led the engineering and integration teams of a B2B game aggregation platform that connects operators, game providers and aggregators.",
        "summary": [
          "Set the technical direction, integration roadmap and engineering standards for about 50 engineers.",
          "Led DevOps, observability and AI adoption across development, testing and customer support."
        ],
        "tags": [
          "Go",
          "Python",
          "React",
          "Java",
          "Kubernetes",
          "AWS"
        ]
      },
      {
        "company": "WA Technology",
        "role": "Software Engineering Manager",
        "period": "Feb 2024 – Oct 2024",
        "location": "Remote, Malta",
        "intro": "Led the casino engineering teams of a B2B white-label casino platform for crypto and regular operators.",
        "summary": [
          "Owned the casino technology roadmap and modernised the platform, moving services to Go."
        ],
        "tags": [
          "Go",
          "PHP",
          "Kubernetes",
          "Azure"
        ]
      },
      {
        "company": "EVA Global",
        "role": "Director of Engineering",
        "period": "Jan 2022 – Sep 2023",
        "location": "Málaga, Spain",
        "intro": "Built and led the software engineering department of an EV charging business with IoT charging devices and dynamic pricing.",
        "summary": [
          "Grew the engineering team from 6 to 117 engineers and set up its roadmap, standards and career paths."
        ],
        "tags": [
          "Go",
          "TypeScript",
          "Kubernetes",
          "AWS"
        ]
      },
      {
        "company": "Zartis, for Payslip.com",
        "role": "Senior Software Engineer / Architect",
        "period": "Nov 2020 – Oct 2021",
        "location": "Málaga, Spain",
        "intro": "Designed the software architecture for product migrations on a global payroll platform, and coached the teams that built them.",
        "tags": [
          "Go",
          "React"
        ]
      },
      {
        "company": "Game Lounge Group",
        "role": "Head of Development",
        "period": "Oct 2019 – Sep 2020",
        "location": "St. Julian's, Malta",
        "intro": "Led the software engineering teams of an iGaming affiliate company, including the move to Kubernetes and a new engineering team in Spain.",
        "tags": [
          "Kubernetes",
          "AWS",
          "PHP"
        ]
      },
      {
        "company": "RoundTable Ltd",
        "role": "Head of Frontend Engineering",
        "period": "Nov 2017 – Nov 2019",
        "location": "St. Julian's, Malta",
        "intro": "Led the front-end teams of a casino platform company that sold white-label and turnkey solutions.",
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
        "intro": "Led the engineering department of a casino operator, including its microservices platform and its migration to AWS.",
        "tags": [
          "AWS",
          "Microservices"
        ]
      },
      {
        "company": "Earlier roles in Venezuela",
        "role": "Software developer, team lead and associate professor",
        "period": "2009 – 2015",
        "location": "Barquisimeto and Cabudare",
        "intro": "Built business systems, websites and casino platforms, and led small development teams at Good News Consulting, Disproweb and Corpoclic. Taught embedded systems part-time at Universidad Yacambu.",
        "tags": [
          "Java",
          "Python",
          "PHP",
          "PostgreSQL"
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
