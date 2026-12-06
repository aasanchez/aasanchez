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

export interface SkillLayer {
  name: string;
  role: string;
  items: string[];
}

export interface CV {
  name: string;
  role: string;
  location: string;
  /** Leave empty to hide the email address on the public page. */
  email: string;
  hero: { headline: string; intro: string };
  /** Separate paragraphs with a blank line (\n\n). */
  about: { headline: string; text: string };
  experience: { headline: string; items: Role[] };
  /** Platform layers, listed top (closest to the business) to bottom (foundation). */
  skills: {
    headline: string;
    layers: SkillLayer[];
    /** Practices that run through every layer. */
    crossCutting: SkillLayer;
    languages: string[];
  };
  contact: { headline: string; text: string; links: { label: string; url: string }[] };
}

export const cv: CV = {
  "name": "Alexis Sánchez",
  "role": "Technology Leader",
  "location": "Málaga, Spain",
  "email": "",
  "hero": {
    "headline": "Helping engineering teams use *AI* effectively, responsibly and at scale.",
    "intro": "I have built software for more than 20 years and led engineering teams for more than ten, across iGaming, EV charging and payroll platforms."
  },
  "about": {
    "headline": "From traditional development to *AI-enabled* engineering.",
    "text": "I help software organisations transition from traditional development to AI-enabled engineering by offering technical leadership, clear accountability, and modern platform practices. I focus on changing how teams plan, build, test, secure, and operate software, rather than simply implementing new tools.\n\nI integrate AI across the engineering lifecycle to improve delivery speed, decision quality, knowledge sharing, and business continuity. I also build high-achieving teams aligned with product and commercial objectives to ensure technology decisions produce measurable business value.\n\nMy leadership combines systems thinking, engineering mastery, and secure-by-design principles to build teams that are productive, adaptable, and ready for the AI era."
  },
  "experience": {
    "headline": "Where I have *worked*.",
    "items": [
      {
        "company": "NagWara",
        "role": "Self Employed",
        "period": "Dec 2024 – Present",
        "location": "Málaga, Spain"
      },
      {
        "company": "QTech Games",
        "role": "Head of Engineering",
        "period": "Dec 2024 – Sep 2026",
        "location": "Málaga, Spain · Hybrid",
        "intro": "Set the technology direction and led engineering and integration teams across Go, React and Java. Owned delivery governance, DevOps, platform resilience and the global integration roadmap, and brought AI-enabled practices into how the Málaga hub builds software.",
        "tags": [
          "Go",
          "React",
          "Java",
          "Kubernetes",
          "AWS"
        ]
      },
      {
        "company": "WA.Technology",
        "role": "Engineering Manager",
        "period": "Mar 2024 – Oct 2024",
        "location": "Malta · Remote",
        "intro": "Led the Casino Engineering division across several teams. Owned the technology roadmap, CI/CD automation, observability and secure development practices for highly available PHP systems serving multiple markets.",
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
        "period": "Jan 2022 – Oct 2023",
        "location": "Málaga, Spain · Remote",
        "intro": "Grew the software engineering department as the business expanded. Defined the roadmap, set development and quality standards, and owned hiring, onboarding and performance reviews.",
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
        "period": "Dec 2020 – Nov 2021",
        "location": "Málaga, Spain · Remote",
        "intro": "Designed scalable systems and worked across the full lifecycle: development, documentation, releases and QA. Mentored junior developers through code reviews and facilitated Scrum ceremonies.",
        "tags": [
          "Go",
          "React"
        ]
      },
      {
        "company": "Game Lounge Group",
        "role": "Head of Development",
        "period": "Nov 2019 – Oct 2020",
        "location": "Malta · On-site",
        "intro": "Opened a second engineering base in Spain, from hiring to local compliance. Led engineering across both sites, set coding and testing standards, and shortened release lead time through better CI/CD.",
        "tags": [
          "Kubernetes",
          "AWS",
          "PHP"
        ]
      },
      {
        "company": "Roundtable Ltd",
        "role": "Head of Frontend Engineering",
        "period": "Nov 2017 – Nov 2019",
        "location": "Sliema, Malta",
        "intro": "Led the Front-End function: hiring, mentoring and performance reviews. Owned the Front-End stack across products and built an Angular framework that made new brand launches faster.",
        "tags": [
          "Angular",
          "TypeScript"
        ]
      },
      {
        "company": "Fairplay Online Gaming",
        "role": "Director of Engineering",
        "period": "Dec 2015 – Oct 2017",
        "location": "Sliema, Malta · Hybrid",
        "intro": "Led engineering strategy and architecture. Rebuilt core apps in AngularJS, moved the backend to microservices, ran Hadoop clusters for game data and migrated infrastructure to AWS.",
        "tags": [
          "AWS",
          "Hadoop",
          "AngularJS",
          "Microservices"
        ]
      },
      {
        "company": "Universidad Yacambú",
        "role": "Associate Professor, Systems with PIC Microcontrollers Design",
        "period": "Jan 2014 – Nov 2015",
        "location": "Cabudare, Venezuela · Part-time",
        "intro": "Taught PIC microcontrollers, embedded systems and low-level programming. Modernised courses and labs, led applied research and supervised student theses and projects."
      },
      {
        "company": "CorpoClic",
        "role": "Senior Software Developer Team Lead",
        "period": "Aug 2012 – Oct 2015",
        "location": "Barquisimeto, Venezuela · On-site",
        "intro": "Led architecture and delivery of cloud platforms on AWS for media, gaming and social apps. Built Java services and data solutions with PostgreSQL, Redis, RabbitMQ and Elasticsearch.",
        "tags": [
          "Java",
          "AWS",
          "PostgreSQL",
          "Redis"
        ]
      }
    ]
  },
  "skills": {
    "headline": "What I *work with*.",
    "layers": [
      {
        "name": "Leadership",
        "role": "Strategy, roadmaps and the teams that deliver them.",
        "items": [
          "Engineering strategy",
          "Technology roadmaps",
          "Platform modernisation",
          "Delivery governance",
          "Workforce planning"
        ]
      },
      {
        "name": "AI & LLM",
        "role": "AI built into how teams plan, build and operate.",
        "items": [
          "RAG",
          "Agents with human review",
          "pgVector",
          "LangChain",
          "LangGraph"
        ]
      },
      {
        "name": "Frontend",
        "role": "Interfaces for products and internal tools.",
        "items": [
          "React",
          "Next.js",
          "TypeScript"
        ]
      },
      {
        "name": "Backend",
        "role": "Services and APIs that carry the business.",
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
        "name": "Data",
        "role": "Storage, streams and search.",
        "items": [
          "PostgreSQL",
          "Redis",
          "Kafka",
          "Elasticsearch"
        ]
      },
      {
        "name": "Cloud & DevOps",
        "role": "The infrastructure and pipelines everything runs on.",
        "items": [
          "AWS",
          "Azure",
          "GCP",
          "Kubernetes",
          "Terraform",
          "Helm",
          "GitLab CI/CD"
        ]
      }
    ],
    "crossCutting": {
      "name": "Observability & Security",
      "role": "Across every layer.",
      "items": [
        "Grafana LGTM",
        "Prometheus",
        "OpenTelemetry",
        "Keycloak",
        "OAuth 2.0",
        "DevSecOps"
      ]
    },
    "languages": [
      "Spanish (native)",
      "English (C1)",
      "Portuguese (B1)"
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
