// Edit this file to update your portfolio. No other file needs to change.

export const profile = {
  name: "Nishant Khatiwada",
  roles: ["full-stack web apps", "REST APIs", "AI-powered tools", "secure payment flows"],
  intro:
    "I’m a MERN stack developer in Kathmandu, Nepal. I’m looking for a junior full-stack role where I can keep shipping real products.",
  email: "nishantkhatiwada6@gmail.com",
  github: "https://github.com/Nishant090",
  location: "Boudha, Kathmandu, Nepal",
  phone: "+977 9803866893", // your real number, or "" to hide it
  linkedin: "", // paste your LinkedIn URL to show it
  location: "Kathmandu, Nepal",
  // Put your PDF at public/resume.pdf
  resumeUrl: "/resume.pdf",
  resumeName: "Nishant-Resume.pdf",
  // Optional: create a free form at formspree.io and paste its URL here
  // (looks like https://formspree.io/f/xxxxxxx). Leave empty and the form
  // will open your email app with the message filled in instead.
  formEndpoint: "",
};

// To add a screenshot: put the image in public/projects/ and set
// image: "/projects/resume-analyzer.png". Without one, a colored cover is shown.
export const projects = [
  {
    title: "AI Resume Analyzer",
    summary:
      "A production-ready full-stack app that analyzes uploaded resumes with AI. It has a custom design system, 2 MB file uploads, manual retry that keeps the extracted text, and paginated analysis history.",
    tech: ["React", "Tailwind CSS v4", "Node.js", "MongoDB", "Hugging Face", "ImageKit"],
    live: "",
    repo: "https://github.com/Nishant090/ai-resume-analyzer",
    image: "",
  },
  {
    title: "Pizza Delivery App",
    summary:
      "Built from scratch with JWT auth and email verification, atomic MongoDB transactions, Razorpay payment verification, a pizza builder and cart merge logic. Backend on Render, frontend on Vercel.",
    tech: ["React", "Redux Toolkit", "Node.js", "MongoDB", "Razorpay", "node-cron", "Winston"],
    live: "https://pizza-delivery-full-stack-applicati.vercel.app/",
    repo: "https://github.com/Nishant090/Pizza-Delivery-Full-Stack-Application",
    image: "/public/pizza.png",
  },
  {
    title: "Sutra E-commerce",
    summary:
      "A storefront with separate admin and customer sides, role-based routing, and a layered Express backend with schema validation.",
    tech: ["React", "TypeScript", "Zustand", "Express 5", "Mongoose", "Zod"],
    live: "https://sutra-fe.vercel.app/",
    repo: "https://github.com/Nishant090/sutra-fe",
    image: "/public/sutra.png",
  },
  {
    title: "What’s Cooking",
    summary: "An AI recipe generator that turns the ingredients you have into a recipe you can cook.",
    tech: ["React", "AI"],
    live: "",
    repo: "https://github.com/Nishant090/Whats-Cooking",
    image: "/public/cooking.png",
  },
];

export const skills = [
  { group: "Frontend", items: ["React", "TypeScript", "Tailwind CSS", "Redux Toolkit", "Zustand", "react-hook-form"] },
  { group: "Backend", items: ["Node.js", "Express", "MongoDB", "Mongoose", "JWT auth", "Zod"] },
  { group: "Deploy and tools", items: ["Vercel", "Render", "Git and GitHub", "Razorpay"] },
];

export const about = {
  // Put a photo in public/ (for example public/me.jpg) and set it to "/me.jpg".
  // Leave "" to show a colored badge with your initial instead.
  photo: "/public/me.png",
  heading: "I turn ideas into working web products.",
  paragraphs: [
    "I’m Nishant Khatiwada, a MERN stack developer based in Kathmandu, Nepal. I enjoy the full journey of a product: planning the architecture, designing the interface, building the API and deploying it so real people can use it.",
    "My projects cover authentication, online payments, AI-powered features and admin dashboards. I care about clean structure, readable code and finishing what I start.",
    "I’m now looking for a junior full-stack role where I can learn from a team and contribute from my first week.",
  ],
  stats: [
    { value: "4", label: "Full-stack projects" },
    { value: "MERN", label: "Main stack" },
    { value: "2024", label: "BSc (Hons) graduate" },
  ],
  focus: [
    { title: "Frontend", text: "Responsive React interfaces with Tailwind CSS, state management and a clean component structure." },
    { title: "Backend and APIs", text: "Express and MongoDB services with JWT auth, validation and payment integration." },
    { title: "AI features", text: "Practical AI tools, such as a resume analyzer and a recipe generator." },
  ],
  currently: [
    "Looking for a junior full-stack developer role",
    "Learning AI and machine learning engineering",
    "Building and improving my portfolio projects",
  ],
  education: {
    degree: "BSc (Hons) Computer Science",
    school: "Herald College Kathmandu, University of Wolverhampton",
    years: "2021 to 2024",
  },
};