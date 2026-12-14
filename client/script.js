
const API_URL = "http://localhost:5000/api/v1/problems";

// Page elements
const problemList = document.getElementById("problem-list");
const problemsContainer = document.getElementById("problems-container");
const searchInput = document.getElementById("problem-search");

let allProblems = [];

// Safely display text received from the API
function escapeHTML(value) {
  const element = document.createElement("span");
  element.textContent = String(value ?? "");
  return element.innerHTML;
}

// Load coding problems from the backend
async function loadProblems() {
  try {
    problemsContainer.innerHTML = "<p>Loading problems...</p>";

    const response = await fetch(API_URL);
    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.message || "Could not load coding problems.");
    }

    allProblems = Array.isArray(result.data) ? result.data : [];

    renderProblems(getActiveDifficulty());
  } catch (error) {
    console.error("Error loading problems:", error);

    problemsContainer.innerHTML = `
      <p>Unable to load problems. Please check that the server is running.</p>
    `;
  }
}

// Get the currently selected difficulty
function getActiveDifficulty() {
  const activeButton = document.querySelector(".filter-button.active");
  return activeButton?.dataset.difficulty || "All";
}

// Filter and display problems
function renderProblems(difficulty = "All") {
  if (!problemList || !problemsContainer || !searchInput) {
    console.error("Problem dashboard elements are missing from index.html.");
    return;
  }

  const searchTerm = searchInput.value.trim().toLowerCase();

  const filteredProblems = allProblems.filter((problem) => {
    const title = String(problem.title || "").toLowerCase();
    const topic = String(problem.topic || "").toLowerCase();

    const matchesDifficulty =
      difficulty === "All" || problem.difficulty === difficulty;

    const matchesSearch =
      title.includes(searchTerm) || topic.includes(searchTerm);

    return matchesDifficulty && matchesSearch;
  });

  const heading = problemList.querySelector("h2");

  if (heading) {
    heading.textContent = `Coding Problems (${filteredProblems.length})`;
  }

  if (filteredProblems.length === 0) {
    problemsContainer.innerHTML = `
      <p>No matching problems found. Try another search or filter.</p>
    `;
    return;
  }

  problemsContainer.innerHTML = filteredProblems
    .map((problem) => `
      <article
        class="problem clickable-problem"
        data-id="${escapeHTML(problem._id)}"
        tabindex="0"
        role="link"
        aria-label="View ${escapeHTML(problem.title)} problem"
      >
        <h3>${escapeHTML(problem.title)}</h3>
        <p>${escapeHTML(problem.description)}</p>
        <span class="difficulty">
          ${escapeHTML(problem.difficulty)}
        </span>
        <p>Topic: ${escapeHTML(problem.topic)}</p>
        <p class="view-link">View problem →</p>
      </article>
    `)
    .join("");
}

// Handle difficulty filter buttons
document.querySelectorAll(".filter-button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter-button").forEach((item) => {
      item.classList.remove("active");
    });

    button.classList.add("active");
    renderProblems(button.dataset.difficulty);
  });
});

// Handle live search
if (searchInput) {
  searchInput.addEventListener("input", () => {
    renderProblems(getActiveDifficulty());
  });
}

// Open the selected problem's details page
function openProblem(card) {
  const problemId = card.dataset.id;

  if (!problemId) return;

  window.location.href =
    `problem.html?id=${encodeURIComponent(problemId)}`;
}

if (problemsContainer) {
  problemsContainer.addEventListener("click", (event) => {
    const card = event.target.closest(".clickable-problem");

    if (card) {
      openProblem(card);
    }
  });

  // Also allow keyboard users to open a problem card
  problemsContainer.addEventListener("keydown", (event) => {
    if (
      event.key !== "Enter" &&
      event.key !== " "
    ) {
      return;
    }

    const card = event.target.closest(".clickable-problem");

    if (card) {
      event.preventDefault();
      openProblem(card);
    }
  });
}

// Display the logged-in user's name
const userGreeting = document.getElementById("user-greeting");
const loginLink = document.getElementById("login-link");
const registerLink = document.getElementById("register-link");
const logoutButton = document.getElementById("logout-button");

function updateLoginStatus() {
  if (!userGreeting || !loginLink || !registerLink || !logoutButton) {
    return;
  }

  const savedUser = sessionStorage.getItem("codequestUser");

  if (!savedUser) {
    userGreeting.hidden = true;
    loginLink.hidden = false;
    registerLink.hidden = false;
    logoutButton.hidden = true;
    return;
  }

  try {
    const user = JSON.parse(savedUser);

    userGreeting.textContent = `Hi, ${user.username}!`;
    userGreeting.hidden = false;
    loginLink.hidden = true;
    registerLink.hidden = true;
    logoutButton.hidden = false;
  } catch (error) {
    console.error("Could not read saved user information:", error);

    sessionStorage.removeItem("codequestUser");
    sessionStorage.removeItem("codequestToken");

    userGreeting.hidden = true;
    loginLink.hidden = false;
    registerLink.hidden = false;
    logoutButton.hidden = true;
  }
}

// Log out
if (logoutButton) {
  logoutButton.addEventListener("click", () => {
    sessionStorage.removeItem("codequestToken");
    sessionStorage.removeItem("codequestUser");

    window.location.reload();
  });
}

// Start the dashboard
updateLoginStatus();
loadProblems();
