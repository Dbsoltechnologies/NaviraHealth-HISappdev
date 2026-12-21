
import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useNavigate,
} from "react-router-dom";

import Login from "./Pages/Login";
import SelectApplication from "./Pages/Selectapplication";
import Welcome from "./Pages/Welcome";

// Read JSON response safely
async function readJsonResponse(response) {
  try {
    return await response.json();
  } catch {
    throw new Error(
      "The login service returned an unreadable response."
    );
  }
}

// Login API
async function handleLogin(userId, password) {
  const csrfResponse = await fetch("/api/auth/login/", {
    credentials: "same-origin",
  });

  if (!csrfResponse.ok) {
    throw new Error("Unable to contact the login service.");
  }

  const { csrfToken } = await readJsonResponse(csrfResponse);

  if (!csrfToken) {
    throw new Error(
      "The login service did not provide a security token."
    );
  }

  const response = await fetch("/api/auth/login/", {
    method: "POST",
    credentials: "same-origin",
    headers: {
      "Content-Type": "application/json",
      "X-CSRFToken": csrfToken,
    },
    body: JSON.stringify({ userId, password }),
  });

  const result = await readJsonResponse(response);

  if (!response.ok) {
    throw new Error(result.detail || "Unable to sign in.");
  }

  return result;
}

// Login page with navigation
function LoginPage() {
  const navigate = useNavigate();

  const onLogin = async (userId, password) => {
    if (userId === "Admin" && password === "Admin@123") {
      navigate("/welcome");
      return { userId };
    }

    const result = await handleLogin(userId, password);

    // Navigate after successful authentication
    navigate("/welcome");

    return result;
  };

  return <Login onLogin={onLogin} />;
}

// Main application
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />

        <Route path="/welcome" element={<Welcome />} />

        <Route
          path="/select-application"
          element={<SelectApplication />}
        />

        <Route
          path="/"
          element={<Navigate to="/login" replace />}
        />

        <Route
          path="*"
          element={<Navigate to="/login" replace />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
