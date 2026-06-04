const supportAreas = [
  {
    id: "attention",
    title: "Attention & Focus",
    icon: "◎",
    color: "#ef7d32",
    summary: "For students who are distracted, impulsive, restless, or have difficulty staying with a task.",
    strategies: ["visual timers", "chunked directions", "check-in cue"],
    quickIdea: "Use a short visual checklist with one direction at a time.",
    planFocus: "Reduce overload and make expectations visible.",
    referralSignal: "Difficulty persists across lessons despite structured scaffolds."
  },
  {
    id: "executive",
    title: "Executive Function",
    icon: "☑",
    color: "#e9af36",
    summary: "For students who struggle with organization, task initiation, planning, and finishing work.",
    strategies: ["first-then board", "worked example", "pack-up routine"],
    quickIdea: "Model the first step and ask the student to repeat the plan out loud.",
    planFocus: "Clarify sequence, reduce initiation barriers, and build independence.",
    referralSignal: "Challenges are affecting multiple classes and routines."
  },
  {
    id: "reading",
    title: "Reading Support",
    icon: "☰",
    color: "#3ca76d",
    summary: "For decoding, fluency, comprehension, vocabulary, or reading stamina concerns.",
    strategies: ["pre-teach vocabulary", "audio support", "paired reading"],
    quickIdea: "Preview key vocabulary and use a short reading target before the full text.",
    planFocus: "Protect access to content while identifying the reading barrier.",
    referralSignal: "Student avoids reading or shows a large gap across tasks."
  },
  {
    id: "writing",
    title: "Writing Support",
    icon: "✎",
    color: "#33a8c7",
    summary: "For planning, sentence structure, spelling, handwriting, or idea generation.",
    strategies: ["sentence frames", "oral rehearsal", "graphic organizer"],
    quickIdea: "Let the student say their sentence before writing it.",
    planFocus: "Lower language load and make the writing process more visible.",
    referralSignal: "Written output stays far below oral understanding over time."
  },
  {
    id: "math",
    title: "Math Support",
    icon: "123",
    color: "#4d73f0",
    summary: "For number sense, working memory, word problems, or multistep math difficulties.",
    strategies: ["worked example", "math talk", "problem annotation"],
    quickIdea: "Highlight the operation clue and cover unnecessary text in word problems.",
    planFocus: "Separate language demands from the underlying math skill.",
    referralSignal: "Persistent misunderstandings remain after targeted reteaching."
  },
  {
    id: "behavior",
    title: "Behavior & Self-Regulation",
    icon: "◔",
    color: "#9466df",
    summary: "For shutdown, avoidance, escalation, frustration, or support with transitions.",
    strategies: ["co-regulation script", "predictable routine", "calm corner plan"],
    quickIdea: "Offer a neutral reset script before redirecting the behavior.",
    planFocus: "Increase predictability and reduce stress triggers.",
    referralSignal: "Behaviors are intense, frequent, or interfere with safety and learning."
  },
  {
    id: "social",
    title: "Social Communication",
    icon: "◉◉",
    color: "#db6c8f",
    summary: "For turn-taking, peer interaction, group work, perspective-taking, or conversational support.",
    strategies: ["role cards", "social script", "partner preview"],
    quickIdea: "Give the student a clear role and one sentence starter before group work.",
    planFocus: "Teach the interaction explicitly instead of assuming it will happen naturally.",
    referralSignal: "The student regularly struggles to access learning through peer interaction."
  },
  {
    id: "sensory",
    title: "Sensory & Physical Needs",
    icon: "✋",
    color: "#4f83f4",
    summary: "For movement, noise sensitivity, seating, fatigue, fine motor, or sensory regulation concerns.",
    strategies: ["movement break", "noise plan", "seating choice"],
    quickIdea: "Build a proactive movement break before the student reaches overload.",
    planFocus: "Adjust the environment before expecting self-management.",
    referralSignal: "Sensory or physical needs consistently block participation."
  },
  {
    id: "language",
    title: "English Language + Learning Support",
    icon: "◌",
    color: "#2ca3c5",
    summary: "For multilingual learners who may need both language scaffolds and targeted learning support.",
    strategies: ["visual anchor", "home language bridge", "reduced language load"],
    quickIdea: "Check whether the barrier is the concept, the language, or both.",
    planFocus: "Protect dignity and avoid confusing language development with learning difficulty.",
    referralSignal: "Concerns appear in both supported language tasks and non-language-heavy tasks."
  },
  {
    id: "gifted",
    title: "Gifted & Twice Exceptional",
    icon: "★",
    color: "#f0b640",
    summary: "For advanced learners who may also show uneven attention, regulation, or output.",
    strategies: ["choice board", "depth challenge", "alternative product"],
    quickIdea: "Offer depth, complexity, or product choice before assuming noncompliance.",
    planFocus: "Balance extension with support for uneven profiles.",
    referralSignal: "A clear mismatch appears between high-level thinking and day-to-day performance."
  }
];

