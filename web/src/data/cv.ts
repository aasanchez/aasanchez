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

export interface ToolBlock {
  name: string;
  tools: string[];
}

/** One tier of the architecture, with the tools I pick for it. */
export interface Tier {
  name: string;
  role: string;
  blocks: ToolBlock[];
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
  /** Architecture tiers, listed from the user (top) down to the cloud (bottom). */
  skills: {
    headline: string;
    tiers: Tier[];
    /** Tools that run through every tier. */
    crossCutting: ToolBlock[];
    /** Products I use for a technology, keyed by the tool name shown above. */
    products: Record<string, string[]>;
    leadership: string[];
    compliance: string[];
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
    "headline": "What I *build with*.",
    "tiers": [
      {
        "name": "Client",
        "role": "What users see and touch.",
        "blocks": [
          {
            "name": "Web",
            "tools": [
              "TypeScript",
                "React",
                "Svelte",
                "Astro",
                "Server-side rendering"
            ]
          }
        ]
      },
      {
        "name": "Edge",
        "role": "How requests get in, and who is allowed.",
        "blocks": [
          {
            "name": "Identity",
            "tools": [
              "OAuth 2.0",
              "OIDC",
              "Single sign-on"
            ]
          },
          {
            "name": "APIs",
            "tools": [
              "REST",
              "gRPC",
              "API gateways"
            ]
          }
        ]
      },
      {
        "name": "Services",
        "role": "Where the business logic lives.",
        "blocks": [
          {
            "name": "Languages",
            "tools": [
              "Go",
              "PHP",
              "Python",
              "Java",
              "Node.js",
              "Perl",
              "Lua"
            ]
          },
          {
            "name": "AI",
            "tools": [
              "RAG",
              "LLM routing",
              "Vector search",
              "Agents with human review"
            ]
          }
        ]
      },
      {
        "name": "Data",
        "role": "State, messages and search.",
        "blocks": [
          {
            "name": "Storage",
            "tools": [
              "Relational databases",
              "Vector databases",
              "Caching"
            ]
          },
          {
            "name": "Messaging",
            "tools": [
              "Message queues",
              "Event streaming"
            ]
          },
          {
            "name": "Search",
            "tools": [
              "Full-text search"
            ]
          }
        ]
      },
      {
        "name": "Platform",
        "role": "How code ships and runs.",
        "blocks": [
          {
            "name": "Runtime",
            "tools": [
              "Containers",
              "Kubernetes"
            ]
          },
          {
            "name": "Delivery",
            "tools": [
              "CI/CD",
              "GitOps",
              "Infrastructure as code"
            ]
          }
        ]
      },
      {
        "name": "Cloud",
        "role": "Where it all runs.",
        "blocks": [
          {
            "name": "Providers",
            "tools": [
              "AWS",
              "Azure",
              "GCP"
            ]
          }
        ]
      }
    ],
    "crossCutting": [
      {
        "name": "Observability",
        "tools": [
          "Metrics",
          "Logs",
          "Tracing",
          "Alerting",
          "OpenTelemetry"
        ]
      },
      {
        "name": "Security",
        "tools": [
          "Secrets management",
          "Container and IaC scanning",
          "Vulnerability management",
          "Threat modelling",
          "Penetration testing",
          "SIEM and detection",
          "EDR / XDR",
          "Incident response",
          "MITRE ATT&CK"
        ]
      }
    ],
    "products": {
      "React": ["Next.js"],
      "OAuth 2.0": ["Keycloak"],
      "OIDC": ["Keycloak"],
      "Single sign-on": ["Keycloak"],
      "PHP": ["Laravel", "Symfony"],
      "Python": ["FastAPI"],
      "RAG": ["LangChain", "LangGraph"],
      "LLM routing": ["OpenRouter"],
      "Vector search": ["pgVector"],
      "Agents with human review": ["LangGraph"],
      "Relational databases": ["PostgreSQL", "MySQL"],
      "Vector databases": ["pgVector"],
      "Caching": ["Redis"],
      "Message queues": ["RabbitMQ"],
      "Event streaming": ["Kafka"],
      "Full-text search": ["Elasticsearch"],
      "Containers": ["Docker"],
      "Kubernetes": ["Helm", "Amazon EKS"],
      "CI/CD": ["GitHub Actions", "GitLab CI"],
      "GitOps": ["Argo CD", "Flux"],
      "Infrastructure as code": ["Terraform", "Pulumi", "CloudFormation", "Ansible"],
      "Metrics": ["Prometheus", "Grafana", "Datadog", "New Relic"],
      "Logs": ["ELK", "Loki", "Fluent Bit"],
      "Tracing": ["Tempo", "Datadog", "New Relic"],
      "Alerting": ["Grafana", "PagerDuty"],
      "Secrets management": ["HashiCorp Vault"],
      "Container and IaC scanning": ["Trivy", "Checkov"],
      "SIEM and detection": ["Splunk", "Microsoft Sentinel"]
    },
    "leadership": [
      "Engineering strategy",
      "Technology roadmaps",
      "Platform modernisation",
      "Delivery governance",
      "Workforce planning"
    ],
    "compliance": [
      "NIST",
      "ISO 27001",
      "SOC 2",
      "CIS Controls",
      "Risk registers",
      "GDPR",
      "PCI DSS",
      "HIPAA",
      "SOX",
      "iGaming regulation"
    ],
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
