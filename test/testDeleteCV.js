import fetch from "node-fetch";

const deleteCV = async (accessToken, cvId) => {
  try {
    const res = await fetch(`http://localhost:5000/v1/cvs/${cvId}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${accessToken}` }
    });
    const data = await res.json();
    console.log("Delete CV:", data);
  } catch (err) {
    console.error(err);
  }
};
