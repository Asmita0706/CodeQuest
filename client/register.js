
const REGISTER_URL = "http://localhost:5000/api/v1/auth/register";

const registerForm = document.getElementById("register-form");
const message = document.getElementById("message");

registerForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  message.textContent = "Creating your account...";
  message.style.color = "#c4b9d8";

  const username = document.getElementById("username").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  try {
    const response = await fetch(REGISTER_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ username, email, password })
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Registration failed.");
    }

    message.textContent =
      "Account created successfully! You can now log in.";
    message.style.color = "#86efac";

    registerForm.reset();
  } catch (error) {
    message.textContent = error.message ||
      "Unable to connect. Please try again.";
    message.style.color = "#fca5a5";
    console.error("Registration error:", error);
  }
});
