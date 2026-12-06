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
  /** Separate paragraphs with a blank line (\n\n). */
  about: { headline: string; text: string };
  experience: { headline: string; items: Role[] };
  skills: { headline: string; groups: { name: string; items: string[] }[] };
  education: { headline: string; items: EducationItem[] };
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
        "intro": "I set the strategic direction of the technology department, aligning partner ecosystem growth with platform scalability, cybersecurity, AI adoption, and engineering maturity. I lead multidisciplinary engineering and integration teams across Go, React, and Java, owning delivery governance, DevOps, and platform resilience. My focus sits on the global integration roadmap, architectural governance across internal platforms and operational tooling, and reliable, compliant game launches supported by automated testing, observability, and production-readiness controls. I translate commercial and partner requirements into scalable technical solutions, and I establish the development standards, security controls, and AI-enabled practices that shape how the Málaga hub builds software. Alongside this, I lead workforce planning, mentoring, and capability development across the engineering organisation.",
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
        "intro": "I led the Casino Engineering division, owning technology strategy, delivery execution, scalability, cybersecurity, and the operational robustness of the casino platform. I directed several engineering teams, establishing high-performance delivery practices, scalable architecture standards, and transparent operational accountability. I defined the Casino technology roadmap in step with product and commercial priorities, and drove CI/CD automation, infrastructure standardisation, observability, and AI-assisted workflows to improve delivery efficiency. I oversaw secure, highly available PHP-based systems serving multiple markets and clients, while introducing secure development lifecycle practices, operational KPIs, and release standards. I partnered closely with Product, Commercial, Infrastructure, and Security, and led the identification and mitigation of technical, delivery, and cybersecurity risk.",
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
        "intro": "I led the growth and development of the software engineering department, aligning technology strategy, organisational capability, and delivery priorities with an expanding business. I scaled the engineering function considerably, shaping workforce planning, recruitment, and onboarding as the team grew. I defined and communicated the departmental roadmap, turning strategic priorities into trackable goals and improving delivery predictability. Working alongside Product, Design, and senior stakeholders, I kept technical execution close to customer and commercial needs. I established development standards, quality assurance processes, and supervisory frameworks that lifted release quality, and I introduced tooling and processes that strengthened collaboration across teams. I also owned performance reviews, structured feedback, and development paths supporting retention and internal progression.",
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
        "intro": "I designed scalable software systems, translating business requirements into maintainable architectures through object-oriented analysis, structured planning, and disciplined engineering practice. I worked across the full development lifecycle: hands-on development, technical documentation, release management, quality assurance, and mentoring. I turned functional requirements into extensible designs using use cases and user scenarios, estimated user stories, and contributed to iteration planning and forecast accuracy. Through regular code reviews and mentoring of junior developers, I helped reduce defects and strengthen team capability. I coordinated deployments and maintained live releases with a strong availability record, ran functional and performance testing, and worked with QA and accessibility specialists. I also facilitated Scrum ceremonies and reported progress, risk, and release status to stakeholders.",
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
        "intro": "I drove the company's engineering expansion into Spain end to end (workforce planning, recruitment, operational setup, and local compliance), establishing a second engineering base and the practices to run it. Alongside this I led the software engineering function overall, aligning technical strategy, architecture, delivery, and organisational growth with company targets. I managed and mentored engineering teams across both locations, defined the engineering roadmap, and led technical design decisions supporting long-term platform resilience. I established coding standards, code reviews, automated testing, and QA practices that reduced production defects, and optimised CI/CD pipelines to shorten release lead time. I owned engineering budgets and allocation planning, and led the development of no-code and low-code solutions for SEO-friendly websites.",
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
        "intro": "I led the Front-End engineering function, combining people leadership, technical ownership, delivery planning, and cross-functional collaboration. I grew the team through recruitment and onboarding, reducing time to productivity, and mentored engineers via regular one-to-ones, structured feedback, coaching, and development plans. I ran formal performance and salary reviews supporting fair progression and accountability. I owned the Front-End technology stack across multiple products, defining standards, architectural direction, and modernisation priorities, and strengthened delivery estimates by testing assumptions and surfacing dependencies early. Working with Product Owners and Development Managers, I managed inter-project dependencies to remove delivery blockers. I also designed an Angular-based internal framework for new brand launches, cutting implementation time and increasing component reuse.",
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
        "intro": "I led engineering strategy, architecture, and full-stack delivery, combining hands-on technical depth with ownership of platform scalability, data infrastructure, cloud operations, and software quality. I directed multidisciplinary teams across architecture, development, QA, and DevOps, improving delivery predictability. I led the rebuild of core applications in AngularJS, lifting performance and reducing development effort, and defined a secure, maintainable platform architecture that expanded backend capability through microservices. I designed and managed Hadoop clusters for large-scale game data analysis, cutting processing time and enabling sharper operational insight, and led the infrastructure migration to AWS EC2, improving availability while lowering cost per transaction. I strengthened CI/CD, automated testing, and deployment practices, and partnered with Product to translate business needs into technical solutions.",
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
        "intro": "I taught specialist programmes in PIC microcontrollers, embedded systems, sensor integration, and low-level programming, combining academic instruction with practical engineering experience. I designed and delivered microcontroller, electronics, and embedded programming courses to a large annual student cohort, and modernised syllabi, laboratories, and assessments to reflect current technologies and commercial standards. I built project-based learning experiences that strengthened hardware integration and engineering judgement. I led applied research in microcontroller applications and embedded systems, contributing to prototypes and conference presentations, and supervised undergraduate and postgraduate research, theses, and technical projects. I also contributed to workshops, seminars, and industry collaborations, keeping emerging embedded technologies woven into both teaching and research."
      },
      {
        "company": "CorpoClic",
        "role": "Senior Software Developer Team Lead",
        "period": "Aug 2012 – Oct 2015",
        "location": "Barquisimeto, Venezuela · On-site",
        "intro": "I led the architecture and delivery of scalable cloud platforms across consumer media, gaming, and social applications, combining AWS, distributed systems, full-stack engineering, and technical leadership. I designed resilient AWS platforms using EC2, S3, and supporting services, coordinated developers, and defined engineering standards guiding architecture, delivery, and system integration. I built Java, Jetty, and JSON-RPC services integrating mobile, web, and third-party platforms, and implemented high-performance data solutions with PostgreSQL, Redis, RabbitMQ, Elasticsearch, Neo4j, and MySQL. I owned the technical direction of JuegaEnLinea and GameBet from architecture through production operations, developed Weka-based algorithms for behavioural analysis and user segmentation, and shared expertise at professional events on cloud architecture and scalable systems.",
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
        "school": "Universidad Yacambú",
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
