export const portfolioData = {
  personal: {
    name: "Ivan Gopei",
    phone: "641-257-7647",
    email: "ivan.gopei@wartburg.edu",
    linkedin: "linkedin.com/in/ivangopei",
    github: "github.com/Ivangopei",
  },
  education: [
    {
      school: "Wartburg College",
      location: "Waverly, IA",
      degree: "Bachelor of Arts in Computer Science",
      gpa: "3.7/4.0",
      date: "Aug. 2025 - May 2028",
      details: "Honors & Certifications: Dean's List (2x)",
    },
    {
      school: "North Iowa Area Community College",
      location: "Mason City, IA",
      degree: "Associate's in Computer Science",
      gpa: "3.8/4.0",
      date: "Aug. 2024 - May 2025",
      details: "Honors & Certifications: President's List (2x), AMATYC Math Merit Award, TestOut Office Pro",
    }
  ],
  experience: [
    {
      role: "Software Development Intern",
      company: "VGM Group, Inc.",
      location: "Waterloo, IA",
      date: "May 2026 - Aug. 2026",
      bullets: [
        "Architected an MCP (Model Context Protocol) server enabling an LLM to query Elasticsearch and SQL Server directly, letting non-technical staff retrieve filtered client data through natural language instead of manual lookups",
        "Diagnosed and fixed 8 distinct LLM tool-routing bugs, including cross-tool bleed-through and filter injection, via tightened tool descriptions and deterministic server-side guards",
        "Built an end-to-end map deep-linking feature spanning SQL hierarchy traversal, REST endpoints, and LLM integration, validated across 6 categories against indices up to 57K+ records",
        "Resolved critical 401 authentication failures across internal services via Azure Managed Identity, eliminating hardcoded secrets from the auth path"
      ]
    },
    {
      role: "Information Technology Support Specialist",
      company: "Zip's AW Direct",
      location: "New Hampton, IA",
      date: "May 2024 - Apr. 2025",
      bullets: [
        "Resolved 10+ hardware/software issues weekly across staff and IT department requests",
        "Maintained office network infrastructure and system uptime",
        "Supported the marketing team by managing digital assets and resolving design-tool issues"
      ]
    },
    {
      role: "UI/UX Design Intern",
      company: "MVI Group GmbH",
      location: "Wolfsburg, Lower Saxony, Germany",
      date: "Jan. 2023 - Mar. 2023",
      bullets: [
        "Designed Figma layouts for a manufacturing error-detection interface",
        "Built the primary interface used by the team to visualize AI model behavior"
      ]
    }
  ],
  projects: [
    {
      title: "End-to-End AI Digit Recognizer",
      stack: "Python, TensorFlow, Streamlit, GitHub",
      date: "Sep. 2025 - Jan. 2026",
      bullets: [
        "Trained a TensorFlow CNN achieving 98% accuracy on handwritten digit recognition",
        "Built and deployed a Streamlit web interface for real-time digit drawing and prediction",
        "Managed version control and deployment through GitHub"
      ]
    },
    {
      title: "AI Research Agent",
      stack: "Python, Streamlit, Llama 3.2",
      date: "Jan. 2026 - Mar. 2026",
      bullets: [
        "Built a local AI research agent using Llama 3.2 to summarize web content without cloud dependency",
        "Optimized inference speed by benchmarking model sizes, selecting a 3B-parameter variant for real-time performance on consumer hardware",
        "Implemented automated PDF export of research results for shareable output"
      ]
    }
  ],
  skills: {
    languages: ["Python", "C#", "TypeScript", "JavaScript", "SQL", "Java", "C++", "Bicep", "HTML/CSS", "YAML", "R", "PHP"],
    ai_data: ["Large Language Models (LLM)", "Generative AI", "Elasticsearch", "TensorFlow", "pandas", "NumPy", "Matplotlib"],
    cloud_infra: ["Azure DevOps", "Azure Key Vault", "Azure AI Foundry", "Docker", "CI/CD"],
    frameworks_tools: [".NET", "Vue.js", "Node.js", "Streamlit", "Git/GitHub", "GitHub Copilot", "Microsoft SQL Server (SSMS)", "Postman API", "Visual Studio", "VS Code", "Figma"],
    concepts: ["System Architecture", "API Development", "Agile Methodologies"]
  }
};