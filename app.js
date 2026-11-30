// app.js

// 1. Simple data model (your CV data)
const profileData = {
  name: "Zain Mayoof",
  title: "Full-Stack Software Engineer",
  summary:
    "I am a Full-Stack Software Engineer and final-year Computer Science student at the American University of Bahrain with professional experience at CERN. My background spans full-stack development, database systems, IT infrastructure, artificial intelligence, and embedded systems. I am passionate about developing innovative, practical solutions that address real-world challenges.",
  location: "Bahrain",
  email: "zainaqeelmayoof@gmail.com",
  phone: "+973 39404492",
  linkedin: "https://www.linkedin.com/in/zainmayoof/",
  github: "https://github.com/ZainMayoof",
  skills: [
    "Python", "JavaScript", "Java", "C++", "SQL", "Bash", "Swift", "HTML", "CSS",
    "FastAPI", "React", ".NET", "MATLAB", "Power BI", "OutSystems", "Docker",
    "AWS", "Git", "Figma", "Jira", "PostgreSQL", "TimescaleDB", "MySQL",
    "SQLAlchemy", "Vue.js", "REST APIs", "PHP", "Raspberry Pi", "ESP32", "Arduino",
  ],
  experience: [
    {
      role: "Full-Stack Software Engineer Intern",
      company: "CERN",
      period: "Geneva, Switzerland | August 2025 – August 2026",
      description:
        "Built and maintained a database-backed monitoring system for the CMS MTD DAQ using PostgreSQL, TimescaleDB, SQLAlchemy, and REST APIs. Delivered 8+ monitoring and diagnostic features for real-time and historical operations. Developed Vue.js monitoring interfaces that eliminated reliance on command-line tools and manual file inspection for the supported diagnostics.",
    },
    {
      role: "IT Infrastructure Trainee",
      company: "Al Salam Bank",
      period: "Bahrain | June 2025 – July 2025",
      description:
        "Shadowed the IT infrastructure team during core banking system maintenance, system upgrades, and disaster recovery testing. Gained experience with Nmap, UFW, Ansible, AWS, Splunk, SD-WAN, and SD-Access.",
    },
    {
      role: "IT Specialist",
      company: "Youth Connect",
      period: "Bahrain | January 2025 – June 2025",
      description:
        "Designed and developed the official Youth Connect website with a modern UI/UX. Managed live IT operations and provided technical support during TechMUN events.",
    },
    {
      role: "Product Developer",
      company: "FARZ",
      period: "Bahrain | November 2023 – May 2024",
      description:
        "Developed an AI-powered recycling bin that detected and sorted waste with 95% accuracy using YOLO, Raspberry Pi, Python, motors, and sensors. Won the Product of the Year award from INJAZ Bahrain and the Best Financial Performance award from BBK.",
    },
  ],
  projects: [
    {
      name: "Centralized Customer Information & Relationship Mapping System",
      context: "University Project for GIG Gulf",
      techStack: ["MySQL", "PHP", "JavaScript", "HTML", "CSS", "AMPPS"],
      description:
        "Developed a normalized MySQL database in 3NF with eight tables, triggers, and SQL views for customer and policy tracking. Built a web interface for real-time search and data entry.",
    },
    {
      name: "Interactive LED Matrix Display",
      context: "MIT — Advanced Level Workshop",
      techStack: ["Arduino MEGA", "C++", "MPR121", "I2C"],
      description:
        "Engineered a 6×6 interactive LED matrix display using MPR121 capacitive sensors and I2C communication. Won the People's Choice award and was interviewed on Bahrain Live TV.",
      link: "https://github.com/ZainMayoof/Interactive-Led-Matrix",
    },
    {
      name: "Smart Kick Game",
      context: "MIT — Wearable Technology Workshop",
      techStack: ["Arduino UNO", "C++", "MPU6050", "NEMA 17", "L298N"],
      description:
        "Developed a hand motion-controlled game integrating motion sensors, stepper motors, and motor drivers. Won the Best Technical Design award.",
      link: "https://github.com/ZainMayoof/SmartKick",
    },
    {
      name: "IoT Intrusion Detection System",
      techStack: ["MATLAB", "Python", "Machine Learning"],
      description:
        "Developed a machine learning-based intrusion detection system for IoT security, processing over one million records and achieving 99.997% accuracy using tree-based models.",
    },
  ],
  education: [
    {
      school: "American University of Bahrain",
      period: "2022 – Expected 2027",
      description:
        "Bachelor of Science in Computer Science, College of Engineering & Computing. Peer Tutor, President of the Philosophy Club, and Vice Chair of the IEEE Club.",
    },
    {
      school: "Modern Knowledge School",
      period: "2018–2022",
      description: "GPA: 4.00. Honor Roll.",
    },
  ],
  certifications: [
    { name: "Docker and Kubernetes Fundamentals", issuer: "Pluralsight", year: 2025 },
    { name: "PL-400 Power Platform Developer Associate", issuer: "Microsoft", year: 2024 },
    { name: "AWS Pentesting", issuer: "EC-Council", year: 2024 },
  ],
  achievements: [
    "Product of the Year — INJAZ Bahrain",
    "Best Financial Performance — BBK",
    "People's Choice Award — MIT Advanced Level Workshop",
    "Best Technical Design Award — MIT Wearable Technology Workshop",
    "Featured on Bahrain Live TV",
    "Honor Roll — Modern Knowledge School",
  ],
};

