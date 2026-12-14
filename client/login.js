
const LOGIN_URL = "http://localhost:5000/api/v1/auth/login";

const loginForm = document.getElementById("login-form");
const message = document.getElementById("message");

loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  message.textContent = "Logging in...";
  message.style.color = "#c4b9d8";

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  try {
    const response = await fetch(LOGIN_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ email, password })
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Login failed.");
    }

    // Save the token for authenticated requests.
    sessionStorage.setItem("codequestToken", result.token);

    // Save non-sensitive user details for the interface.
    sessionStorage.setItem(
      "codequestUser",
      JSON.stringify(result.data)
    );

    message.textContent = `Welcome back, ${result.data.username}!`;
    message.style.color = "#86efac";

    // Go to the homepage after a short pause.
    setTimeout(() => {
      window.location.href = "index.html";
    }, 1000);
  } catch (error) {
    message.textContent =
      error.message || "Unable to connect. Please try again.";
    message.style.color = "#fca5a5";
    console.error("Login error:", error);
  }
});
