import fetch from "node-fetch";

const signin = async () => {
  try {
    const res = await fetch("http://localhost:5000/v1/auth/signin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: "john@example.com",
        password: "SecurePass123!"
      })
    });

    const data = await res.json();
    console.log("Signin Response:", data);
    return data.data.tokens.accessToken;
  } catch (err) {
    console.error(err);
  }
};

signin();
