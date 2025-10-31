import fetch from "node-fetch";

const duplicateCV = async (accessToken, cvId) => {
  try {
    const res = await fetch(`http://localhost:5000/v1/cvs/${cvId}/duplicate`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`
      },
      body: JSON.stringify({ title: "Custom Copy Name" })
    });
    const data = await res.json();
    console.log("Duplicate CV:", data);
  } catch (err) {
    console.error(err);
  }
};