// 2. Reference to the main app container
const app = document.getElementById("app");

// 3. Utility: render different views based on the route
function renderHome() {
 app.innerHTML = `
  <section class="section">
   <h1>Hi, I'm <span class="highlight">${profileData.name}</span></h1>
   <h2>${profileData.title}</h2>
   <p>${profileData.summary}</p>
   <p><strong>Location:</strong> ${profileData.location}</p>
   <p>
      <strong>Email:</strong> <a href="mailto:${profileData.email}">${profileData.email}</a>
     </p>
     <p>
      <strong>LinkedIn:</strong> <a href="${profileData.linkedin}" target="_blank">${profileData.linkedin}</a><br/>
      <strong>GitHub:</strong> <a href="${profileData.github}" target="_blank">${profileData.github}</a>
     </p>
    </section>
  `;
}

function renderAbout() {
  app.innerHTML = `
    <section class="section">
     <h1>About Me</h1>
     <p>${profileData.summary}</p>
     <h2>Core Skills</h2>
     <div>
      ${profileData.skills
       .map(skill => `<span class="tag">${skill}</span>`)
       .join("")}
     </div>
     <h2>Education</h2>
     ${profileData.education
      .map(
       edu => `
       <div class="card">
        <h3>${edu.school}</h3>
        <p><em>${edu.period}</em></p>
        <p>${edu.description}</p>
       </div>
       `
      )
      .join("")}
     <h2>Certifications</h2>
     <ul>
      ${profileData.certifications
       .map(cert => `<li>${cert.name} — ${cert.issuer}, ${cert.year}</li>`)
       .join("")}
     </ul>
     <h2>Achievements</h2>
     <ul>
      ${profileData.achievements.map(award => `<li>${award}</li>`).join("")}
     </ul>
    </section>
  `;
}

function renderExperience() {
 app.innerHTML = `
   <section class="section">
    <h1>Experience</h1>
    ${profileData.experience
     .map(
       exp => `
       <div class="card">
        <h2>${exp.role} @ ${exp.company}</h2>
        <p><em>${exp.period}</em></p>
        <p>${exp.description}</p>
       </div>
     `
     )
     .join("")}
   </section>
 `;
}

function renderProjects() {
  app.innerHTML = `
    <section class="section">
     <h1>Projects</h1>
     ${profileData.projects
      .map(
        proj => `
        <div class="card">
         <h2>${proj.name}</h2>
         ${proj.context ? `<p><em>${proj.context}</em></p>` : ""}
         <p>${proj.description}</p>
         <p>
           ${proj.techStack
            .map(t => `<span class="tag">${t}</span>`)
            .join("")}
         </p>
         ${
           proj.link
            ? `<p><a href="${proj.link}" target="_blank">View Project</a></p>`
            : ""
         }
        </div>
      `
      )
      .join("")}
    </section>
  `;
}

function renderContact() {
 app.innerHTML = `
  <section class="section">
   <h1>Contact Me</h1>
   <p><strong>Email:</strong> <a href="mailto:${profileData.email}">${profileData.email}</a></p>
   <p><strong>Phone:</strong> <a href="tel:${profileData.phone.replaceAll(" ", "")}">${profileData.phone}</a></p>
   <p><a href="${profileData.linkedin}" target="_blank">LinkedIn</a> · <a href="${profileData.github}" target="_blank">GitHub</a></p>
   <p>If you would like to get in touch, please fill out this (demo) form.</p>
   <form onsubmit="handleContactSubmit(event)">
    <label for="name">Name</label>
    <input id="name" name="name" required />

    <label for="email">Email</label>
    <input id="email" name="email" type="email" required />

    <label for="message">Message</label>
    <textarea id="message" name="message" rows="4" required></textarea>
        <button type="submit">Send</button>
       </form>
      </section>
    `;
}

// 4. Handle contact form (demo only)
function handleContactSubmit(event) {
  event.preventDefault();
  alert("Thank you! This is a demo form. In a real app, this would send an email.");
  event.target.reset();
}

// 5. Router: choose which view to render based on location.hash
function router() {
 const hash = window.location.hash || "#home";

    switch (hash) {
      case "#home":
       renderHome();
       break;
      case "#about":
       renderAbout();
       break;
      case "#experience":
       renderExperience();
       break;
      case "#projects":
       renderProjects();
       break;
      case "#contact":
       renderContact();
       break;
      default:
       renderHome();
    }
}

// 6. Listen to hash changes & initial load
window.addEventListener("hashchange", router);
window.addEventListener("load", () => {
 // Set current year in footer
 document.getElementById("year").textContent = new Date().getFullYear();
 router(); // initial render
});
