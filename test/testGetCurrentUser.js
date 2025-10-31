import fetch from "node-fetch";

const getCurrentUser = async (accessToken) => {
  try {
    const res = await fetch("http://localhost:5000/v1/auth/me", {
      method: "GET",
      headers: { Authorization: `Bearer ${accessToken}` }
    });
    const data = await res.json();
    console.log("Current User:", data);
  } catch (err) {
    console.error(err);
  }
};
