import fetch from "node-fetch";

const createCV = async (accessToken) => {
  try {
    const res = await fetch("http://localhost:5000/v1/cvs", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`
      },
      body: JSON.stringify({ title: "Software Engineer Resume" })
    });

    const data = await res.json();
    console.log("Create CV:", data);
    return data.data.id; // return CV id for other tests
  } catch (err) {
    console.error(err);
  }
};
