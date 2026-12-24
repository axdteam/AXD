(function () {
  "use strict";

  const BASE_URL = "https://axd.ltd/";

  const pages = {
    about: {
      title: "About AXD",
      eyebrow: "Who we are",
      description: "AgentX Dynamics is a technology company focused on building practical AI and modern software for ambitious businesses. We turn complex business challenges into intelligent, useful solutions.",
      icon: "bi-buildings",
      image: "assets/img/hero-bg1.png",
      imageAlt: "AXD SmartAssist enterprise AI platform overview",
      highlights: [
        "Business-first technology engineering aligned with measurable operational goals.",
        "End-to-end delivery spanning strategy, software development, AI integration, and ongoing optimization.",
        "Built for startups, growing organizations, and enterprises seeking scalable digital foundations."
      ],
      related: ["industries", "technologies", "what-we-do"]
    },
    industries: {
      title: "Industries",
      eyebrow: "Industry expertise",
      description: "Every industry has its own opportunities and operational realities. AXD combines business understanding with modern technology to help teams work smarter, serve customers better and adapt with confidence.",
      icon: "bi-buildings",
      image: "assets/img/blog/blog-1.jpg",
      imageAlt: "AXD consulting, cloud, cybersecurity, and managed services across industries",
      highlights: [
        "Tailored digital architectures shaped around sector-specific workflows and compliance priorities.",
        "Practical automation and analytics to reduce manual overhead across core operations.",
        "Seamless integration with existing enterprise systems and customer touchpoints."
      ],
      related: [
        "industries-services", "financial-services", "industrial-manufacturing", "utilities",
        "insurance", "oil-gas", "healthcare", "consumer-products", "energy-transition",
        "life-sciences", "retail-logistics", "communications-services"
      ]
    },
    "industries-services": {
      title: "Industries & Services",
      eyebrow: "Solutions for real-world challenges",
      description: "Explore how AXD brings intelligent technology, tailored software and process automation together to address the needs of different industries.",
      icon: "bi-diagram-3",
      image: "assets/img/blog/blog-1.jpg",
      imageAlt: "AXD consulting, cloud services, technology solutions, and managed services",
      highlights: [
        "Cross-functional advisory, cloud engineering, cybersecurity awareness, and managed delivery.",
        "Modular software and AI agent solutions tailored to real business bottlenecks.",
        "Flexible engagement models for project delivery or long-term technology partnerships."
      ],
      related: ["industries", "technologies", "ai-deeptech"]
    },
    "financial-services": {
      title: "Financial Services",
      eyebrow: "Industry expertise",
      description: "Support financial teams with connected digital experiences, reliable data workflows and automation that can simplify everyday operations and improve service delivery.",
      icon: "bi-bank",
      image: "assets/img/blog/blog-2.jpg",
      imageAlt: "Financial analytics and digital infrastructure for financial services",
      highlights: [
        "Streamlined document intelligence and approval workflows for faster service turnaround.",
        "Connected data pipelines that improve reporting clarity and operational oversight.",
        "Secure, reliable digital portals designed for responsive customer engagement."
      ],
      related: ["insurance", "data-analytics", "ai-agents-automation"]
    },
    "industrial-manufacturing": {
      title: "Industrial Manufacturing",
      eyebrow: "Industry expertise",
      description: "Connect people, processes and operational data with practical digital tools that help manufacturers improve visibility, streamline workflows and respond to change.",
      icon: "bi-gear-wide-connected",
      image: "assets/img/blog/blog-3.jpg",
      imageAlt: "Automated robotic manufacturing line with industrial analytics",
      highlights: [
        "Connected production and operational reporting dashboards for floor-to-management visibility.",
        "Workflow automation across inventory coordination, vendor communication, and quality checks.",
        "Scalable ERP and custom web applications built for multi-site operations."
      ],
      related: ["utilities", "oil-gas", "data-analytics"]
    },
    utilities: {
      title: "Utilities",
      eyebrow: "Industry expertise",
      description: "Build more connected utility operations with modern applications, actionable data and automation designed to support teams and customer service.",
      icon: "bi-lightning-charge",
      image: "assets/img/blog/blog-4.jpg",
      imageAlt: "Power transmission, wind energy, and water utility infrastructure",
      highlights: [
        "Modern web and mobile service portals for customer communication and field coordination.",
        "Actionable data workflows that surface infrastructure trends and operational priorities.",
        "Cloud-backed reliability engineered for continuous service delivery."
      ],
      related: ["energy-transition", "industrial-manufacturing", "cloud-devops"]
    },
    insurance: {
      title: "Insurance",
      eyebrow: "Industry expertise",
      description: "Help insurance teams streamline service journeys and internal processes through thoughtful digital experiences, data-led insights and responsible automation.",
      icon: "bi-shield-check",
      image: "assets/img/blog/blog-5.jpg",
      imageAlt: "Digital protection and intelligent workflow support for insurance",
      highlights: [
        "Document intelligence to assist teams with extracting, organizing, and reviewing policy files.",
        "Automated routing and CRM workflows that keep customer inquiries moving smoothly.",
        "Data analytics to monitor service efficiency and identify process improvements."
      ],
      related: ["financial-services", "ai-machine-learning", "business-automations"]
    },
    "oil-gas": {
      title: "Oil and Gas",
      eyebrow: "Industry expertise",
      description: "Modernize information flows and operational workflows with scalable software and analytics built to help energy teams make informed decisions.",
      icon: "bi-fuel-pump",
      image: "assets/img/blog/blog-6.jpg",
      imageAlt: "Offshore platform and pipeline infrastructure supported by enterprise software",
      highlights: [
        "Centralized operational data pipelines connecting field reporting with decision-makers.",
        "Compliance workflow automation and structured document management.",
        "Resilient cloud architectures built for demanding enterprise workloads."
      ],
      related: ["energy-transition", "industrial-manufacturing", "cloud-devops"]
    },
    healthcare: {
      title: "Healthcare",
      eyebrow: "Industry expertise",
      description: "Create accessible digital services and efficient workflows that help healthcare organizations connect people, coordinate information and focus on better experiences.",
      icon: "bi-heart-pulse",
      image: "assets/img/blog/blog-7.jpg",
      imageAlt: "Modern healthcare facility and connected clinical technology",
      highlights: [
        "Intuitive patient and staff digital portals designed with accessibility in mind.",
        "Workflow automation that reduces repetitive administrative coordination.",
        "Dependable data and mobile solutions connecting care teams and operations."
      ],
      related: ["life-sciences", "data-analytics", "mobile-applications"]
    },
    "consumer-products": {
      title: "Consumer Products",
      eyebrow: "Industry expertise",
      description: "Give consumer brands better ways to understand demand, connect with customers and coordinate the digital processes behind their products and services.",
      icon: "bi-bag",
      image: "assets/img/blog/blog-8.jpg",
      imageAlt: "Automated consumer products packaging and supply chain line",
      highlights: [
        "Customer analytics and CRM platforms that unify engagement across digital channels.",
        "Automated order, catalog, and fulfillment workflows across operations.",
        "Targeted digital marketing and web experiences aligned with brand growth."
      ],
      related: ["retail-logistics", "digital-marketing", "crm"]
    },
    "energy-transition": {
      title: "Energy Transition",
      eyebrow: "Industry expertise",
      description: "Support evolving energy priorities with data-informed planning, connected digital operations and technology that can scale alongside new needs.",
      icon: "bi-recycle",
      image: "assets/img/blog/blog-9.jpg",
      imageAlt: "Solar panels, wind turbines, and energy storage infrastructure",
      highlights: [
        "Data platforms supporting forecasting, planning, and multi-asset performance monitoring.",
        "Scalable cloud foundations built to evolve alongside expanding clean-energy initiatives.",
        "Automated operational reporting to keep stakeholders aligned."
      ],
      related: ["utilities", "oil-gas", "data-analytics"]
    },
    "life-sciences": {
      title: "Life Sciences",
      eyebrow: "Industry expertise",
      description: "Enable life-sciences teams with considered digital products and dependable data workflows that help people collaborate and make informed decisions.",
      icon: "bi-eyedropper",
      image: "assets/img/blog/blog-10.jpg",
      imageAlt: "Modern laboratory research and data analysis environment",
      highlights: [
        "Structured document intelligence and knowledge workflows for research and operations teams.",
        "Reliable data pipelines and cloud infrastructure supporting collaborative work.",
        "Compliance-aware automation that preserves full human oversight."
      ],
      related: ["healthcare", "data-analytics", "cloud-devops"]
    },
    "retail-logistics": {
      title: "Retail & Logistics",
      eyebrow: "Industry expertise",
      description: "Connect customer, commerce and delivery experiences with flexible digital platforms that help retail and logistics teams work with greater visibility.",
      icon: "bi-truck",
      image: "assets/img/blog/blog-1.jpg",
      imageAlt: "Connected digital commerce and logistics technology solutions",
      highlights: [
        "Unified CRM, ERP, and commerce workflows connecting storefront and dispatch teams.",
        "Real-time operational analytics for clearer order and inventory visibility.",
        "Responsive web and mobile applications tailored for customers and field staff."
      ],
      related: ["consumer-products", "crm", "business-automations"]
    },
    "communications-services": {
      title: "Communications Services",
      eyebrow: "Industry expertise",
      description: "Build connected customer journeys and more efficient service operations with modern applications, automation and data-led experiences.",
      icon: "bi-broadcast",
      image: "assets/img/blog/blog-2.jpg",
      imageAlt: "Connected communications infrastructure and digital analytics",
      highlights: [
        "Always-on AI assistants and automated support routing for responsive customer care.",
        "Modern web platforms and CRM integrations that keep service records connected.",
        "Actionable analytics to identify service trends and improve response workflows."
      ],
      related: ["web-development", "crm", "ai-agents-automation"]
    },
    technologies: {
      title: "Technologies",
      eyebrow: "Built for what comes next",
      description: "AXD brings together AI, cloud, data and modern software engineering to create useful digital capabilities that fit your business and grow with it.",
      icon: "bi-cpu",
      image: "assets/img/hero-bg1.png",
      imageAlt: "AXD SmartAssist modern AI and software engineering capabilities",
      highlights: [
        "AI, Machine Learning, Generative AI, and intelligent agent architectures.",
        "Full-stack web and mobile engineering backed by modern Cloud & DevOps pipelines.",
        "Document intelligence, compliance automation, and data visualization systems."
      ],
      related: ["ai-deeptech", "ai-machine-learning", "ai-agents-automation", "cloud-devops", "data-analytics", "web-development", "mobile-applications"]
    },
    "knowledge-center": {
      title: "AXD Knowledge Center",
      eyebrow: "Ideas, insights and practical guidance",
      description: "Explore perspectives on AI, digital products and the technologies reshaping business. Start with a topic that matters to your team and discover practical ways to move forward.",
      icon: "bi-journal-richtext",
      image: "assets/img/hero-bg1.png",
      imageAlt: "AXD Knowledge Center resources and practical technology insights",
      highlights: [
        "Practical guidance on identifying high-value AI and automation opportunities.",
        "Structured approaches to turning business data into actionable decisions.",
        "Technology foundations designed for maintainability, security, and growth."
      ],
      related: ["ai-machine-learning", "business-automations", "cloud-devops", "data-analytics"],
      resources: [
        {
          topic: "ai-machine-learning",
          category: "Artificial intelligence",
          title: "Making AI practical for business",
          description: "Start with a meaningful business problem and explore where intelligent technology can create a useful difference.",
          image: "assets/img/blog/blog-1.jpg",
          alt: "Practical AI strategy and enterprise technology architecture"
        },
        {
          topic: "business-automations",
          category: "Automation",
          title: "A thoughtful approach to automation",
          description: "Identify repeatable work, improve the process and keep people in control as automation is introduced.",
          image: "assets/img/blog/blog-2.jpg",
          alt: "Business process automation and connected enterprise workflows"
        },
        {
          topic: "data-analytics",
          category: "Data & analytics",
          title: "From business data to better decisions",
          description: "Bring information into focus with useful analytics that help teams understand what is happening and what to do next.",
          image: "assets/img/blog/blog-3.jpg",
          alt: "Data analytics and operational intelligence visualization"
        }
      ]
    },
    "what-we-do": {
      title: "What We Do",
      eyebrow: "From ideas to impact",
      description: "From AI and deep technology to tailored software, platforms and automation, AXD helps businesses move from a real-world challenge to a solution they can put to work.",
      icon: "bi-lightbulb",
      image: "assets/img/hero-bg1.png",
      imageAlt: "AXD SmartAssist platforms, AI agents, and custom software solutions",
      highlights: [
        "AI & DeepTech, Machine Learning, and Autonomous Workflow Agents.",
        "Custom CRM, ERP, Web Applications, Mobile Apps, and Business Automations.",
        "Cloud & DevOps infrastructure, Data Analytics, and Digital Marketing."
      ],
      related: ["ai-deeptech", "products-platforms", "crm", "erp", "ai-agents-automation", "web-development", "mobile-applications", "digital-marketing", "business-automations", "ai-machine-learning", "cloud-devops", "data-analytics"]
    },
    "ai-deeptech": {
      title: "AI & DeepTech",
      eyebrow: "Intelligent innovation",
      description: "Make emerging technology practical. AXD helps identify valuable applications for AI and deep technology, then shapes them into thoughtful, business-ready solutions.",
      icon: "bi-stars",
      image: "assets/img/hero-bg1.png",
      imageAlt: "AXD AI and DeepTech platform architecture",
      highlights: [
        "Applied Generative AI and intelligent assistants grounded in your business workflows.",
        "Document intelligence for extracting, classifying, and summarizing operational files.",
        "Production-focused engineering designed to move cleanly from prototype to deployment."
      ],
      related: ["ai-machine-learning", "ai-agents-automation", "data-analytics"]
    },
    "products-platforms": {
      title: "Products & Platforms",
      eyebrow: "Digital tools for better business",
      description: "Discover digital products and platforms—including AgentX—designed to simplify processes, connect information and give your teams room to deliver more.",
      icon: "bi-grid-1x2",
      image: "assets/img/hero-bg1.png",
      imageAlt: "AXD SmartAssist digital products and enterprise platforms",
      featuredProduct: {
        eyebrow: "Featured Product",
        name: "AgentX",
        description: "Explore AgentX at www.agentx.lt — intelligent AI agents and digital automation built to simplify business operations and accelerate productivity.",
        url: "https://www.agentx.lt",
        ctaLabel: "Visit AgentX (www.agentx.lt)"
      },
      highlights: [
        "AgentX (www.agentx.lt) for intelligent AI agents and modern workflow automation.",
        "Unified platforms spanning CRM, ERP, and multi-step AI agent workflows.",
        "Custom web and mobile interfaces tailored to customers and internal operators.",
        "Connected automations and analytics that turn daily activity into clear insight."
      ],
      related: ["agentx", "crm", "erp", "ai-agents-automation", "web-development", "mobile-applications", "digital-marketing", "business-automations"]
    },
    agentx: {
      title: "AgentX",
      eyebrow: "Featured AXD Product",
      description: "Explore AgentX at www.agentx.lt — intelligent AI agents and automation built to help businesses streamline workflows and deliver faster outcomes.",
      icon: "bi-robot",
      image: "assets/img/hero-bg1.png",
      imageAlt: "AgentX intelligent AI agent platform",
      externalUrl: "https://www.agentx.lt",
      highlights: [
        "Dedicated AgentX platform accessible directly at www.agentx.lt.",
        "Intelligent AI agents built to automate multi-step business workflows.",
        "Engineered by AXD Enterprise Solutions with practical oversight and scalability."
      ],
      related: ["products-platforms", "ai-agents-automation", "business-automations"],
      action: "https://www.agentx.lt",
      actionLabel: "Visit AgentX (www.agentx.lt)",
      actionExternal: true
    },
    crm: {
      title: "Customer Relationship Management",
      eyebrow: "Products & platforms",
      description: "Bring customer information, conversations and follow-up into a more connected experience. AXD can shape CRM capabilities around the way your team attracts, serves and retains customers.",
      icon: "bi-people",
      image: "assets/img/hero-bg1.png",
      imageAlt: "AXD CRM and customer engagement platform",
      highlights: [
        "Centralized customer profiles, interaction history, and follow-up tracking.",
        "Automated lead routing and pipeline visibility aligned with your sales process.",
        "Integration with email, web forms, marketing campaigns, and support workflows."
      ],
      related: ["erp", "digital-marketing", "business-automations"]
    },
    erp: {
      title: "Enterprise Resource Planning",
      eyebrow: "Products & platforms",
      description: "Connect core business workflows and information with ERP solutions designed around your operating needs, helping teams gain visibility and coordinate work more effectively.",
      icon: "bi-kanban",
      image: "assets/img/hero-bg1.png",
      imageAlt: "AXD Enterprise Resource Planning workflow platform",
      highlights: [
        "Unified operational visibility across planning, procurement, inventory, and finance flows.",
        "Role-based dashboards and approval chains tailored to your internal structure.",
        "Seamless integration with CRM, analytics, and automated reporting tools."
      ],
      related: ["crm", "business-automations", "data-analytics"]
    },
    "ai-agents-automation": {
      title: "AI Agents & Automation",
      eyebrow: "Intelligent automation",
      description: "Reduce repetitive work and make processes more responsive with carefully designed AI agents and automation that support people, protect oversight and fit existing workflows.",
      icon: "bi-robot",
      image: "assets/img/hero-bg1.png",
      imageAlt: "AXD AI Agents and multi-step workflow automation",
      highlights: [
        "Multi-step AI agents capable of researching, routing, and executing repeatable tasks.",
        "Human-in-the-loop checkpoints to protect governance, accuracy, and compliance.",
        "Integration across documents, CRM/ERP systems, and operational notifications."
      ],
      related: ["ai-machine-learning", "business-automations", "data-analytics"]
    },
    "web-development": {
      title: "Web Development",
      eyebrow: "Digital products",
      description: "Plan, design and build responsive websites and web applications that combine a clear user experience with reliable, maintainable technology.",
      icon: "bi-window",
      image: "assets/img/hero-bg1.png",
      imageAlt: "AXD responsive web application engineering",
      highlights: [
        "Fast, SEO-ready, responsive web interfaces optimized for desktop and mobile.",
        "Custom portals, dashboards, and API-connected web applications.",
        "Clean, maintainable front-end and back-end architectures built to scale."
      ],
      related: ["mobile-applications", "crm", "digital-marketing"]
    },
    "mobile-applications": {
      title: "Mobile Applications",
      eyebrow: "Digital products",
      description: "Deliver useful mobile experiences for customers and teams with applications designed around real user needs, thoughtful interfaces and dependable performance.",
      icon: "bi-phone",
      image: "assets/img/hero-bg1.png",
      imageAlt: "AXD mobile application design and engineering",
      highlights: [
        "Customer-facing and enterprise workforce apps across Android and iOS.",
        "Clean UI/UX focused on everyday usability, speed, and reliability.",
        "Tight integration with cloud APIs, notifications, and analytics platforms."
      ],
      related: ["web-development", "healthcare", "crm"]
    },
    "digital-marketing": {
      title: "Digital Marketing",
      eyebrow: "Grow your digital presence",
      description: "Create a more connected digital presence with considered strategy, engaging experiences and measurable marketing activities aligned to your business goals.",
      icon: "bi-megaphone",
      image: "assets/img/hero-bg1.png",
      imageAlt: "AXD digital marketing and growth strategy",
      highlights: [
        "Search engine optimization, content architecture, and conversion-focused web journeys.",
        "Campaign workflows connected directly to CRM and lead analytics.",
        "Measurable reporting focused on qualified engagement and business growth."
      ],
      related: ["crm", "web-development", "consumer-products"]
    },
    "business-automations": {
      title: "Business Automations",
      eyebrow: "Work smarter",
      description: "Find and improve the everyday workflows that slow teams down. AXD helps connect systems and automate repeatable work while keeping processes understandable and manageable.",
      icon: "bi-arrow-repeat",
      image: "assets/img/hero-bg1.png",
      imageAlt: "AXD business workflow automation",
      highlights: [
        "Eliminate manual data entry and disconnected spreadsheet handoffs.",
        "Connect ERP, CRM, document processing, and team notifications seamlessly.",
        "Transparent workflows that remain easy for your operations team to monitor."
      ],
      related: ["ai-agents-automation", "erp", "crm"]
    },
    "ai-machine-learning": {
      title: "AI & Machine Learning",
      eyebrow: "Intelligent technology",
      description: "Build practical AI capabilities using machine learning, language technologies and business data to support smarter decisions and more helpful digital experiences.",
      icon: "bi-motherboard",
      image: "assets/img/hero-bg1.png",
      imageAlt: "AXD AI and Machine Learning solutions",
      highlights: [
        "Predictive analytics, forecasting models, and anomaly detection over business data.",
        "Language and document intelligence tailored to enterprise knowledge workflows.",
        "Practical deployment pipelines built for reliability and measurable outcomes."
      ],
      related: ["ai-deeptech", "ai-agents-automation", "data-analytics"]
    },
    "cloud-devops": {
      title: "Cloud & DevOps",
      eyebrow: "Modern infrastructure",
      description: "Create a dependable foundation for digital products with cloud architecture, streamlined delivery practices and infrastructure designed to evolve with your needs.",
      icon: "bi-cloud-check",
      image: "assets/img/hero-bg1.png",
      imageAlt: "AXD Cloud and DevOps infrastructure engineering",
      highlights: [
        "Reliable cloud architecture designed for availability, security, and scalability.",
        "Automated CI/CD delivery pipelines and containerized deployment practices.",
        "Proactive monitoring and operational continuity across modern environments."
      ],
      related: ["web-development", "data-analytics", "technologies"]
    },
    "data-analytics": {
      title: "Data & Analytics",
      eyebrow: "Turn information into insight",
      description: "Bring data into focus with analytics, useful visualizations and connected information workflows that help teams understand performance and make informed decisions.",
      icon: "bi-bar-chart-line",
      image: "assets/img/hero-bg1.png",
      imageAlt: "AXD Data and Analytics dashboards and forecasting",
      highlights: [
        "Executive and operational dashboards that highlight trends and bottlenecks clearly.",
        "Clean data pipelines unifying information across business applications.",
        "Forecasting and decision support grounded in accurate operational metrics."
      ],
      related: ["ai-machine-learning", "financial-services", "business-automations"]
    },
    careers: {
      title: "Careers at AXD",
      eyebrow: "Build your career. Shape your future.",
      description: "Bring your curiosity and ideas to a team working on practical technology and meaningful business challenges. Tell us about your interests and the work you would love to do.",
      icon: "bi-person-workspace",
      image: "assets/img/services.jpg",
      imageAlt: "AXD team members collaborating in a modern workspace",
      highlights: [
        "Opportunities to learn, build real-world AI and software systems, and grow professionally.",
        "Training, mentorship, and hands-on collaboration with experienced engineers.",
        "Supportive environment focused on craftsmanship, initiative, and measurable impact."
      ],
      related: ["about", "what-we-do", "technologies"],
      action: "mailto:support@axd.ltd?subject=Careers%20at%20AXD",
      actionLabel: "Introduce yourself"
    },
    demo: {
      title: "Request an AgentX Workflow Walkthrough",
      eyebrow: "See what's possible with AgentX",
      description: "Bring one repetitive business task. Explore how to design and test an AI workflow in AgentX, and where human review should fit. To request a walkthrough, email support@axd.ltd.",
      icon: "bi-play-circle",
      image: "assets/img/hero-bg1.png",
      imageAlt: "AXD product and automation illustration",
      highlights: [
        "Describe the business task and the tools involved.",
        "Explore a visual workflow with AI agents and review steps where appropriate.",
        "Discuss a practical next step for a possible implementation.",
        "Please do not share credentials or confidential customer information.",
        "For other AXD product enquiries, choose Get an Appointment."
      ],
      related: ["agentx", "products-platforms", "ai-agents-automation", "business-automations", "appointment"],
      action: "mailto:support@axd.ltd?subject=AgentX%20workflow%20walkthrough",
      actionLabel: "Email to request a walkthrough"
    },
    appointment: {
      title: "Get an Appointment",
      eyebrow: "Start a conversation",
      description: "Share a little about your goals, priorities or current challenge. Connect with AXD to discuss a practical next step for your business.",
      icon: "bi-calendar-check",
      image: "assets/img/services.jpg",
      imageAlt: "AXD consultation and strategy session",
      highlights: [
        "Direct consultation with AXD Enterprise Solutions specialists (Mon–Fri, 9:00 AM–5:00 PM).",
        "Practical assessment of automation, AI, software, or cloud modernization options.",
        "Flexible engagement options—from focused projects to dedicated teams."
      ],
      related: ["about", "what-we-do", "industries"],
      action: "mailto:support@axd.ltd?subject=Appointment%20with%20AXD",
      actionLabel: "Contact AXD"
    },
    partner: {
      title: "Become a Partner",
      eyebrow: "Let's build together",
      description: "We welcome conversations with organizations that share our interest in practical innovation and better outcomes for businesses. Introduce your organization and tell us how you see us working together.",
      icon: "bi-people-fill",
      image: "assets/img/services.jpg",
      imageAlt: "AXD strategic technology and delivery partnerships",
      highlights: [
        "Collaborative delivery partnerships across AI, automation, cloud, and custom software.",
        "Shared commitment to practical execution and reliable client outcomes.",
        "Direct coordination with our Visakhapatnam team via support@axd.ltd."
      ],
      related: ["about", "technologies", "what-we-do"],
      action: "mailto:support@axd.ltd?subject=AXD%20Partnership",
      actionLabel: "Discuss a partnership"
    },
    "refund-policy": {
      title: "Refund Policy",
      eyebrow: "Clear and considered support",
      description: "Refund eligibility depends on the applicable proposal, order form or service agreement and relevant consumer-protection requirements. Please review the terms provided with your purchase or engagement.",
      icon: "bi-receipt",
      image: "assets/img/hero-bg1.png",
      imageAlt: "AXD Enterprise Solutions customer support and policy guidance",
      highlights: [
        "Eligibility is governed by the executed proposal, order form, or service agreement.",
        "Applicable consumer-protection provisions are respected across every engagement.",
        "Reach our support desk anytime at support@axd.ltd or +91 720720 7064."
      ],
      related: ["about", "demo", "partner"],
      action: "mailto:support@axd.ltd?subject=Refund%20Policy%20Enquiry",
      actionLabel: "Ask about a purchase"
    }
  };

  const featureCards = [
    {
      icon: "bi-bullseye",
      title: "Business-first thinking",
      description: "Begin with your goals and workflows, then select technology that solves the right problem."
    },
    {
      icon: "bi-lightning-charge",
      title: "Practical innovation",
      description: "Turn new ideas into clear, useful capabilities that fit real teams and everyday work."
    },
    {
      icon: "bi-graph-up-arrow",
      title: "Built to grow",
      description: "Create flexible digital foundations that can adapt as your priorities and business evolve."
    }
  ];

  const approach = [
    ["01", "Understand", "We listen to your goals, users and current processes to define the challenge clearly."],
    ["02", "Shape", "We identify an approach and experience that fit the needs of your business."],
    ["03", "Build", "We develop and refine the solution with usability, quality and collaboration in mind."],
    ["04", "Evolve", "We help you learn from outcomes and plan the next improvements with confidence."]
  ];

  const directoryGroups = [
    {
      heading: "Core Services & Technologies",
      keys: ["what-we-do", "technologies", "ai-deeptech", "ai-machine-learning", "ai-agents-automation", "web-development", "mobile-applications", "cloud-devops", "data-analytics"]
    },
    {
      heading: "Products, Platforms & Growth",
      keys: ["products-platforms", "agentx", "crm", "erp", "business-automations", "digital-marketing", "knowledge-center"]
    },
    {
      heading: "Industries We Serve",
      keys: ["industries", "industries-services", "financial-services", "industrial-manufacturing", "utilities", "insurance", "oil-gas", "healthcare", "consumer-products", "energy-transition", "life-sciences", "retail-logistics", "communications-services"]
    },
    {
      heading: "Company & Connect",
      keys: ["about", "careers", "demo", "appointment", "partner", "refund-policy"]
    }
  ];

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function linkFor(topic) {
    return "page.html?topic=" + encodeURIComponent(topic);
  }

  function safeHref(url) {
    const val = String(url || "").trim();
    if (
      val.indexOf("https://") === 0 ||
      val.indexOf("mailto:") === 0 ||
      val.indexOf("page.html?") === 0 ||
      val.indexOf("index.html") === 0
    ) {
      return val;
    }
    return "index.html";
  }

  function setMeta(selector, attr, value) {
    const el = document.querySelector(selector);
    if (el) el.setAttribute(attr, value);
  }

  function updateSeoHead(title, description, canonicalUrl, robotsContent, schemaObj) {
    document.title = title;
    setMeta('meta[name="description"]', "content", description);
    setMeta('meta[name="robots"]', "content", robotsContent);
    setMeta('link[rel="canonical"]', "href", canonicalUrl);
    setMeta('meta[property="og:title"]', "content", title);
    setMeta('meta[property="og:description"]', "content", description);
    setMeta('meta[property="og:url"]', "content", canonicalUrl);
    setMeta('meta[name="twitter:title"]', "content", title);
    setMeta('meta[name="twitter:description"]', "content", description);

    const existingSchema = document.getElementById("dynamic-page-schema");
    if (existingSchema) existingSchema.remove();
    if (schemaObj) {
      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.id = "dynamic-page-schema";
      script.textContent = JSON.stringify(schemaObj);
      document.head.appendChild(script);
    }
  }

  function getImageDimensions(src) {
    if (src === "assets/img/services.jpg") return { width: 1024, height: 648 };
    if (src && src.indexOf("assets/img/blog/") === 0) return { width: 1448, height: 1086 };
    return { width: 1576, height: 998 };
  }

  function renderNotFound() {
    updateSeoHead(
      "Page Not Found | AXD Enterprise Solutions",
      "The requested AXD page could not be found. Browse our services, industries, and solutions directory.",
      BASE_URL + "page.html",
      "noindex, nofollow",
      null
    );

    const container = document.querySelector("#page-content");
    if (!container) return;
    container.innerHTML =
      '<section class="page-title"><div class="heading"><div class="container">' +
      '<p class="page-eyebrow"><i class="bi bi-exclamation-circle" aria-hidden="true"></i> 404 — Page Not Found</p>' +
      '<h1>Page not found</h1>' +
      '<p class="page-intro">This AXD topic is not available. Return to the homepage or browse all solutions below.</p>' +
      '<div class="d-flex flex-wrap gap-2">' +
      '<a class="btn-getstarted" href="index.html">Back to home</a>' +
      '<a class="btn-getstarted" href="page.html">Browse all topics</a>' +
      '</div></div></div></section>';
  }

  function renderDirectory() {
    const title = "Solutions, Industries & Services Directory | AXD Enterprise Solutions";
    const description = "Browse all AXD Enterprise Solutions services, platforms, industries, and knowledge resources in one directory.";
    const canonical = BASE_URL + "page.html";

    updateSeoHead(
      title,
      description,
      canonical,
      "index, follow",
      {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        "name": title,
        "description": description,
        "url": canonical,
        "breadcrumb": {
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": BASE_URL },
            { "@type": "ListItem", "position": 2, "name": "Solutions Directory", "item": canonical }
          ]
        }
      }
    );

    const groupsHtml = directoryGroups.map((group) => {
      const cards = group.keys.map((key) => {
        const item = pages[key];
        if (!item) return "";
        const href = safeHref(item.externalUrl ? item.externalUrl : linkFor(key));
        const targetAttrs = item.externalUrl ? ' target="_blank" rel="noopener noreferrer"' : "";
        return '<div class="col-lg-4 col-md-6"><a class="page-related-card" href="' + escapeHtml(href) + '"' + targetAttrs + '>' +
          '<i class="bi ' + escapeHtml(item.icon) + '" aria-hidden="true"></i><h3>' + escapeHtml(item.title) + '</h3>' +
          '<p>' + escapeHtml(item.description) + '</p>' +
          '<span>Explore <i class="bi bi-arrow-right" aria-hidden="true"></i></span></a></div>';
      }).join("");
      return '<section class="page-related section"><div class="container section-title">' +
        '<h2>' + escapeHtml(group.heading) + '</h2></div>' +
        '<div class="container"><div class="row gy-4">' + cards + '</div></div></section>';
    }).join("");

    const container = document.querySelector("#page-content");
    if (!container) return;
    container.innerHTML =
      '<section class="page-title"><div class="heading"><div class="container">' +
      '<p class="page-eyebrow"><i class="bi bi-grid-1x2" aria-hidden="true"></i> Complete Solutions Directory</p>' +
      '<h1>Explore AXD Capabilities &amp; Industries</h1>' +
      '<p class="page-intro">Browse our AI solutions, enterprise software platforms, industry expertise, and consultation options.</p>' +
      '<a class="btn-getstarted" href="index.html#contact">Talk to our team</a>' +
      '</div></div><nav aria-label="Breadcrumb"><div class="container"><ol>' +
      '<li><a href="index.html">Home</a></li><li aria-current="page">Directory</li>' +
      '</ol></div></nav></section>' +
      groupsHtml;
  }

  function renderPage(topicKey, page) {
    const fullTitle = page.title + " | AXD Enterprise Solutions";
    const canonical = BASE_URL + linkFor(topicKey);

    updateSeoHead(
      fullTitle,
      page.description,
      canonical,
      "index, follow, max-image-preview:large",
      {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "WebPage",
            "name": fullTitle,
            "description": page.description,
            "url": canonical,
            "isPartOf": { "@type": "WebSite", "name": "AXD Enterprise Solutions", "url": BASE_URL }
          },
          {
            "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "Home", "item": BASE_URL },
              { "@type": "ListItem", "position": 2, "name": page.title, "item": canonical }
            ]
          }
        ]
      }
    );

    const relatedPages = page.related.map((key) => {
      const related = pages[key];
      if (!related) return "";
      const href = safeHref(related.externalUrl ? related.externalUrl : linkFor(key));
      const targetAttrs = related.externalUrl ? ' target="_blank" rel="noopener noreferrer"' : "";
      return '<div class="col-lg-4 col-md-6"><a class="page-related-card" href="' + escapeHtml(href) + '"' + targetAttrs + '>' +
        '<i class="bi ' + escapeHtml(related.icon) + '" aria-hidden="true"></i><h3>' + escapeHtml(related.title) + '</h3>' +
        '<span>Explore <i class="bi bi-arrow-right" aria-hidden="true"></i></span></a></div>';
    }).join("");

    const featureItems = featureCards.map((feature) =>
      '<div class="col-lg-4 col-md-6"><article class="page-feature-card">' +
      '<i class="bi ' + escapeHtml(feature.icon) + '" aria-hidden="true"></i><h3>' + escapeHtml(feature.title) + '</h3><p>' +
      escapeHtml(feature.description) + '</p></article></div>'
    ).join("");

    const approachItems = approach.map((step) =>
      '<div class="col-lg-3 col-md-6"><article class="page-approach-card">' +
      '<span>' + escapeHtml(step[0]) + '</span><h3>' + escapeHtml(step[1]) + '</h3><p>' + escapeHtml(step[2]) +
      '</p></article></div>'
    ).join("");

    const highlightsHtml = page.highlights && page.highlights.length ? (
      '<ul class="page-deliverables">' +
      page.highlights.map((item) =>
        '<li><i class="bi bi-check-circle-fill" aria-hidden="true"></i><span>' + escapeHtml(item) + '</span></li>'
      ).join("") +
      '</ul>'
    ) : "";

    const featuredProductHtml = page.featuredProduct ? (
      '<section class="section light-background"><div class="container">' +
      '<div class="page-featured-product row align-items-center gy-3">' +
      '<div class="col-lg-8">' +
      '<span class="page-kicker">' + escapeHtml(page.featuredProduct.eyebrow) + '</span>' +
      '<h2>' + escapeHtml(page.featuredProduct.name) + '</h2>' +
      '<p class="mb-0">' + escapeHtml(page.featuredProduct.description) + '</p>' +
      '</div>' +
      '<div class="col-lg-4 text-lg-end">' +
      '<a class="btn-getstarted" href="' + escapeHtml(page.featuredProduct.url) + '" target="_blank" rel="noopener noreferrer">' +
      '<span>' + escapeHtml(page.featuredProduct.ctaLabel) + '</span>' +
      '<i class="bi bi-box-arrow-up-right" aria-hidden="true"></i></a>' +
      '</div></div></div></section>'
    ) : "";

    const resources = page.resources ? (
      '<section class="page-resources section"><div class="container section-title">' +
      '<h2>Explore the Knowledge Center</h2><p>Practical starting points for the conversations shaping business and technology.</p></div>' +
      '<div class="container"><div class="row gy-4">' +
      page.resources.map((resource) => {
        const resDims = getImageDimensions(resource.image);
        return '<div class="col-lg-4 col-md-6"><article class="page-resource-card">' +
          '<a href="' + linkFor(resource.topic) + '" aria-label="Explore ' + escapeHtml(resource.title) + '">' +
          '<img src="' + escapeHtml(resource.image) + '" alt="' + escapeHtml(resource.alt || resource.title) + '" class="img-fluid" width="' + resDims.width + '" height="' + resDims.height + '" loading="lazy" decoding="async"></a>' +
          '<div class="page-resource-copy"><span>' + escapeHtml(resource.category) + '</span><h3><a href="' +
          linkFor(resource.topic) + '">' + escapeHtml(resource.title) + '</a></h3><p>' + escapeHtml(resource.description) +
          '</p><a class="read-more" href="' + linkFor(resource.topic) +
          '"><span>Explore topic</span><i class="bi bi-arrow-right" aria-hidden="true"></i></a></div>' +
          '</article></div>';
      }).join("") + '</div></div></section>'
    ) : "";

    const action = safeHref(page.action || "index.html#contact");
    const actionLabel = page.actionLabel || "Talk to our team";
    const actionTarget = page.actionExternal ? ' target="_blank" rel="noopener noreferrer"' : "";
    const overviewImage = page.image || "assets/img/hero-bg1.png";
    const overviewAlt = page.imageAlt || "AXD SmartAssist enterprise technology illustration";
    const overviewDims = getImageDimensions(overviewImage);
    const actionTopic = ["demo", "appointment", "partner", "refund-policy", "careers"].includes(topicKey);
    const overviewTitle = topicKey === "refund-policy" ? "Refund eligibility and support" : topicKey === "careers" ? "Explore opportunities" : actionTopic ? "What to expect" : "How AXD can help";
    const showApproach = ["about", "what-we-do", "technologies"].includes(topicKey);

    const container = document.querySelector("#page-content");
    if (!container) return;
    container.innerHTML =
      '<section class="page-title"><div class="heading"><div class="container">' +
      '<p class="page-eyebrow"><i class="bi ' + escapeHtml(page.icon) + '" aria-hidden="true"></i> ' + escapeHtml(page.eyebrow) + '</p>' +
      '<h1>' + escapeHtml(page.title) + '</h1><p class="page-intro">' + escapeHtml(page.description) + '</p>' +
      '<a class="btn-getstarted" href="' + escapeHtml(action) + '"' + actionTarget + '>' + escapeHtml(actionLabel) + '</a>' +
      '</div></div><nav aria-label="Breadcrumb"><div class="container"><ol>' +
      '<li><a href="index.html">Home</a></li><li aria-current="page">' + escapeHtml(page.title) + '</li>' +
      '</ol></div></nav></section>' +
      featuredProductHtml +
      '<section class="page-overview section"><div class="container"><div class="row gy-4 align-items-center">' +
      (actionTopic ? '' : '<div class="col-lg-6"><div class="page-overview-image"><img src="' + escapeHtml(overviewImage) + '" alt="' + escapeHtml(overviewAlt) + '" class="img-fluid" width="' + overviewDims.width + '" height="' + overviewDims.height + '" loading="lazy" decoding="async"></div></div>') +
      '<div class="' + (actionTopic ? 'col-lg-9 mx-auto' : 'col-lg-6') + '"><div class="page-overview-copy"><span class="page-kicker">' + (actionTopic ? 'Details' : 'A smarter way forward') + '</span>' +
      '<h2>' + escapeHtml(overviewTitle) + '</h2>' +
      highlightsHtml +
      '<a class="read-more" href="' + escapeHtml(action) + '"' + actionTarget + '><span>' + escapeHtml(actionLabel) + '</span><i class="bi bi-arrow-right" aria-hidden="true"></i></a>' +
      '</div></div></div></div></section>' +
      resources +
      (showApproach ? '<section class="page-features section light-background"><div class="container section-title">' +
      '<h2>Designed around your goals</h2><p>Practical expertise, thoughtful delivery and technology focused on making a difference.</p></div>' +
      '<div class="container"><div class="row gy-4">' + featureItems + '</div></div></section>' +
      '<section class="page-approach section"><div class="container section-title">' +
      '<h2>From challenge to progress</h2><p>A collaborative approach that keeps business outcomes and people in focus.</p></div>' +
      '<div class="container"><div class="row gy-4">' + approachItems + '</div></div></section>' : "") +
      '<section class="page-related section light-background"><div class="container section-title">' +
      '<h2>Explore more</h2><p>Discover related AXD capabilities and areas of expertise.</p></div>' +
      '<div class="container"><div class="row gy-4">' + relatedPages + '</div></div></section>' +
      (!actionTopic ? '<section class="page-cta section dark-background"><div class="container"><div class="row align-items-center gy-3">' +
      '<div class="col-lg-8"><h2>Let’s create what’s next.</h2><p>Connect with AXD to discuss your goals and find a practical way forward.</p></div>' +
      '<div class="col-lg-4 text-lg-end"><a class="cta-btn" href="index.html#contact">Contact AXD</a></div>' +
      '</div></div></section>' : "");
  }

  const params = new URLSearchParams(window.location.search);
  const topic = params.get("topic");

  if (!topic) {
    renderDirectory();
    return;
  }

  if (!Object.prototype.hasOwnProperty.call(pages, topic)) {
    renderNotFound();
    return;
  }

  renderPage(topic, pages[topic]);
})();
