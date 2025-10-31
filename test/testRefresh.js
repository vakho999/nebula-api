import fetch from "node-fetch";

const refreshToken = async (refreshToken) => {
  try {
    const res = await fetch("http://localhost:5000/v1/auth/refresh", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refreshToken })
    });

    const data = await res.json();
    console.log("Refresh Response:", data);
  } catch (err) {
    console.error(err);
  }
};
