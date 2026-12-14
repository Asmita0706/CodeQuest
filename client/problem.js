
const API_URL = "http://localhost:5000/api/v1/problems";

const message = document.getElementById("message");
const problemDetails = document.getElementById("problem-details");

function showText(elementId, value) {
  document.getElementById(elementId).textContent = value ?? "";
}

async function loadProblem() {
  const params = new URLSearchParams(window.location.search);
  const problemId = params.get("id");

  if (!problemId) {
    message.textContent = "No problem was selected. Please return to the problems list.";
    return;
  }

  try {
    const response = await fetch(
      `${API_URL}/${encodeURIComponent(problemId)}`
    );

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.message || "Could not load this problem.");
    }

    const problem = result.data;

    showText("problem-title", problem.title);
    showText("problem-difficulty", problem.difficulty);
    showText("problem-topic", `Topic: ${problem.topic}`);
    showText("problem-description", problem.description);

    message.hidden = true;
    problemDetails.hidden = false;
  } catch (error) {
    console.error("Problem details error:", error);
    message.textContent = error.message || "Unable to load problem details.";
  }
}

loadProblem();
