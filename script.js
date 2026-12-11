/* ==========================================================================
   Meyyarasu R — Interactive Portfolio, Resume Editor & Multi-Page PDF Export
   ========================================================================== */

(() => {
  "use strict";

  const STORAGE_KEY = "meyyarasu_portfolio_resume_v1";

  const SECTION_META = {
    about: { label: "About", kicker: "Introduction", title: "About Me" },
    education: { label: "Education", kicker: "Academic Background", title: "Education" },
    skills: { label: "Skills", kicker: "Capabilities", title: "Technical Skills" },
    projects: { label: "Projects", kicker: "Engineering & IoT", title: "Projects" },
    experience: { label: "Experience", kicker: "Internship", title: "Experience" },
    certifications: { label: "Certifications", kicker: "Learning & Credentials", title: "Certifications" },
    leadership: { label: "Leadership", kicker: "Campus & Sports", title: "Leadership & Activities" },
    contact: { label: "Contact", kicker: "Get In Touch", title: "Contact" }
  };

  function uid() {
    return "id_" + Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-4);
  }

  function createDefaultState() {
    return {
      personal: {
        brandName: "MEYYARASU",
        fullName: "MEYYARASU R",
        role: "Computer Science & Business Systems Student",
        tagline: "\"Building technology-driven solutions through programming, creativity and problem-solving.\"",
        photo: ""
      },
      about:
        "Motivated Computer Science and Business Systems undergraduate at Thiagarajar College of Engineering with a strong interest in software development, web technologies, artificial intelligence and problem-solving.\n\nInterested in developing practical technology solutions through academic projects, programming and collaborative activities.",
      education: [
        {
          id: uid(),
          institution: "Thiagarajar College of Engineering, Madurai",
          degree: "B.Tech – Computer Science and Business Systems",
          duration: "2024–2028",
          details: "CGPA: 8.36"
        },
        {
          id: uid(),
          institution: "Kingston Matriculation Higher Secondary School",
          degree: "Higher Secondary & Secondary Education",
          duration: "",
          details: "Class XII: 96%\nClass X: 96.8%"
        }
      ],
      skills: [
        {
          id: uid(),
          category: "Programming Languages",
          items: ["C", "C++", "Java", "JavaScript"]
        },
        {
          id: uid(),
          category: "Web Technologies",
          items: ["HTML5", "CSS3", "Responsive Web Design"]
        },
        {
          id: uid(),
          category: "Other Skills",
          items: ["Problem Solving", "Teamwork", "Communication", "Event Management"]
        }
      ],
      projects: [
        {
          id: uid(),
          title: "Event-Triggered Smart Rodent Deterrent Harness System",
          description:
            "Academic engineering project focused on an event-triggered smart rodent deterrent harness system.",
          technologies: "",
          image: "",
          github: ""
        },
        {
          id: uid(),
          title: "Illegal Tree Logging Detection System",
          description:
            "IoT-based system for detecting illegal tree logging activities. Designed Telegram bot notifications to alert authorities about suspicious activities.",
          technologies: "ESP32, Sound Sensor, SW-420 Vibration Sensor, MPU6050 Accelerometer, Telegram Bot",
          image: "",
          github: ""
        }
      ],
      experience: [
        {
          id: uid(),
          company: "Korex Computer Technique",
          role: "Student Intern",
          duration: "2 Weeks",
          domain: "Web Development",
          technologies: "Web Development",
          description: "Completed a 2-week student internship in the Web Development domain."
        }
      ],
      certifications: [
        {
          id: uid(),
          name: "Web Development",
          organization: "Infosys Springboard",
          date: "",
          link: ""
        },
        {
          id: uid(),
          name: "HTML",
          organization: "Infosys Springboard",
          date: "",
          link: ""
        },
        {
          id: uid(),
          name: "CSS",
          organization: "Infosys Springboard",
          date: "",
          link: ""
        },
        {
          id: uid(),
          name: "JavaScript",
          organization: "Infosys Springboard",
          date: "",
          link: ""
        }
      ],
      leadership: [
        {
          id: uid(),
          category: "Leadership",
          title: "Joint Treasurer – IEEE Computational Intelligence Society",
          items: [
            "Participated in organizing AI and computational intelligence-related technical events.",
            "Coordinated student participation and chapter activities.",
            "Involved in technical event planning and management."
          ]
        },
        {
          id: uid(),
          category: "Sports",
          title: "Goalkeeper – College Handball Team",
          items: []
        }
      ],
      contact: {
        email: "meyy962@gmail.com",
        phone: "+91 8300967019",
        location: "Tiruvannamalai, Tamil Nadu, India",
        github: "https://github.com/meyy962",
        linkedin: "https://www.linkedin.com/in/meyyarasu-r-0455a2417/",
        portfolio: ""
      },
      layout: {
        sectionOrder: [
          "about",
          "education",
          "skills",
          "projects",
          "experience",
          "certifications",
          "leadership",
          "contact"
        ],
        hiddenSections: []
      }
    };
  }

  function normalizeState(raw) {
    const def = createDefaultState();
    const validOrder = def.layout.sectionOrder;
    const savedOrder = Array.isArray(raw?.layout?.sectionOrder)
      ? raw.layout.sectionOrder.filter((k) => validOrder.includes(k))
      : [];
    validOrder.forEach((k) => {
      if (!savedOrder.includes(k)) savedOrder.push(k);
    });

    return {
      personal: { ...def.personal, ...(raw?.personal || {}) },
      about: typeof raw?.about === "string" ? raw.about : def.about,
      education: Array.isArray(raw?.education) ? raw.education : def.education,
      skills: Array.isArray(raw?.skills) ? raw.skills : def.skills,
      projects: Array.isArray(raw?.projects) ? raw.projects : def.projects,
      experience: Array.isArray(raw?.experience) ? raw.experience : def.experience,
      certifications: Array.isArray(raw?.certifications) ? raw.certifications : def.certifications,
      leadership: Array.isArray(raw?.leadership) ? raw.leadership : def.leadership,
      contact: { ...def.contact, ...(raw?.contact || {}) },
      layout: {
        sectionOrder: savedOrder,
        hiddenSections: Array.isArray(raw?.layout?.hiddenSections) ? raw.layout.hiddenSections : []
      }
    };
  }

  function loadState() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return createDefaultState();
      return normalizeState(JSON.parse(saved));
    } catch {
      return createDefaultState();
    }
  }

  let state = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      const now = new Date();
      const time = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
      dom.saveStatusLabel.textContent = `Auto-saved locally (${time})`;
    } catch {
      dom.saveStatusLabel.textContent = "Storage limit reached";
      showToast("Browser storage is full. Consider using smaller images.", "error");
    }
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function sanitizeUrl(url) {
    const val = (url || "").trim();
    if (!val) return "";
    return /^https?:\/\//i.test(val) ? val : `https://${val}`;
  }

  function getInitials(name) {
    const parts = (name || "MR").trim().split(/\s+/).filter(Boolean);
    if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
    return (parts[0] || "MR").slice(0, 2).toUpperCase();
  }

  const dom = {
    siteHeader: document.getElementById("siteHeader"),
    navLogo: document.getElementById("navLogo"),
    navLinks: document.getElementById("navLinks"),
    navToggle: document.getElementById("navToggle"),

    heroName: document.getElementById("heroName"),
    heroRole: document.getElementById("heroRole"),
    heroTagline: document.getElementById("heroTagline"),
    heroSocials: document.getElementById("heroSocials"),
    heroPhotoImg: document.getElementById("heroPhotoImg"),
    heroPhotoFallback: document.getElementById("heroPhotoFallback"),
    heroPhotoInput: document.getElementById("heroPhotoInput"),
    btnHeroRemovePhoto: document.getElementById("btnHeroRemovePhoto"),

    dynamicSectionsRoot: document.getElementById("dynamicSectionsRoot"),
    footerCopy: document.getElementById("footerCopy"),
    btnBackToTop: document.getElementById("btnBackToTop"),

    projectModal: document.getElementById("projectModal"),
    projectModalTitle: document.getElementById("projectModalTitle"),
    projectModalBody: document.getElementById("projectModalBody"),
    projectModalFooter: document.getElementById("projectModalFooter"),

    editorOverlay: document.getElementById("editorOverlay"),
    saveStatusLabel: document.getElementById("saveStatusLabel"),
    drawerPhotoImg: document.getElementById("drawerPhotoImg"),
    drawerPhotoFallback: document.getElementById("drawerPhotoFallback"),
    drawerPhotoInput: document.getElementById("drawerPhotoInput"),
    btnDrawerRemovePhoto: document.getElementById("btnDrawerRemovePhoto"),

    edEducationList: document.getElementById("edEducationList"),
    edSkillsList: document.getElementById("edSkillsList"),
    edProjectsList: document.getElementById("edProjectsList"),
    edExperienceList: document.getElementById("edExperienceList"),
    edCertificationsList: document.getElementById("edCertificationsList"),
    edLeadershipList: document.getElementById("edLeadershipList"),
    edSectionOrderList: document.getElementById("edSectionOrderList"),

    confirmModal: document.getElementById("confirmModal"),
    confirmTitle: document.getElementById("confirmTitle"),
    confirmMessage: document.getElementById("confirmMessage"),
    confirmFooter: document.getElementById("confirmFooter"),
    toastContainer: document.getElementById("toastContainer")
  };

  function showToast(msg, type = "info") {
    const el = document.createElement("div");
    el.className = `toast ${type}`;
    el.textContent = msg;
    dom.toastContainer.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transition = "opacity 0.2s ease";
      setTimeout(() => el.remove(), 220);
    }, 2600);
  }

  /* ========================================================================
     Full-Page Portfolio Rendering
     ======================================================================== */
  function renderHeroAndNav() {
    const { personal, contact, layout } = state;
    dom.navLogo.textContent = personal.brandName || "MEYYARASU";
    dom.heroName.textContent = personal.fullName || "MEYYARASU R";
    dom.heroRole.textContent = personal.role || "";
    dom.heroTagline.textContent = personal.tagline || "";
    dom.footerCopy.textContent = `© ${new Date().getFullYear()} ${personal.fullName || "Meyyarasu R"}. Personal Portfolio & Interactive Resume.`;

    const initials = getInitials(personal.fullName);
    dom.heroPhotoFallback.textContent = initials;
    dom.drawerPhotoFallback.textContent = initials;

    if (personal.photo) {
      dom.heroPhotoImg.src = personal.photo;
      dom.heroPhotoImg.hidden = false;
      dom.heroPhotoFallback.hidden = true;
      dom.btnHeroRemovePhoto.hidden = false;

      dom.drawerPhotoImg.src = personal.photo;
      dom.drawerPhotoImg.hidden = false;
      dom.drawerPhotoFallback.hidden = true;
      dom.btnDrawerRemovePhoto.hidden = false;
    } else {
      dom.heroPhotoImg.removeAttribute("src");
      dom.heroPhotoImg.hidden = true;
      dom.heroPhotoFallback.hidden = false;
      dom.btnHeroRemovePhoto.hidden = true;

      dom.drawerPhotoImg.removeAttribute("src");
      dom.drawerPhotoImg.hidden = true;
      dom.drawerPhotoFallback.hidden = false;
      dom.btnDrawerRemovePhoto.hidden = true;
    }

    // Social icon links
    const socials = [];
    if (contact.github.trim()) {
      socials.push(`
        <a class="social-pill" href="${escapeHtml(sanitizeUrl(contact.github))}" target="_blank" rel="noopener noreferrer" aria-label="GitHub Profile">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55v-2.1c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a10.98 10.98 0 015.78 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.24 2.75.12 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .3.21.66.79.55A11.51 11.51 0 0023.5 12C23.5 5.65 18.35.5 12 .5z"/>
          </svg>
          <span>GitHub</span>
        </a>
      `);
    }
    if (contact.linkedin.trim()) {
      socials.push(`
        <a class="social-pill" href="${escapeHtml(sanitizeUrl(contact.linkedin))}" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn Profile">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14zm-11 7H5v9h3v-9zm-1.5-4.3A1.75 1.75 0 106.5 9a1.75 1.75 0 000-3.3zM19 13.4c0-2.6-1.4-3.8-3.3-3.8-1.5 0-2.2.8-2.6 1.4V10h-3v9h3v-4.9c0-1.3.2-2.5 1.8-2.5 1.6 0 1.6 1.5 1.6 2.6V19h3v-5.6z"/>
          </svg>
          <span>LinkedIn</span>
        </a>
      `);
    }
    if (contact.portfolio.trim()) {
      socials.push(`
        <a class="social-pill" href="${escapeHtml(sanitizeUrl(contact.portfolio))}" target="_blank" rel="noopener noreferrer">
          <span>Portfolio</span>
        </a>
      `);
    }
    dom.heroSocials.innerHTML = socials.join("");

    // Hide/show top nav links matching hidden sections
    const hiddenSet = new Set(layout.hiddenSections);
    dom.navLinks.querySelectorAll("a").forEach((link) => {
      const targetId = link.getAttribute("href").replace("#", "");
      if (targetId === "home") return;
      link.parentElement.hidden = hiddenSet.has(targetId);
    });
  }

  function renderPortfolioSections() {
    const { sectionOrder, hiddenSections } = state.layout;
    const hiddenSet = new Set(hiddenSections);
    const bgCycle = ["bg-white", "bg-cream", "bg-light"];

    const builders = {
      about: () => {
        const paragraphs = (state.about || "")
          .split(/\n\s*\n/)
          .map((p) => p.trim())
          .filter(Boolean);
        return `
          <div class="about-card reveal">
            <div class="about-paragraphs">
              ${
                paragraphs.length
                  ? paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join("")
                  : "<p>Add your introduction inside Edit Resume.</p>"
              }
            </div>
          </div>
        `;
      },

      education: () => {
        if (!state.education.length) return `<p>No education entries added yet.</p>`;
        return `
          <div class="timeline">
            ${state.education
              .map((edu) => {
                const detailLines = (edu.details || "")
                  .split(/\r?\n/)
                  .map((l) => l.trim())
                  .filter(Boolean);
                return `
                  <article class="timeline-item reveal">
                    <span class="timeline-dot" aria-hidden="true"></span>
                    <div class="timeline-top">
                      <h3 class="timeline-institution">${escapeHtml(edu.institution || "Institution")}</h3>
                      ${edu.duration ? `<span class="badge-pill">${escapeHtml(edu.duration)}</span>` : ""}
                    </div>
                    ${edu.degree ? `<div class="timeline-degree">${escapeHtml(edu.degree)}</div>` : ""}
                    ${
                      detailLines.length
                        ? `<div class="timeline-scores">${detailLines
                            .map((line) => `<span class="score-chip">${escapeHtml(line)}</span>`)
                            .join("")}</div>`
                        : ""
                    }
                  </article>
                `;
              })
              .join("")}
          </div>
        `;
      },

      skills: () => {
        if (!state.skills.length) return `<p>No skill categories added yet.</p>`;
        return `
          <div class="skills-grid">
            ${state.skills
              .map(
                (cat) => `
                <article class="skill-card reveal">
                  <h3 class="skill-card-title">
                    <span class="skill-card-dot" aria-hidden="true"></span>
                    <span>${escapeHtml(cat.category || "Skills")}</span>
                  </h3>
                  <div class="skill-tags-wrap">
                    ${
                      (cat.items || []).length
                        ? cat.items.map((item) => `<span class="skill-pill">${escapeHtml(item)}</span>`).join("")
                        : `<span class="field-note">No skills added yet</span>`
                    }
                  </div>
                </article>
              `
              )
              .join("")}
          </div>
        `;
      },

      projects: () => {
        if (!state.projects.length) return `<p>No projects added yet.</p>`;
        return `
          <div class="projects-grid">
            ${state.projects
              .map((proj, idx) => {
                const techList = (proj.technologies || "")
                  .split(",")
                  .map((t) => t.trim())
                  .filter(Boolean);
                return `
                  <article class="project-card reveal">
                    <div class="project-media">
                      ${
                        proj.image
                          ? `<img src="${proj.image}" alt="${escapeHtml(proj.title || "Project")} preview" />`
                          : `<div class="project-media-placeholder">
                              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
                                <rect x="3" y="4" width="18" height="16" rx="3" />
                                <path d="M3 16l5-5 4 4 3-3 6 5" stroke-linecap="round" stroke-linejoin="round" />
                              </svg>
                              <span>${escapeHtml(proj.title || "Project Preview")}</span>
                            </div>`
                      }
                    </div>
                    <div class="project-body">
                      <h3 class="project-title">${escapeHtml(proj.title || "Untitled Project")}</h3>
                      <p class="project-desc">${escapeHtml(proj.description || "Add a project description in Edit Resume.")}</p>
                      ${
                        techList.length
                          ? `<div class="project-tech-list">${techList
                              .map((t) => `<span class="tech-tag">${escapeHtml(t)}</span>`)
                              .join("")}</div>`
                          : ""
                      }
                      <div class="project-actions">
                        <button type="button" class="btn btn-outline btn-sm" data-view-project="${idx}">View Details</button>
                        ${
                          proj.github && proj.github.trim()
                            ? `<a href="${escapeHtml(sanitizeUrl(proj.github))}" target="_blank" rel="noopener noreferrer" class="cert-link">GitHub Repo &rarr;</a>`
                            : `<span class="field-note">Academic / Personal Project</span>`
                        }
                      </div>
                    </div>
                  </article>
                `;
              })
              .join("")}
          </div>
        `;
      },

      experience: () => {
        if (!state.experience.length) return `<p>No experience entries added yet.</p>`;
        return `
          <div class="cards-stack">
            ${state.experience
              .map(
                (exp) => `
                <article class="experience-card reveal">
                  <div class="exp-header">
                    <div>
                      <h3 class="exp-company">${escapeHtml(exp.company || "Organization")}</h3>
                      <div class="exp-role">${escapeHtml(exp.role || "")}</div>
                    </div>
                    <div class="exp-meta">
                      ${exp.duration ? `<span class="badge-pill">${escapeHtml(exp.duration)}</span>` : ""}
                      ${exp.domain ? `<span class="badge-pill purple">${escapeHtml(exp.domain)}</span>` : ""}
                    </div>
                  </div>
                  ${exp.description ? `<p class="exp-desc">${escapeHtml(exp.description)}</p>` : ""}
                  ${
                    exp.technologies && exp.technologies.trim()
                      ? `<div class="project-tech-list" style="margin-top:14px;margin-bottom:0;">
                          ${exp.technologies
                            .split(",")
                            .map((t) => t.trim())
                            .filter(Boolean)
                            .map((t) => `<span class="tech-tag">${escapeHtml(t)}</span>`)
                            .join("")}
                        </div>`
                      : ""
                  }
                </article>
              `
              )
              .join("")}
          </div>
        `;
      },

      certifications: () => {
        if (!state.certifications.length) return `<p>No certifications added yet.</p>`;
        return `
          <div class="certs-grid">
            ${state.certifications
              .map(
                (cert) => `
                <article class="cert-card reveal">
                  <div>
                    ${cert.organization ? `<span class="cert-org">${escapeHtml(cert.organization)}</span>` : ""}
                    <h3 class="cert-name">${escapeHtml(cert.name || "Certification")}</h3>
                    ${cert.date ? `<p class="cert-date">Completed: ${escapeHtml(cert.date)}</p>` : ""}
                  </div>
                  ${
                    cert.link && cert.link.trim()
                      ? `<a class="cert-link" href="${escapeHtml(sanitizeUrl(cert.link))}" target="_blank" rel="noopener noreferrer">View Certificate &rarr;</a>`
                      : ""
                  }
                </article>
              `
              )
              .join("")}
          </div>
        `;
      },

      leadership: () => {
        if (!state.leadership.length) return `<p>No leadership or activity entries added yet.</p>`;
        return `
          <div class="leadership-grid">
            ${state.leadership
              .map(
                (act) => `
                <article class="leadership-card reveal">
                  ${act.category ? `<span class="leadership-category">${escapeHtml(act.category)}</span>` : ""}
                  <h3 class="leadership-title">${escapeHtml(act.title || "Activity")}</h3>
                  ${
                    (act.items || []).filter((i) => i.trim()).length
                      ? `<ul class="leadership-list">
                          ${act.items
                            .filter((i) => i.trim())
                            .map((item) => `<li>${escapeHtml(item)}</li>`)
                            .join("")}
                        </ul>`
                      : ""
                  }
                </article>
              `
              )
              .join("")}
          </div>
        `;
      },

      contact: () => {
        const c = state.contact;
        const cards = [];
        if (c.email.trim()) {
          cards.push(`
            <a class="contact-card clickable reveal" href="mailto:${escapeHtml(c.email.trim())}">
              <span class="contact-label">Email</span>
              <span class="contact-value">${escapeHtml(c.email.trim())}</span>
            </a>
          `);
        }
        if (c.phone.trim()) {
          cards.push(`
            <a class="contact-card clickable reveal" href="tel:${escapeHtml(c.phone.replace(/\s+/g, ""))}">
              <span class="contact-label">Phone</span>
              <span class="contact-value">${escapeHtml(c.phone.trim())}</span>
            </a>
          `);
        }
        if (c.location.trim()) {
          cards.push(`
            <div class="contact-card reveal">
              <span class="contact-label">Location</span>
              <span class="contact-value">${escapeHtml(c.location.trim())}</span>
            </div>
          `);
        }
        if (c.github.trim()) {
          cards.push(`
            <a class="contact-card clickable reveal" href="${escapeHtml(sanitizeUrl(c.github))}" target="_blank" rel="noopener noreferrer">
              <span class="contact-label">GitHub</span>
              <span class="contact-value">${escapeHtml(c.github.trim())}</span>
            </a>
          `);
        }
        if (c.linkedin.trim()) {
          cards.push(`
            <a class="contact-card clickable reveal" href="${escapeHtml(sanitizeUrl(c.linkedin))}" target="_blank" rel="noopener noreferrer">
              <span class="contact-label">LinkedIn</span>
              <span class="contact-value">${escapeHtml(c.linkedin.trim())}</span>
            </a>
          `);
        }
        if (c.portfolio.trim()) {
          cards.push(`
            <a class="contact-card clickable reveal" href="${escapeHtml(sanitizeUrl(c.portfolio))}" target="_blank" rel="noopener noreferrer">
              <span class="contact-label">Portfolio</span>
              <span class="contact-value">${escapeHtml(c.portfolio.trim())}</span>
            </a>
          `);
        }
        return `<div class="contact-grid">${cards.join("")}</div>`;
      }
    };

    const visibleSections = sectionOrder.filter((key) => !hiddenSet.has(key));
    dom.dynamicSectionsRoot.innerHTML = visibleSections
      .map((key, idx) => {
        const meta = SECTION_META[key];
        const bgClass = bgCycle[idx % bgCycle.length];
        return `
          <section id="${key}" class="portfolio-section ${bgClass}">
            <div class="container">
              <header class="section-header reveal">
                <span class="section-kicker">${meta.kicker}</span>
                <h2 class="section-title">${meta.title}</h2>
                <div class="section-underline" aria-hidden="true"></div>
              </header>
              ${builders[key]()}
            </div>
          </section>
        `;
      })
      .join("");

    observeReveals();
  }

  function renderWebsite() {
    renderHeroAndNav();
    renderPortfolioSections();
  }

  /* ========================================================================
     Scroll Reveal & Active Navigation
     ======================================================================== */
  let revealObserver = null;
  function observeReveals() {
    if (revealObserver) revealObserver.disconnect();
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("in-view"));
      return;
    }

    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );

    els.forEach((el) => revealObserver.observe(el));
  }

  function handleScrollUI() {
    const y = window.scrollY;
    dom.siteHeader.classList.toggle("scrolled", y > 12);
    dom.btnBackToTop.classList.toggle("visible", y > 420);

    const sections = document.querySelectorAll("main section[id]");
    let currentId = "home";
    sections.forEach((sec) => {
      if (y >= sec.offsetTop - 130) {
        currentId = sec.id;
      }
    });

    dom.navLinks.querySelectorAll(".nav-link").forEach((link) => {
      const target = link.getAttribute("href").replace("#", "");
      link.classList.toggle("active", target === currentId);
    });
  }

  /* ========================================================================
     Editor Drawer Rendering & Live Binding
     ======================================================================== */
  function populateEditorSimpleFields() {
    document.querySelectorAll("[data-bind]").forEach((el) => {
      const path = el.dataset.bind.split(".");
      let val = state;
      for (const p of path) val = val?.[p];
      el.value = val || "";
    });
  }

  function renderEditorEducation() {
    dom.edEducationList.innerHTML = "";
    state.education.forEach((edu, idx) => {
      const card = document.createElement("div");
      card.className = "editor-item-card";
      card.innerHTML = `
        <div class="editor-item-head">
          <span class="editor-item-badge">Education #${idx + 1}</span>
          <div class="item-actions">
            <button type="button" class="icon-action" data-ed-move="education:${idx}:-1" ${idx === 0 ? "disabled" : ""} aria-label="Move up">↑</button>
            <button type="button" class="icon-action" data-ed-move="education:${idx}:1" ${idx === state.education.length - 1 ? "disabled" : ""} aria-label="Move down">↓</button>
            <button type="button" class="icon-action delete" data-ed-remove="education:${idx}" aria-label="Delete">✕</button>
          </div>
        </div>
        <div class="form-grid">
          <div class="form-field full-span">
            <label>Institution / College / School</label>
            <input type="text" data-ed-array="education" data-index="${idx}" data-field="institution" value="${escapeHtml(edu.institution)}" />
          </div>
          <div class="form-field">
            <label>Degree / Program</label>
            <input type="text" data-ed-array="education" data-index="${idx}" data-field="degree" value="${escapeHtml(edu.degree)}" />
          </div>
          <div class="form-field">
            <label>Duration / Year</label>
            <input type="text" data-ed-array="education" data-index="${idx}" data-field="duration" value="${escapeHtml(edu.duration)}" placeholder="e.g., 2024–2028" />
          </div>
          <div class="form-field full-span">
            <label>CGPA / Scores (one per line)</label>
            <textarea rows="2" data-ed-array="education" data-index="${idx}" data-field="details">${escapeHtml(edu.details)}</textarea>
          </div>
        </div>
      `;
      dom.edEducationList.appendChild(card);
    });
  }

  function renderEditorSkills() {
    dom.edSkillsList.innerHTML = "";
    state.skills.forEach((cat, catIdx) => {
      const card = document.createElement("div");
      card.className = "editor-item-card";
      card.innerHTML = `
        <div class="editor-item-head">
          <span class="editor-item-badge">Category #${catIdx + 1}</span>
          <div class="item-actions">
            <button type="button" class="icon-action" data-ed-move="skills:${catIdx}:-1" ${catIdx === 0 ? "disabled" : ""} aria-label="Move up">↑</button>
            <button type="button" class="icon-action" data-ed-move="skills:${catIdx}:1" ${catIdx === state.skills.length - 1 ? "disabled" : ""} aria-label="Move down">↓</button>
            <button type="button" class="icon-action delete" data-ed-remove="skills:${catIdx}" aria-label="Delete category">✕</button>
          </div>
        </div>
        <div class="form-field" style="margin-bottom:10px;">
          <label>Category Name</label>
          <input type="text" data-ed-array="skills" data-index="${catIdx}" data-field="category" value="${escapeHtml(cat.category)}" />
        </div>
        <div class="ed-skill-chips">
          ${(cat.items || [])
            .map(
              (skill, sIdx) => `
              <span class="ed-skill-chip">
                <span>${escapeHtml(skill)}</span>
                <button type="button" data-remove-skill="${catIdx}:${sIdx}" aria-label="Remove ${escapeHtml(skill)}">&times;</button>
              </span>
            `
            )
            .join("")}
        </div>
        <div class="inline-add-bar">
          <input type="text" id="skillInput-${catIdx}" placeholder="Add skill (or comma-separated list)" />
          <button type="button" class="btn btn-outline btn-sm" data-add-skill="${catIdx}">Add</button>
        </div>
      `;
      dom.edSkillsList.appendChild(card);
    });
  }

  function renderEditorProjects() {
    dom.edProjectsList.innerHTML = "";
    state.projects.forEach((proj, idx) => {
      const card = document.createElement("div");
      card.className = "editor-item-card";
      card.innerHTML = `
        <div class="editor-item-head">
          <span class="editor-item-badge">Project #${idx + 1}</span>
          <div class="item-actions">
            <button type="button" class="icon-action" data-ed-move="projects:${idx}:-1" ${idx === 0 ? "disabled" : ""} aria-label="Move up">↑</button>
            <button type="button" class="icon-action" data-ed-move="projects:${idx}:1" ${idx === state.projects.length - 1 ? "disabled" : ""} aria-label="Move down">↓</button>
            <button type="button" class="icon-action delete" data-ed-remove="projects:${idx}" aria-label="Delete">✕</button>
          </div>
        </div>
        <div class="form-grid">
          <div class="form-field full-span">
            <label>Project Title</label>
            <input type="text" data-ed-array="projects" data-index="${idx}" data-field="title" value="${escapeHtml(proj.title)}" />
          </div>
          <div class="form-field full-span">
            <label>Description</label>
            <textarea rows="3" data-ed-array="projects" data-index="${idx}" data-field="description">${escapeHtml(proj.description)}</textarea>
          </div>
          <div class="form-field">
            <label>Technologies Used (comma-separated)</label>
            <input type="text" data-ed-array="projects" data-index="${idx}" data-field="technologies" value="${escapeHtml(proj.technologies)}" placeholder="e.g., ESP32, Sound Sensor" />
          </div>
          <div class="form-field">
            <label>GitHub Link (optional)</label>
            <input type="url" data-ed-array="projects" data-index="${idx}" data-field="github" value="${escapeHtml(proj.github)}" placeholder="https://github.com/..." />
          </div>
          <div class="form-field full-span">
            <label>Project Image (optional)</label>
            <div class="proj-img-row">
              ${proj.image ? `<img class="proj-img-mini" src="${proj.image}" alt="Project thumbnail" />` : ""}
              <label class="btn btn-outline btn-sm" style="cursor:pointer;">
                <span>${proj.image ? "Change Image" : "Upload Image"}</span>
                <input type="file" accept="image/png, image/jpeg, image/webp" data-proj-image="${idx}" hidden />
              </label>
              ${proj.image ? `<button type="button" class="btn btn-soft-danger btn-sm" data-remove-proj-image="${idx}">Remove Image</button>` : ""}
            </div>
          </div>
        </div>
      `;
      dom.edProjectsList.appendChild(card);
    });
  }

  function renderEditorExperience() {
    dom.edExperienceList.innerHTML = "";
    state.experience.forEach((exp, idx) => {
      const card = document.createElement("div");
      card.className = "editor-item-card";
      card.innerHTML = `
        <div class="editor-item-head">
          <span class="editor-item-badge">Experience #${idx + 1}</span>
          <div class="item-actions">
            <button type="button" class="icon-action" data-ed-move="experience:${idx}:-1" ${idx === 0 ? "disabled" : ""} aria-label="Move up">↑</button>
            <button type="button" class="icon-action" data-ed-move="experience:${idx}:1" ${idx === state.experience.length - 1 ? "disabled" : ""} aria-label="Move down">↓</button>
            <button type="button" class="icon-action delete" data-ed-remove="experience:${idx}" aria-label="Delete">✕</button>
          </div>
        </div>
        <div class="form-grid">
          <div class="form-field">
            <label>Company / Organization</label>
            <input type="text" data-ed-array="experience" data-index="${idx}" data-field="company" value="${escapeHtml(exp.company)}" />
          </div>
          <div class="form-field">
            <label>Role</label>
            <input type="text" data-ed-array="experience" data-index="${idx}" data-field="role" value="${escapeHtml(exp.role)}" />
          </div>
          <div class="form-field">
            <label>Duration</label>
            <input type="text" data-ed-array="experience" data-index="${idx}" data-field="duration" value="${escapeHtml(exp.duration)}" />
          </div>
          <div class="form-field">
            <label>Domain</label>
            <input type="text" data-ed-array="experience" data-index="${idx}" data-field="domain" value="${escapeHtml(exp.domain)}" />
          </div>
          <div class="form-field full-span">
            <label>Technologies (comma-separated)</label>
            <input type="text" data-ed-array="experience" data-index="${idx}" data-field="technologies" value="${escapeHtml(exp.technologies)}" />
          </div>
          <div class="form-field full-span">
            <label>Description</label>
            <textarea rows="3" data-ed-array="experience" data-index="${idx}" data-field="description">${escapeHtml(exp.description)}</textarea>
          </div>
        </div>
      `;
      dom.edExperienceList.appendChild(card);
    });
  }

  function renderEditorCertifications() {
    dom.edCertificationsList.innerHTML = "";
    state.certifications.forEach((cert, idx) => {
      const card = document.createElement("div");
      card.className = "editor-item-card";
      card.innerHTML = `
        <div class="editor-item-head">
          <span class="editor-item-badge">Certification #${idx + 1}</span>
          <div class="item-actions">
            <button type="button" class="icon-action" data-ed-move="certifications:${idx}:-1" ${idx === 0 ? "disabled" : ""} aria-label="Move up">↑</button>
            <button type="button" class="icon-action" data-ed-move="certifications:${idx}:1" ${idx === state.certifications.length - 1 ? "disabled" : ""} aria-label="Move down">↓</button>
            <button type="button" class="icon-action delete" data-ed-remove="certifications:${idx}" aria-label="Delete">✕</button>
          </div>
        </div>
        <div class="form-grid">
          <div class="form-field">
            <label>Certification Name</label>
            <input type="text" data-ed-array="certifications" data-index="${idx}" data-field="name" value="${escapeHtml(cert.name)}" />
          </div>
          <div class="form-field">
            <label>Issuing Organization</label>
            <input type="text" data-ed-array="certifications" data-index="${idx}" data-field="organization" value="${escapeHtml(cert.organization)}" />
          </div>
          <div class="form-field">
            <label>Completion Date (optional)</label>
            <input type="text" data-ed-array="certifications" data-index="${idx}" data-field="date" value="${escapeHtml(cert.date)}" placeholder="e.g., Aug 2025" />
          </div>
          <div class="form-field">
            <label>Certificate Link (optional)</label>
            <input type="url" data-ed-array="certifications" data-index="${idx}" data-field="link" value="${escapeHtml(cert.link)}" placeholder="https://..." />
          </div>
        </div>
      `;
      dom.edCertificationsList.appendChild(card);
    });
  }

  function renderEditorLeadership() {
    dom.edLeadershipList.innerHTML = "";
    state.leadership.forEach((act, idx) => {
      const card = document.createElement("div");
      card.className = "editor-item-card";
      card.innerHTML = `
        <div class="editor-item-head">
          <span class="editor-item-badge">Activity #${idx + 1}</span>
          <div class="item-actions">
            <button type="button" class="icon-action" data-ed-move="leadership:${idx}:-1" ${idx === 0 ? "disabled" : ""} aria-label="Move up">↑</button>
            <button type="button" class="icon-action" data-ed-move="leadership:${idx}:1" ${idx === state.leadership.length - 1 ? "disabled" : ""} aria-label="Move down">↓</button>
            <button type="button" class="icon-action delete" data-ed-remove="leadership:${idx}" aria-label="Delete">✕</button>
          </div>
        </div>
        <div class="form-grid">
          <div class="form-field">
            <label>Category</label>
            <input type="text" data-ed-array="leadership" data-index="${idx}" data-field="category" value="${escapeHtml(act.category)}" placeholder="e.g., Leadership, Sports" />
          </div>
          <div class="form-field">
            <label>Title / Role</label>
            <input type="text" data-ed-array="leadership" data-index="${idx}" data-field="title" value="${escapeHtml(act.title)}" />
          </div>
          <div class="form-field full-span">
            <label>Responsibilities / Details (one bullet per line)</label>
            <textarea rows="3" data-leadership-items="${idx}">${escapeHtml((act.items || []).join("\n"))}</textarea>
          </div>
        </div>
      `;
      dom.edLeadershipList.appendChild(card);
    });
  }

  function renderEditorLayoutOrder() {
    dom.edSectionOrderList.innerHTML = "";
    const { sectionOrder, hiddenSections } = state.layout;
    sectionOrder.forEach((secKey, idx) => {
      const visible = !hiddenSections.includes(secKey);
      const li = document.createElement("li");
      li.className = "layout-order-item";
      li.innerHTML = `
        <label class="layout-order-left">
          <input type="checkbox" data-toggle-section="${secKey}" ${visible ? "checked" : ""} />
          <span>${SECTION_META[secKey].title}</span>
        </label>
        <div class="item-actions">
          <button type="button" class="icon-action" data-layout-move="${idx}:-1" ${idx === 0 ? "disabled" : ""} aria-label="Move section up">↑</button>
          <button type="button" class="icon-action" data-layout-move="${idx}:1" ${idx === sectionOrder.length - 1 ? "disabled" : ""} aria-label="Move section down">↓</button>
        </div>
      `;
      dom.edSectionOrderList.appendChild(li);
    });
  }

  function renderAllEditorLists() {
    populateEditorSimpleFields();
    renderEditorEducation();
    renderEditorSkills();
    renderEditorProjects();
    renderEditorExperience();
    renderEditorCertifications();
    renderEditorLeadership();
    renderEditorLayoutOrder();
  }

  /* ========================================================================
     Multi-Page Selectable-Text PDF Generator (jsPDF)
     ======================================================================== */
  function cleanPdfText(str) {
    return String(str ?? "")
      .replace(/[\u2018\u2019]/g, "'")
      .replace(/[\u201C\u201D]/g, '"')
      .replace(/[\u2013\u2014]/g, "-")
      .replace(/\u2022/g, "-")
      .replace(/\u00A0/g, " ")
      .replace(/[^\x20-\x7E\n]/g, " ");
  }

  function rasterizePhoto(dataUrl) {
    return new Promise((resolve) => {
      if (!dataUrl) return resolve(null);
      const img = new Image();
      img.onload = () => {
        const size = 300;
        const canvas = document.createElement("canvas");
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext("2d");
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, size, size);
        const minSide = Math.min(img.width, img.height);
        const sx = (img.width - minSide) / 2;
        const sy = (img.height - minSide) / 2;
        ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
        resolve(canvas.toDataURL("image/jpeg", 0.92));
      };
      img.onerror = () => resolve(null);
      img.src = dataUrl;
    });
  }

  async function downloadResumePDF() {
    if (!window.jspdf || !window.jspdf.jsPDF) {
      showToast("PDF generator failed to load. Opening browser print dialog instead.", "error");
      window.print();
      return;
    }

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
    const pageW = 210;
    const pageH = 297;
    const marginX = 16;
    const marginTop = 16;
    const marginBottom = 16;
    const contentW = pageW - marginX * 2;
    const lineStep = 4.6;
    let y = marginTop;

    const blue = [37, 99, 235];
    const purple = [124, 58, 237];
    const dark = [15, 23, 42];
    const bodyColor = [51, 65, 85];
    const muted = [100, 116, 139];

    // Top accent bar on first page
    doc.setFillColor(...blue);
    doc.rect(0, 0, pageW, 2.5, "F");

    function ensureSpace(neededMm) {
      if (y + neededMm > pageH - marginBottom) {
        doc.addPage();
        y = marginTop;
      }
    }

    function drawParagraph(text, pt = 10, style = "normal", color = bodyColor, indent = 0) {
      const clean = cleanPdfText(text);
      if (!clean.trim()) return;
      doc.setFont("helvetica", style);
      doc.setFontSize(pt);
      doc.setTextColor(...color);
      const lines = doc.splitTextToSize(clean, contentW - indent);
      lines.forEach((line) => {
        ensureSpace(lineStep + 1);
        doc.text(line, marginX + indent, y);
        y += lineStep;
      });
    }

    function drawSectionHeader(title) {
      ensureSpace(14);
      y += 5;
      doc.setFont("helvetica", "bold");
      doc.setFontSize(11);
      doc.setTextColor(...blue);
      doc.text(cleanPdfText(title.toUpperCase()), marginX, y);
      y += 1.6;
      doc.setDrawColor(203, 213, 225);
      doc.setLineWidth(0.35);
      doc.line(marginX, y, pageW - marginX, y);
      y += 4.5;
    }

    function drawSplitHeader(left, right, linkUrl = "") {
      ensureSpace(8);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(10.5);
      doc.setTextColor(...dark);

      const rightClean = cleanPdfText(right);
      const rightW = rightClean ? doc.getTextWidth(rightClean) + 6 : 0;
      const leftLines = doc.splitTextToSize(cleanPdfText(left), Math.max(50, contentW - rightW));

      leftLines.forEach((line, idx) => {
        ensureSpace(lineStep + 1);
        doc.setFont("helvetica", "bold");
        doc.setFontSize(10.5);
        doc.setTextColor(...dark);
        doc.text(line, marginX, y);

        if (idx === 0 && rightClean) {
          doc.setFont("helvetica", linkUrl ? "normal" : "bold");
          doc.setFontSize(9.5);
          doc.setTextColor(...(linkUrl ? blue : muted));
          if (linkUrl) {
            const rw = doc.getTextWidth(rightClean);
            doc.textWithLink(rightClean, pageW - marginX - rw, y, { url: linkUrl });
          } else {
            doc.text(rightClean, pageW - marginX, y, { align: "right" });
          }
        }
        y += lineStep;
      });
    }

    // Resume Header
    const { personal, contact, layout } = state;
    const photoJpeg = personal.photo ? await rasterizePhoto(personal.photo) : null;
    const photoSize = 22;
    const headerW = photoJpeg ? contentW - photoSize - 6 : contentW;
    const headerStartY = y;

    if (photoJpeg) {
      doc.addImage(photoJpeg, "JPEG", pageW - marginX - photoSize, y - 2, photoSize, photoSize);
    }

    doc.setFont("helvetica", "bold");
    doc.setFontSize(21);
    doc.setTextColor(...dark);
    doc.text(cleanPdfText(personal.fullName || "MEYYARASU R"), marginX, y + 4);
    y += 10;

    if (personal.role) {
      doc.setFont("helvetica", "bold");
      doc.setFontSize(11);
      doc.setTextColor(...purple);
      const roleLines = doc.splitTextToSize(cleanPdfText(personal.role), headerW);
      roleLines.forEach((l) => {
        doc.text(l, marginX, y);
        y += 5;
      });
    }

    // Contact Details Line
    const contacts = [];
    if (contact.email.trim()) contacts.push({ label: contact.email.trim(), url: `mailto:${contact.email.trim()}` });
    if (contact.phone.trim()) contacts.push({ label: contact.phone.trim(), url: "" });
    if (contact.location.trim()) contacts.push({ label: contact.location.trim(), url: "" });
    if (contact.github.trim()) contacts.push({ label: contact.github.trim(), url: sanitizeUrl(contact.github) });
    if (contact.linkedin.trim()) contacts.push({ label: contact.linkedin.trim(), url: sanitizeUrl(contact.linkedin) });
    if (contact.portfolio.trim()) contacts.push({ label: contact.portfolio.trim(), url: sanitizeUrl(contact.portfolio) });

    if (contacts.length) {
      doc.setFont("helvetica", "normal");
      doc.setFontSize(9);
      let curX = marginX;
      const sep = "  |  ";
      const sepW = doc.getTextWidth(sep);

      contacts.forEach((item, idx) => {
        const lbl = cleanPdfText(item.label);
        const w = doc.getTextWidth(lbl);
        if (curX + (idx > 0 ? sepW : 0) + w > marginX + headerW) {
          y += 4.2;
          curX = marginX;
        } else if (idx > 0 && curX > marginX) {
          doc.setTextColor(...muted);
          doc.text(sep, curX, y);
          curX += sepW;
        }
        doc.setTextColor(...(item.url ? blue : bodyColor));
        if (item.url) {
          doc.textWithLink(lbl, curX, y, { url: item.url });
        } else {
          doc.text(lbl, curX, y);
        }
        curX += w;
      });
      y += 5;
    }

    if (photoJpeg) {
      y = Math.max(y, headerStartY + photoSize + 2);
    }

    doc.setDrawColor(...blue);
    doc.setLineWidth(0.6);
    doc.line(marginX, y, pageW - marginX, y);
    y += 2;

    const hiddenSet = new Set(layout.hiddenSections);
    const pdfRenderers = {
      about: () => {
        if (!state.about.trim()) return;
        drawSectionHeader("About Me");
        state.about
          .split(/\n\s*\n/)
          .map((p) => p.trim())
          .filter(Boolean)
          .forEach((para, idx, arr) => {
            drawParagraph(para, 10, "normal", bodyColor);
            if (idx < arr.length - 1) y += 2;
          });
      },

      education: () => {
        if (!state.education.length) return;
        drawSectionHeader("Education");
        state.education.forEach((edu, idx) => {
          drawSplitHeader(edu.institution || "Institution", edu.duration || "");
          if (edu.degree) drawParagraph(edu.degree, 10, "normal", bodyColor);
          const details = (edu.details || "")
            .split(/\r?\n/)
            .map((d) => d.trim())
            .filter(Boolean);
          if (details.length) {
            drawParagraph(details.join("  |  "), 9.5, "bold", dark);
          }
          if (idx < state.education.length - 1) y += 2.5;
        });
      },

      skills: () => {
        if (!state.skills.length) return;
        drawSectionHeader("Technical Skills");
        state.skills.forEach((cat) => {
          const itemsStr = (cat.items || []).join(", ");
          if (!itemsStr) return;
          drawParagraph(`${cat.category}: ${itemsStr}`, 10, "normal", bodyColor);
        });
      },

      projects: () => {
        if (!state.projects.length) return;
        drawSectionHeader("Projects");
        state.projects.forEach((proj, idx) => {
          const linkText = proj.github?.trim() ? proj.github.trim() : "";
          const linkUrl = linkText ? sanitizeUrl(linkText) : "";
          drawSplitHeader(proj.title || "Untitled Project", linkText, linkUrl);
          if (proj.technologies?.trim()) {
            drawParagraph(`Technologies: ${proj.technologies.trim()}`, 9.5, "italic", purple);
          }
          if (proj.description?.trim()) {
            drawParagraph(proj.description.trim(), 10, "normal", bodyColor);
          }
          if (idx < state.projects.length - 1) y += 3;
        });
      },

      experience: () => {
        if (!state.experience.length) return;
        drawSectionHeader("Experience");
        state.experience.forEach((exp, idx) => {
          const heading = [exp.role, exp.company].filter(Boolean).join(" - ");
          const meta = [exp.duration, exp.domain].filter(Boolean).join(" | ");
          drawSplitHeader(heading, meta);
          if (exp.technologies?.trim()) {
            drawParagraph(`Technologies / Domain: ${exp.technologies.trim()}`, 9.5, "italic", purple);
          }
          if (exp.description?.trim()) {
            drawParagraph(exp.description.trim(), 10, "normal", bodyColor);
          }
          if (idx < state.experience.length - 1) y += 2.5;
        });
      },

      certifications: () => {
        if (!state.certifications.length) return;
        drawSectionHeader("Certifications");
        state.certifications.forEach((cert, idx) => {
          const title = [cert.name, cert.organization].filter(Boolean).join(" - ");
          const right = cert.date?.trim() || "";
          drawSplitHeader(title, right, cert.link?.trim() ? sanitizeUrl(cert.link) : "");
          if (cert.link?.trim()) {
            drawParagraph(`Certificate: ${cert.link.trim()}`, 9, "normal", blue);
          }
          if (idx < state.certifications.length - 1) y += 1.5;
        });
      },

      leadership: () => {
        if (!state.leadership.length) return;
        drawSectionHeader("Leadership & Activities");
        state.leadership.forEach((act, idx) => {
          const heading = act.category ? `${act.category}: ${act.title}` : act.title;
          drawParagraph(heading, 10, "bold", dark);
          (act.items || [])
            .filter((i) => i.trim())
            .forEach((item) => {
              drawParagraph(`- ${item.trim()}`, 9.8, "normal", bodyColor, 3);
            });
          if (idx < state.leadership.length - 1) y += 2;
        });
      }
    };

    layout.sectionOrder
      .filter((key) => key !== "contact" && !hiddenSet.has(key))
      .forEach((key) => {
        if (pdfRenderers[key]) pdfRenderers[key]();
      });

    const filename = (personal.fullName || "Meyyarasu_R").trim().replace(/[^a-zA-Z0-9]+/g, "_") + "_Resume.pdf";
    doc.save(filename);
    showToast("Resume PDF downloaded!", "success");
  }

  /* ========================================================================
     Modals & Photo Helpers
     ======================================================================== */
  function openProjectModal(index) {
    const proj = state.projects[index];
    if (!proj) return;
    dom.projectModalTitle.textContent = proj.title || "Project Details";

    const techList = (proj.technologies || "")
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    dom.projectModalBody.innerHTML = `
      ${proj.image ? `<img class="project-modal-img" src="${proj.image}" alt="${escapeHtml(proj.title)} preview" />` : ""}
      <p style="font-size:1rem;color:#334155;line-height:1.7;">${escapeHtml(proj.description || "No description provided.")}</p>
      ${
        techList.length
          ? `<div style="margin-top:16px;">
              <strong style="font-size:0.85rem;color:#0f172a;">Technologies Used:</strong>
              <div class="project-tech-list" style="margin-top:8px;margin-bottom:0;">
                ${techList.map((t) => `<span class="tech-tag">${escapeHtml(t)}</span>`).join("")}
              </div>
            </div>`
          : ""
      }
    `;

    dom.projectModalFooter.innerHTML = `
      ${
        proj.github?.trim()
          ? `<a href="${escapeHtml(sanitizeUrl(proj.github))}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Open GitHub Repository</a>`
          : ""
      }
      <button type="button" class="btn btn-outline btn-sm" id="btnCloseProjectModal">Close</button>
    `;

    document.getElementById("btnCloseProjectModal").addEventListener("click", () => {
      dom.projectModal.hidden = true;
    });

    dom.projectModal.hidden = false;
  }

  function openConfirmModal({ title, message, confirmLabel, onConfirm }) {
    dom.confirmTitle.textContent = title;
    dom.confirmMessage.textContent = message;
    dom.confirmFooter.innerHTML = `
      <button type="button" class="btn btn-ghost btn-sm" id="btnCancelConfirm">Cancel</button>
      <button type="button" class="btn btn-soft-danger btn-sm" id="btnAcceptConfirm">${escapeHtml(confirmLabel)}</button>
    `;

    document.getElementById("btnCancelConfirm").addEventListener("click", () => {
      dom.confirmModal.hidden = true;
    });
    document.getElementById("btnAcceptConfirm").addEventListener("click", () => {
      dom.confirmModal.hidden = true;
      onConfirm();
    });

    dom.confirmModal.hidden = false;
  }

  function handleProfilePhotoUpload(file) {
    if (!file) return;
    if (file.size > 3 * 1024 * 1024) {
      showToast("Please choose an image smaller than 3 MB.", "error");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      state.personal.photo = String(reader.result || "");
      saveState();
      renderHeroAndNav();
      showToast("Profile photo updated!", "success");
    };
    reader.readAsDataURL(file);
  }

  function removeProfilePhoto() {
    state.personal.photo = "";
    saveState();
    renderHeroAndNav();
    showToast("Profile photo removed.");
  }

  function openEditorDrawer() {
    renderAllEditorLists();
    dom.editorOverlay.hidden = false;
  }

  function closeEditorDrawer() {
    dom.editorOverlay.hidden = true;
  }

  /* ========================================================================
     Event Bindings
     ======================================================================== */
  function bindEvents() {
    // Mobile Nav Toggle
    dom.navToggle.addEventListener("click", () => {
      const open = dom.navLinks.classList.toggle("open");
      dom.navToggle.setAttribute("aria-expanded", String(open));
    });

    dom.navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        dom.navLinks.classList.remove("open");
        dom.navToggle.setAttribute("aria-expanded", "false");
      });
    });

    window.addEventListener("scroll", handleScrollUI, { passive: true });
    dom.btnBackToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

    // Open / Close Editor Drawer
    document.getElementById("btnOpenEditor").addEventListener("click", openEditorDrawer);
    document.getElementById("btnFooterEdit").addEventListener("click", openEditorDrawer);
    document.getElementById("btnCloseEditor").addEventListener("click", closeEditorDrawer);
    dom.editorOverlay.addEventListener("click", (e) => {
      if (e.target === dom.editorOverlay) closeEditorDrawer();
    });

    // Download Resume Buttons
    document.getElementById("btnHeroDownload").addEventListener("click", downloadResumePDF);
    document.getElementById("btnFooterDownload").addEventListener("click", downloadResumePDF);
    document.getElementById("btnEditorDownload").addEventListener("click", downloadResumePDF);

    // Reset with confirmation
    document.getElementById("btnResetDefaults").addEventListener("click", () => {
      openConfirmModal({
        title: "Reset Resume to Default?",
        message: "This will restore Meyyarasu R's default details and clear any custom edits saved in this browser.",
        confirmLabel: "Reset to Default",
        onConfirm: () => {
          localStorage.removeItem(STORAGE_KEY);
          state = createDefaultState();
          saveState();
          renderWebsite();
          renderAllEditorLists();
          showToast("Resume reset to default details.", "success");
        }
      });
    });

    // Profile Photo Upload & Removal (Hero + Drawer)
    dom.heroPhotoInput.addEventListener("change", (e) => {
      handleProfilePhotoUpload(e.target.files?.[0]);
      dom.heroPhotoInput.value = "";
    });
    dom.drawerPhotoInput.addEventListener("change", (e) => {
      handleProfilePhotoUpload(e.target.files?.[0]);
      dom.drawerPhotoInput.value = "";
    });
    dom.btnHeroRemovePhoto.addEventListener("click", removeProfilePhoto);
    dom.btnDrawerRemovePhoto.addEventListener("click", removeProfilePhoto);

    // Project View Details Delegation
    dom.dynamicSectionsRoot.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-view-project]");
      if (btn) {
        openProjectModal(Number(btn.dataset.viewProject));
      }
    });

    // Editor Tabs
    document.querySelectorAll(".editor-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        const target = tab.dataset.editorTab;
        document.querySelectorAll(".editor-tab").forEach((t) => t.classList.toggle("active", t === tab));
        document.querySelectorAll(".editor-pane").forEach((pane) => {
          pane.hidden = pane.id !== `pane-${target}`;
        });
      });
    });

    // Simple Bound Fields (Personal, About, Contact)
    dom.editorOverlay.addEventListener("input", (e) => {
      const target = e.target;

      if (target.dataset.bind) {
        const parts = target.dataset.bind.split(".");
        if (parts.length === 1) {
          state[parts[0]] = target.value;
        } else {
          state[parts[0]][parts[1]] = target.value;
        }
        saveState();
        renderWebsite();
        return;
      }

      if (target.dataset.edArray) {
        const arrKey = target.dataset.edArray;
        const idx = Number(target.dataset.index);
        const field = target.dataset.field;
        if (state[arrKey]?.[idx]) {
          state[arrKey][idx][field] = target.value;
          saveState();
          renderWebsite();
        }
        return;
      }

      if (target.dataset.leadershipItems !== undefined) {
        const idx = Number(target.dataset.leadershipItems);
        if (state.leadership[idx]) {
          state.leadership[idx].items = target.value.split(/\r?\n/);
          saveState();
          renderWebsite();
        }
      }
    });

    // Project Image File Input inside Editor
    dom.editorOverlay.addEventListener("change", (e) => {
      const target = e.target;
      if (target.dataset.projImage !== undefined) {
        const idx = Number(target.dataset.projImage);
        const file = target.files?.[0];
        if (!file) return;
        if (file.size > 3 * 1024 * 1024) {
          showToast("Please choose a project image under 3 MB.", "error");
          return;
        }
        const reader = new FileReader();
        reader.onload = () => {
          state.projects[idx].image = String(reader.result || "");
          saveState();
          renderEditorProjects();
          renderWebsite();
          showToast("Project image updated!", "success");
        };
        reader.readAsDataURL(file);
        return;
      }

      if (target.dataset.toggleSection) {
        const secKey = target.dataset.toggleSection;
        const hidden = new Set(state.layout.hiddenSections);
        if (target.checked) hidden.delete(secKey);
        else hidden.add(secKey);
        state.layout.hiddenSections = Array.from(hidden);
        saveState();
        renderWebsite();
      }
    });

    // Editor Action Buttons (Move, Delete, Skills Add/Remove, Remove Project Image, Layout Move)
    dom.editorOverlay.addEventListener("click", (e) => {
      const moveBtn = e.target.closest("[data-ed-move]");
      if (moveBtn) {
        const [arrKey, idxStr, dirStr] = moveBtn.dataset.edMove.split(":");
        const idx = Number(idxStr);
        const targetIdx = idx + Number(dirStr);
        const arr = state[arrKey];
        if (arr && targetIdx >= 0 && targetIdx < arr.length) {
          [arr[idx], arr[targetIdx]] = [arr[targetIdx], arr[idx]];
          saveState();
          renderAllEditorLists();
          renderWebsite();
        }
        return;
      }

      const removeBtn = e.target.closest("[data-ed-remove]");
      if (removeBtn) {
        const [arrKey, idxStr] = removeBtn.dataset.edRemove.split(":");
        state[arrKey].splice(Number(idxStr), 1);
        saveState();
        renderAllEditorLists();
        renderWebsite();
        return;
      }

      const removeSkillBtn = e.target.closest("[data-remove-skill]");
      if (removeSkillBtn) {
        const [catIdx, skillIdx] = removeSkillBtn.dataset.removeSkill.split(":").map(Number);
        state.skills[catIdx].items.splice(skillIdx, 1);
        saveState();
        renderEditorSkills();
        renderWebsite();
        return;
      }

      const addSkillBtn = e.target.closest("[data-add-skill]");
      if (addSkillBtn) {
        const catIdx = Number(addSkillBtn.dataset.addSkill);
        const input = document.getElementById(`skillInput-${catIdx}`);
        const tokens = input.value
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean);
        tokens.forEach((t) => {
          if (!state.skills[catIdx].items.includes(t)) {
            state.skills[catIdx].items.push(t);
          }
        });
        input.value = "";
        saveState();
        renderEditorSkills();
        renderWebsite();
        return;
      }

      const removeProjImgBtn = e.target.closest("[data-remove-proj-image]");
      if (removeProjImgBtn) {
        const idx = Number(removeProjImgBtn.dataset.removeProjImage);
        state.projects[idx].image = "";
        saveState();
        renderEditorProjects();
        renderWebsite();
        return;
      }

      const layoutMoveBtn = e.target.closest("[data-layout-move]");
      if (layoutMoveBtn) {
        const [idxStr, dirStr] = layoutMoveBtn.dataset.layoutMove.split(":");
        const idx = Number(idxStr);
        const targetIdx = idx + Number(dirStr);
        const order = state.layout.sectionOrder;
        if (targetIdx >= 0 && targetIdx < order.length) {
          [order[idx], order[targetIdx]] = [order[targetIdx], order[idx]];
          saveState();
          renderEditorLayoutOrder();
          renderWebsite();
        }
      }
    });

    // Enter key to add skill inside skill inputs
    dom.edSkillsList.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && e.target.id.startsWith("skillInput-")) {
        e.preventDefault();
        const catIdx = e.target.id.replace("skillInput-", "");
        dom.edSkillsList.querySelector(`[data-add-skill="${catIdx}"]`)?.click();
      }
    });

    // Add Entry Buttons in Editor
    document.getElementById("btnAddEducation").addEventListener("click", () => {
      state.education.push({ id: uid(), institution: "", degree: "", duration: "", details: "" });
      saveState();
      renderEditorEducation();
      renderWebsite();
    });

    document.getElementById("btnAddSkillCategory").addEventListener("click", () => {
      state.skills.push({ id: uid(), category: "New Skill Category", items: [] });
      saveState();
      renderEditorSkills();
      renderWebsite();
    });

    document.getElementById("btnAddProject").addEventListener("click", () => {
      state.projects.push({ id: uid(), title: "", description: "", technologies: "", image: "", github: "" });
      saveState();
      renderEditorProjects();
      renderWebsite();
    });

    document.getElementById("btnAddExperience").addEventListener("click", () => {
      state.experience.push({ id: uid(), company: "", role: "", duration: "", domain: "", technologies: "", description: "" });
      saveState();
      renderEditorExperience();
      renderWebsite();
    });

    document.getElementById("btnAddCertification").addEventListener("click", () => {
      state.certifications.push({ id: uid(), name: "", organization: "", date: "", link: "" });
      saveState();
      renderEditorCertifications();
      renderWebsite();
    });

    document.getElementById("btnAddLeadership").addEventListener("click", () => {
      state.leadership.push({ id: uid(), category: "Activity", title: "", items: [] });
      saveState();
      renderEditorLeadership();
      renderWebsite();
    });

    // Modal Close Handlers
    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.getElementById(btn.dataset.closeModal).hidden = true;
      });
    });

    [dom.projectModal, dom.confirmModal].forEach((backdrop) => {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) backdrop.hidden = true;
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        dom.projectModal.hidden = true;
        dom.confirmModal.hidden = true;
        closeEditorDrawer();
      }
    });
  }

  // Initialize
  bindEvents();
  renderWebsite();
  handleScrollUI();
})();
