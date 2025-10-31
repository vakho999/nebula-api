import fetch from "node-fetch";

const getAllCVs = async (accessToken) => {
  try {
    const res = await fetch("http://localhost:5000/v1/cvs?page=1&limit=10", {
      headers: { Authorization: `Bearer ${accessToken}` }
    });
    const data = await res.json();
    console.log("All CVs:", data);
  } catch (err) {
    console.error(err);
  }
};
