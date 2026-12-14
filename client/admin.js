
const CREATE_PROBLEM_URL = "http://localhost:5000/api/v1/problems";

const problemForm = document.getElementById("problem-form");
const message = document.getElementById("message");

problemForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const token = sessionStorage.getItem("codequestToken");

  if (!token) {
    message.textContent = "Please log in before trying to create a problem.";
    message.style.color = "#fca5a5";
    return;
  }

  const problem = {
    title: document.getElementById("title").value.trim(),
    description: document.getElementById("description").value.trim(),
    difficulty: document.getElementById("difficulty").value,
    topic: document.getElementById("topic").value.trim()
  };

  message.textContent = "Creating problem...";
  message.style.color = "#c4b9d8";

  try {
    const response = await fetch(CREATE_PROBLEM_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(problem)
    });

    const result = await response.json();

    if (!response.ok) {
      if (response.status === 401) {
        throw new Error("Your session is invalid or expired. Please log in again.");
      }

      if (response.status === 403) {
        throw new Error("Access denied: only administrators can create problems.");
      }

      throw new Error(result.message || "Could not create the problem.");
    }

    message.textContent = "Problem created successfully!";
    message.style.color = "#86efac";
    problemForm.reset();
  } catch (error) {
    message.textContent =
      error.message || "Unable to connect to the server.";
    message.style.color = "#fca5a5";
    console.error("Create problem error:", error);
  }
});
