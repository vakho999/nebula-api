import fetch from "node-fetch";

const getSingleCV = async (accessToken, cvId) => {
  try {
    const res = await fetch(`http://localhost:5000/v1/cvs/${cvId}`, {
      headers: { Authorization: `Bearer ${accessToken}` }
    });
    const data = await res.json();
    console.log("Single CV:", data);
  } catch (err) {
    console.error(err);
  }
};
