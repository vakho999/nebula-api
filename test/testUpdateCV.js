import fetch from "node-fetch";

const updateCV = async (accessToken, cvId) => {
  try {
    const res = await fetch(`http://localhost:5000/v1/cvs/${cvId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`
      },
      body: JSON.stringify({
        title: "Updated Resume Title",
        template: "classic",
        colorTheme: "green"
      })
    });
    const data = await res.json();
    console.log("Update CV:", data);
  } catch (err) {
    console.error(err);
  }
};
