import { ASSETS } from "./assets";

export interface NavItem {
  label: string;
  href: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface ProjectItem {
  id: string;
  category: string;
  filterTags: string[];
  title: string;
  repoUrl: string;
  image: {
    src: string;
    alt: string;
  };
  description: string;
  technologies: string[];
  businessProblem: string;
  analyticalApproach: string;
  keyFindings: string[];
  codeLabel: string;
  codeSnippet: string;
}

export interface ExperienceItem {
  step: string;
  role: string;
  company: string;
  period: string;
  summary: string;
  highlights: string[];
}

export interface EducationItem {
  title: string;
  institution: string;
  type: "Education" | "Certification";
  details: string;
  badgeSrc?: string;
  badgeAlt?: string;
}

export const SITE_CONFIG = {
  name: "Harshitha Ittela",
  title: "Data Analyst",
  experienceYears: "3+ years",
  location: "Bengaluru, India",
  email: "harshi.ittela@gmail.com",
  linkedin: "https://www.linkedin.com/in/harshitha-ittela-3036241a4/",
  github: "https://github.com/hershy999",
  seo: {
    title: "Harshitha Ittela | Data Analyst Portfolio",
    description:
      "Data Analyst with 3+ years of experience in SQL, PostgreSQL, Python, Power BI, DAX, data validation, and KPI reporting. Based in Bengaluru, India.",
  },
};

export const NAV_ITEMS: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export const HERO_CONTENT = {
  eyebrow: "Data Analyst · Bengaluru, India",
  headlinePrefix: "Turning raw data into ",
  headlineAccent: "structured",
  headlineSuffix: " business clarity.",
  summary:
    "Data Analyst with 3+ years of experience across McKinsey & Company and Cognizant, specializing in SQL, PostgreSQL, Python, Power BI, data validation, and KPI reporting.",
  primaryCta: { label: "View Projects", href: "#projects" },
  secondaryCta: { label: "Get in Touch", href: "#contact" },
  coreChips: [
    { label: "SQL & PostgreSQL", tag: "Querying" },
    { label: "Python & pandas", tag: "Pipelines" },
    { label: "Power BI & DAX", tag: "BI Modeling" },
    { label: "KPI Reporting", tag: "Validation" },
  ],
  terminal: {
    filename: "analyst_profile.sql",
    status: "Verified",
    queryLines: [
      "SELECT analyst, focus_area, primary_stack",
      "FROM portfolio_metrics",
      "WHERE experience_years >= 3",
      "  AND location = 'Bengaluru, India';",
    ],
    outputRows: [
      { metric: "Experience", value: "3+ Years" },
      { metric: "BI & Reporting", value: "Power BI · Cognos · DAX" },
      { metric: "Data Stack", value: "SQL · PostgreSQL · Python" },
    ],
  },
};

export const ABOUT_CONTENT = {
  eyebrow: "About Me",
  heading: "Structured analysis backed by rigorous data validation.",
  paragraphs: [
    "I am a Data Analyst based in Bengaluru, India, with over three years of experience working with enterprise reporting, structured data workflows, and business intelligence.",
    "My background spans executive presentation and reporting at McKinsey & Company and process and data operations at Cognizant. Across both environments, I focused on accuracy, clean data modeling, and clear KPI communication.",
    "I build end-to-end analytical workflows—from cleaning and validating raw datasets in Python and PostgreSQL to designing Star Schema models, DAX measures, and decision-ready Power BI dashboards.",
  ],
  pillars: [
    {
      step: "01",
      title: "Data Cleaning & Validation",
      description:
        "Profiling raw datasets, standardizing schemas, and enforcing validation checks in Python, pandas, and PostgreSQL before reporting.",
    },
    {
      step: "02",
      title: "Relational Modeling & SQL",
      description:
        "Structuring Star Schema models, analytical CTEs, window functions, and reusable database views for consistent metric definitions.",
    },
    {
      step: "03",
      title: "BI & KPI Reporting",
      description:
        "Translating complex operational and commercial data into clear Power BI, DAX, Excel, and IBM Cognos reporting for stakeholders.",
    },
  ],
};

export const SKILLS_CONTENT = {
  eyebrow: "Technical Skills",
  heading: "Tools and methods I work with.",
  intro:
    "Focused on reliable data preparation, relational querying, and business intelligence reporting.",
  groups: [
    {
      category: "Databases & Querying",
      items: ["SQL", "PostgreSQL"],
    },
    {
      category: "Programming & Data Prep",
      items: ["Python", "pandas", "Data Cleaning", "Data Validation"],
    },
    {
      category: "BI & Visualization",
      items: ["Power BI", "Power Query", "DAX", "IBM Cognos"],
    },
    {
      category: "Spreadsheets & Reporting",
      items: ["Excel", "KPI Reporting"],
    },
  ] satisfies SkillGroup[],
};

export const PROJECTS_CONTENT = {
  eyebrow: "Featured Projects",
  heading: "Analytical case studies from raw data to dashboard.",
  intro:
    "End-to-end projects built from raw transactional and CRM datasets, documented in GitHub.",
  filters: ["All", "Power BI & DAX", "SQL & PostgreSQL", "Python"],
  items: [
    {
      id: "crm-pipeline",
      category: "Power BI · Star Schema · DAX",
      filterTags: ["All", "Power BI & DAX"],
      title: "B2B SaaS Sales Pipeline & Win/Loss Analysis",
      repoUrl: "https://github.com/hershy999/CRM-Project",
      image: ASSETS.projects.crmDashboard,
      description:
        "An executive Power BI dashboard designed to track B2B sales pipelines, revenue distribution, conversion funnel performance, and marketing ROI from raw CSV datasets.",
      technologies: [
        "Power BI",
        "Power Query (M)",
        "DAX",
        "Star Schema",
        "CSV",
      ],
      businessProblem:
        "Raw company pipeline and employee contact CSVs lacked standardized structure and consistent KPI definitions, making it difficult to track lead-to-active-deal conversion and marketing channel ROI.",
      analyticalApproach:
        "Transformed raw datasets in Power Query (M), modeled relationships using a Star Schema, authored explicit DAX measures (CALCULATE, KEEPFILTERS, COUNTROWS), and built an interactive dark-mode dashboard with global Contract Status slicers.",
      keyFindings: [
        "Centralized tracking of Total Revenue, Total Deals, Conversion Rate, and Total Contacts in an executive KPI strip.",
        "Multi-stage pipeline funnel tracking progression from Initial Leads to Total Deals and Active Deals.",
        "Segmented revenue performance by Industry, Sales Representative, and Company Size alongside campaign ROI scatter analysis.",
      ],
      codeLabel: "dax_measures.dax",
      codeSnippet: `Active Deals =
CALCULATE(
  COUNTROWS(Deals),
  KEEPFILTERS(Deals[Contract_Status] = "Active")
)`,
    },
    {
      id: "retail-margin",
      category: "PostgreSQL · Python · Power BI",
      filterTags: ["All", "Power BI & DAX", "SQL & PostgreSQL", "Python"],
      title: "Retail Margin and Discount Optimization",
      repoUrl:
        "https://github.com/hershy999/Retail-Margin-and-Discount-Optimization",
      image: ASSETS.projects.retailDashboard,
      description:
        "End-to-end retail analytics pipeline investigating how commercial discounting strategies impact profitability across 51,290 Global Superstore transactions (2011–2014).",
      technologies: [
        "PostgreSQL",
        "Python",
        "pandas",
        "mlxtend (Apriori)",
        "Power BI",
        "DAX",
      ],
      businessProblem:
        "Aggressive discounting is frequently used to accelerate top-line revenue, but unmonitored promotional tiers can severely erode profit margins or create operating losses.",
      analyticalApproach:
        "Built an automated Python cleaning and 12-assertion validation pipeline, loaded 51,290 records into PostgreSQL with 7 validation checks and analytical CTE/window views, ran Apriori Market Basket Analysis, and connected a 5-page Power BI What-If simulator.",
      keyFindings: [
        "Discount rates above 20% substantially degrade profit margins across categories.",
        "Discount rates >= 40% generated a -$771K net deficit across 10,138 orders.",
        "The Tables sub-category recorded a -8.46% profit margin driven by a 29.07% average discount rate.",
        "Apriori association rules identified high-margin consumable bundles to protect blended margins.",
      ],
      codeLabel: "margin_views.sql",
      codeSnippet: `SELECT discount_tier,
       COUNT(*) AS order_lines,
       ROUND(SUM(profit), 2) AS net_profit
FROM vw_discount_margin_summary
GROUP BY discount_tier;`,
    },
  ] satisfies ProjectItem[],
};

export const EXPERIENCE_CONTENT = {
  eyebrow: "Professional Experience",
  heading: "3+ years in reporting and data operations.",
  intro:
    "Experience across global consulting and technology services delivering accurate reporting and validated datasets.",
  items: [
    {
      step: "01",
      role: "Presentation & Reporting Specialist",
      company: "McKinsey & Company",
      period: "Aug 2023 – May 2025",
      summary:
        "Delivered structured reporting, analytical visuals, and executive-ready presentations supporting consulting engagements.",
      highlights: [
        "Prepared and formatted data-driven reports and executive deliverables with strict attention to numerical accuracy.",
        "Collaborated with consulting teams to translate analytical outputs into clear visual hierarchies and KPI summaries.",
        "Maintained quality and consistency checks across recurring reporting deliverables.",
      ],
    },
    {
      step: "02",
      role: "Process & Data Executive",
      company: "Cognizant",
      period: "Jan 2021 – May 2022",
      summary:
        "Managed operational data workflows, validation checks, and structured reporting processes.",
      highlights: [
        "Executed routine data cleaning, verification, and validation to ensure downstream reporting integrity.",
        "Tracked operational metrics and maintained structured datasets using Excel and enterprise reporting tools.",
        "Supported process documentation and timely delivery of recurring status and KPI reports.",
      ],
    },
  ] satisfies ExperienceItem[],
};

export const EDUCATION_CONTENT: {
  eyebrow: string;
  heading: string;
  items: EducationItem[];
} = {
  eyebrow: "Education & Certifications",
  heading: "Academic foundation and specialized credentials.",
  items: [
    {
      title: "B.E. Computer Science Engineering",
      institution: "Nagarjuna College of Engineering and Technology",
      type: "Education",
      details:
        "Undergraduate engineering degree building a foundation in programming, databases, and structured problem solving.",
    },
    {
      title: "IBM Data Analyst Professional Certificate",
      institution: "IBM",
      type: "Certification",
      details:
        "Comprehensive training in Python, pandas, SQL, Excel, data visualization, IBM Cognos, and end-to-end data analysis workflows.",
      badgeSrc: ASSETS.certifications.ibmDataAnalyst.src,
      badgeAlt: ASSETS.certifications.ibmDataAnalyst.alt,
    },
  ],
};

export const CONTACT_CONTENT = {
  eyebrow: "Contact",
  heading: "Open to Data Analyst opportunities.",
  intro:
    "Based in Bengaluru, India. Feel free to reach out via email or connect on LinkedIn and GitHub.",
  formFilename: "contact_message.py",
  formNote: "Opens your default email client or copies a formatted message.",
};