const savedIdeas = [
  { title: "First, Then Visual", area: "Executive Function", note: "Use for routines, transitions, and task start-up." },
  { title: "Sentence Starters for Writing", area: "Writing Support", note: "Helpful when students know the idea but cannot begin." },
  { title: "Visual Schedule", area: "Attention & Focus", note: "Supports predictability and smoother transitions." }
];

const dom = {
  needGrid: document.querySelector("#need-grid"),
  needLinks: document.querySelector("#need-links"),
  needSelect: document.querySelector("#need-select"),
  searchInput: document.querySelector("#search-input"),
  savedList: document.querySelector("#saved-list"),
  planForm: document.querySelector("#support-plan-form"),
  planOutput: document.querySelector("#plan-output"),
  concernInput: document.querySelector("#concern-input"),
  strengthInput: document.querySelector("#strength-input"),
  urgencySelect: document.querySelector("#urgency-select"),
  gradeSelect: document.querySelector("#grade-select"),
  spotlightTitle: document.querySelector("#spotlight-title"),
  spotlightCopy: document.querySelector("#spotlight-copy"),
  shuffleIdea: document.querySelector("#shuffle-idea"),
  template: document.querySelector("#need-card-template")
};

function renderSidebarLinks() {
  dom.needLinks.innerHTML = "";
  supportAreas.forEach((area) => {
    const button = document.createElement("button");
    button.textContent = area.title;
    button.addEventListener("click", () => scrollToId(area.id));
    dom.needLinks.appendChild(button);
  });
}

function renderNeedSelect() {
  supportAreas.forEach((area) => {
    const option = document.createElement("option");
    option.value = area.id;
    option.textContent = area.title;
    dom.needSelect.appendChild(option);
  });
}

function renderCards(filter = "") {
  const query = filter.trim().toLowerCase();
  const filteredAreas = supportAreas.filter((area) =>
    [area.title, area.summary, ...area.strategies].join(" ").toLowerCase().includes(query)
  );

  dom.needGrid.innerHTML = "";

  filteredAreas.forEach((area) => {
    const fragment = dom.template.content.cloneNode(true);
    const card = fragment.querySelector(".need-card");
    const icon = fragment.querySelector(".need-icon");
    const title = fragment.querySelector("h4");
    const summary = fragment.querySelector(".need-summary");
    const tags = fragment.querySelector(".strategy-tags");
    const previewButton = fragment.querySelector(".secondary-button");
    const saveButton = fragment.querySelector(".save-button");

    card.id = area.id;
    icon.textContent = area.icon;
    icon.style.background = `linear-gradient(135deg, ${area.color}, #18304e)`;
    title.textContent = area.title;
    summary.textContent = area.summary;

    area.strategies.forEach((strategy) => {
      const tag = document.createElement("span");
      tag.textContent = strategy;
      tags.appendChild(tag);
    });

    previewButton.addEventListener("click", () => {
      dom.needSelect.value = area.id;
      dom.concernInput.value = `Teacher is looking for support with ${area.title.toLowerCase()}.`;
      dom.planForm.requestSubmit();
      scrollToSection("builder");
    });

    saveButton.textContent = savedIdeas.some((item) => item.title === area.strategies[0]) ? "Saved" : "Save";
    if (saveButton.textContent === "Saved") {
      saveButton.classList.add("saved");
    }

    saveButton.addEventListener("click", () => {
      const entry = {
        title: area.strategies[0].replace(/\b\w/g, (char) => char.toUpperCase()),
        area: area.title,
        note: area.quickIdea
      };

      const exists = savedIdeas.some((item) => item.title === entry.title);
      if (!exists) {
        savedIdeas.unshift(entry);
        renderSavedIdeas();
        saveButton.textContent = "Saved";
        saveButton.classList.add("saved");
      }
    });

    dom.needGrid.appendChild(fragment);
  });
}

