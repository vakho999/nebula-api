import fetch from "node-fetch";

const signup = async () => {
  try {
    const res = await fetch("http://localhost:5000/v1/auth/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        fullName: "John Doe",
        email: "john@example.com",
        password: "SecurePass123!"
      })
    });

    const data = await res.json();
    console.log(data);
  } catch (err) {
    console.error("Error:", err.message);
  }
};

signup();
