const pages = [
  {
    id: "q1",
    title: "Q1. Don't you think that eating healthy and taking vitamins during your period would make you feel a lot better and reduce your pain significantly?",
    type: "radio",
    name: "healthyEating",
    options: [
      { value: "yes", label: "Yes" },
      { value: "no", label: "No" },
    ],
  },
  {
    id: "q2",
    title: "Q2. How often do you eat well and exercise during your period?",
    type: "radio",
    name: "eatExercise",
    options: [
      { value: "always", label: "Always" },
      { value: "sometimes", label: "Sometimes" },
      { value: "never", label: "Never" },
    ],
  },
  {
    id: "q3",
    title: "Q3. How much iron do you consume daily in milligrams?",
    type: "text",
    name: "ironIntake",
    placeholder: "mg per day",
  },
  {
    id: "q4",
    title: "Q4. How bad are your periods?",
    type: "radio",
    name: "periodSeverity",
    options: [
      { value: "really_bad", label: "Really bad" },
      { value: "pretty_bad", label: "Pretty bad" },
      { value: "not_that_bad", label: "Not that bad" },
      { value: "fine", label: "Fine" },
    ],
  },
  {
    id: "q5",
    title: "Q5. What is your age?",
    type: "radio",
    name: "age",
    options: [
      { value: "young", label: "Young" },
      { value: "middle_aged", label: "Middle-aged" },
      { value: "old", label: "Old" },
    ],
  },
];

const state = {
  currentPage: 0,
  answers: {},
};

const intro = document.getElementById("intro");
const beginBtn = document.getElementById("beginBtn");
const surveyContainer = document.getElementById("surveyContainer");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const progressText = document.getElementById("progressText");

function buildPage(page) {
  const section = document.createElement("section");
  section.className = "survey__page";
  section.id = page.id;

  const questionHeading = document.createElement("p");
  questionHeading.className = "question";
  questionHeading.textContent = page.title;
  section.appendChild(questionHeading);

  if (page.type === "radio") {
    const options = document.createElement("div");
    options.className = "options";

    page.options.forEach(option => {
      const optionWrapper = document.createElement("label");
      optionWrapper.className = "option";

      const input = document.createElement("input");
      input.type = "radio";
      input.name = page.name;
      input.value = option.value;
      input.id = `${page.id}-${option.value}`;

      input.addEventListener("change", () => {
        state.answers[page.name] = option.value;
        renderNavState();
      });

      optionWrapper.appendChild(input);

      const label = document.createElement("span");
      label.textContent = option.label;
      optionWrapper.appendChild(label);

      options.appendChild(optionWrapper);
    });

    section.appendChild(options);
  }

  if (page.type === "text") {
    const input = document.createElement("input");
    input.type = "text";
    input.name = page.name;
    input.placeholder = page.placeholder;
    input.addEventListener("input", event => {
      state.answers[page.name] = event.target.value;
      renderNavState();
    });

    section.appendChild(input);
  }

  return section;
}

function renderSurvey() {
  surveyContainer.innerHTML = "";
  pages.forEach(page => {
    surveyContainer.appendChild(buildPage(page));
  });

  showCurrentPage();
}

function showCurrentPage() {
  const pageEls = document.querySelectorAll(".survey__page");
  pageEls.forEach((el, idx) => {
    el.classList.toggle("is-visible", idx === state.currentPage);
  });

  prevBtn.disabled = state.currentPage === 0;
  nextBtn.textContent = state.currentPage === pages.length - 1 ? "Submit" : "Next →";
  progressText.textContent = `Page ${state.currentPage + 1} of ${pages.length}`;
  renderNavState();
}

function renderNavState() {
  const currentPage = pages[state.currentPage];

  if (!currentPage) {
    nextBtn.disabled = true;
    return;
  }

  if (currentPage.type === "radio") {
    nextBtn.disabled = !state.answers[currentPage.name];
    return;
  }

  if (currentPage.type === "text") {
    const value = state.answers[currentPage.name];
    nextBtn.disabled = !value || value.trim() === "";
    return;
  }

  nextBtn.disabled = false;
}

function showSummary() {
  surveyContainer.innerHTML = "";

  const summary = document.createElement("section");
  summary.className = "summary";

  const heading = document.createElement("h2");
  heading.textContent = "Thank you for your responses!";
  summary.appendChild(heading);

  surveyContainer.appendChild(summary);
  prevBtn.disabled = true;
  nextBtn.disabled = true;
  progressText.textContent = "Complete";
}

beginBtn.addEventListener("click", () => {
  intro.style.display = "none";
  surveyContainer.style.display = "block";
  document.querySelector(".survey__nav").style.display = "flex";
  document.querySelector(".survey__footer").style.display = "block";
  showCurrentPage();
});

prevBtn.addEventListener("click", () => {
  if (state.currentPage > 0) {
    state.currentPage -= 1;
    showCurrentPage();
  }
});

nextBtn.addEventListener("click", () => {
  if (state.currentPage < pages.length - 1) {
    state.currentPage += 1;
    showCurrentPage();
    return;
  }

  showSummary();
});

renderSurvey();