function renderSavedIdeas() {
  dom.savedList.innerHTML = "";
  savedIdeas.forEach((idea) => {
    const entry = document.createElement("article");
    entry.className = "saved-entry";
    entry.innerHTML = `
      <strong>${idea.title}</strong>
      <p>${idea.area}</p>
      <span>${idea.note}</span>
    `;
    dom.savedList.appendChild(entry);
  });
}

function renderPlan(event) {
  event.preventDefault();

  const area = supportAreas.find((item) => item.id === dom.needSelect.value) || supportAreas[0];
  const observation = dom.concernInput.value.trim() || "Teacher is noticing a concern but has not added details yet.";
  const strength = dom.strengthInput.value.trim() || "No strength noted yet. Invite the teacher to name one student strength to guide planning.";
  const urgency = dom.urgencySelect.value;
  const urgencyCopy = {
    routine: "Start with classroom strategies, monitor for 2-3 weeks, and look for a specific change.",
    watch: "Use targeted supports now and set a short review point with the grade-level or support team.",
    referral: "Try immediate structured supports while preparing a concise referral summary for student services."
  };

  dom.planOutput.classList.remove("empty");
  dom.planOutput.innerHTML = `
    <h4>${area.title} Support Plan</h4>
    <p><strong>Grade band:</strong> ${dom.gradeSelect.value}</p>
    <p><strong>Teacher concern:</strong> ${observation}</p>
    <div class="plan-output-grid">
      <section class="plan-block">
        <h5>Suggested first steps</h5>
        <ul>
          ${area.strategies.map((strategy) => `<li>${capitalize(strategy)}</li>`).join("")}
        </ul>
      </section>
      <section class="plan-block">
        <h5>Planning focus</h5>
        <p>${area.planFocus}</p>
        <p><strong>Student strength to build on:</strong> ${strength}</p>
      </section>
      <section class="plan-block">
        <h5>Teacher language</h5>
        <p>"Let's make the next step clearer and smaller so the student can get started successfully."</p>
      </section>
      <section class="plan-block">
        <h5>When to follow up</h5>
        <p>${urgencyCopy[urgency]}</p>
        <p><strong>Referral signal:</strong> ${area.referralSignal}</p>
      </section>
    </div>
  `;
}

function rotateSpotlight() {
  const area = supportAreas[Math.floor(Math.random() * supportAreas.length)];
  dom.spotlightTitle.textContent = capitalize(area.strategies[0]);
  dom.spotlightCopy.textContent = area.quickIdea;
}

function scrollToId(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function scrollToSection(sectionId) {
  document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function capitalize(value) {
  return value.replace(/\b\w/g, (char) => char.toUpperCase());
}

document.querySelectorAll("[data-section]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".nav-item").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    scrollToSection(button.dataset.section);
  });
});

document.querySelectorAll("[data-section-target]").forEach((button) => {
  button.addEventListener("click", () => scrollToSection(button.dataset.sectionTarget));
});

dom.searchInput.addEventListener("input", (event) => renderCards(event.target.value));
dom.planForm.addEventListener("submit", renderPlan);
dom.shuffleIdea.addEventListener("click", rotateSpotlight);
document.querySelector("#view-saved-button").addEventListener("click", () => scrollToSection("saved"));

renderSidebarLinks();
renderNeedSelect();
renderCards();
renderSavedIdeas();
rotateSpotlight();
