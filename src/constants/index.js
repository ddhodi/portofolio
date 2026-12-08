// project import
import project1 from "../assets/img/porto/adcom.png";
import project2 from "../assets/img/porto/hima.png";
import project3 from "../assets/img/porto/karir.png";
import project4 from "../assets/img/porto/kraton-pos.png";
import project5 from "../assets/img/porto/kraton-dev.png";

// import skills
import skills1 from "../assets/img/skills/HTML.png";
import skills2 from "../assets/img/skills/Css.png";
import skills3 from "../assets/img/skills/Javascript.png";
import skills4 from "../assets/img/skills/Vuejs.png";
import skills5 from "../assets/img/skills/Reactjs.png";
import skills6 from "../assets/img/skills/Tailwind.png";

export const ABOUT_LEAD = `Front-end developer who turns real business problems into working products.`;

export const ABOUT_TEXT = `I've built and shipped a mobile POS app that a local store owner now uses daily, replacing a paid subscription tool, along with responsive web platforms using React.js, Vue.js, and Tailwind CSS for real clients. I focus on clean component architecture, offline-first design, and interfaces people actually enjoy using.`;

export const PROJECTS = [
  {
    title: "Website Profile UKM Adcom",
    image: project1,
    description:
      "development of a profile website as an introduction to UKM ADCOM in a digital profile.",
    overview:
      "A profile website for UKM Adcom, a campus student business unit, giving it a proper digital front door instead of relying on word of mouth alone.",
    problem:
      "UKM Adcom had no online profile of its own — anyone wanting to know what the unit does had to ask around in person.",
    solution:
      "Built a single-page profile site with Vue.js and Tailwind CSS covering who the unit is and what it offers, deployed and publicly reachable.",
    technologies: ["Vue.js", "Tailwind CSS"],
    link: "https://adcom-stmikikmi.netlify.app/",
  },
  {
    title: "UKM Website Profile",
    image: project2,
    description:
      "development of a profile website as a digital introduction for HIMA Informatika (Himatif).",
    overview:
      "A profile website for HIMA Informatika (Himatif), the informatics student association, built on the same pattern as the Adcom site.",
    problem:
      "Himatif needed the same kind of digital introduction as other campus units, but had no site of its own yet.",
    solution:
      "Reused the profile-site approach (Vue.js + Tailwind CSS) and adapted the content and branding to Himatif specifically.",
    technologies: ["Vue.js", "Tailwind CSS"],
    link: "https://himatif-stmik.netlify.app/",
  },
  {
    title: "Karir Cirebon",
    image: project3,
    description:
      "website project developed for job search.",
    overview:
      "A static job-listing website aimed at people looking for work in and around Cirebon.",
    problem:
      "Local job seekers needed a simple place to browse open positions without digging through scattered social media posts.",
    solution:
      "Built a lightweight Bootstrap site listing job postings in a clear, scannable layout.",
    technologies: ["Bootstrap"],
    link: "https://ddhodi.github.io/karircirebon.github.io/",
  },
  {
    title: "KratonTech POS",
    image: project4,
    description:
      "KratonTech POS intuitive mobile Point of Sale system designed to streamline sales, track inventory, and grow your MSME effortlessly.",
    overview:
      "A mobile point-of-sale app for small Indonesian businesses (MSMEs), now used daily by a real store owner in place of a paid subscription POS tool.",
    problem:
      "The store owner was paying an ongoing subscription for a POS tool just to record sales and track stock — overkill and an added cost for a small shop.",
    solution:
      "Built a React Native app with local SQLite storage so it keeps working without a connection, plus Google OAuth for sign-in, covering sales and inventory tracking end to end.",
    technologies: ["React Native", "SQLite", "Google OAuth"],
    link: "https://drive.google.com/file/d/11NqpEu_qYXkSy0KgPKO4qEUqKZf93RPr/view?usp=sharing",
  },
  {
  title: "Website KratonTech",
  image: project5,
  description:
    "Company profile website for KratonTech showcasing IT services and freelance capabilities.",
  overview:
    "A digital portfolio and company profile website built with friends to present KratonTech's IT services, completed work, and contact channels to potential clients.",
  problem:
    "Clients and prospects lacked a centralized online reference showing KratonTech's IT service offerings, capabilities, and credibility beyond direct referrals.",
  solution:
    "Designed and built a responsive web profile using React.js and Tailwind CSS to clearly present services, portfolio highlights, and inquiry options, then deployed it publicly.",
  technologies: ["React.js", "Tailwind CSS"],
  link: "https://kratontech.my.id/",
  },
];

export const SKILLS = [
  {
    title: "HTML",
    image: skills1,
  },
  {
    title: "CSS",
    image: skills2,
  },
  {
    title: "JavaScript",
    image: skills3,
  },
  {
    title: "Vue.js",
    image: skills4,
  },
  {
    title: "React.js",
    image: skills5,
  },
  {
    title: "Tailwind CSS",
    image: skills6,
  },
];

export const CURRENT_FOCUS = `Expanding into React Native and mobile development, while staying hands-on with every project I take on.`;