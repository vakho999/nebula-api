import fetch from "node-fetch";

const partialUpdateCV = async (accessToken, cvId) => {
  try {
    const res = await fetch(`http://localhost:5000/v1/cvs/${cvId}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`
      },
      body: JSON.stringify({
        title: "New Title",
        colorTheme: "red"
      })
    });
    const data = await res.json();
    console.log("Partial Update CV:", data);
  } catch (err) {
    console.error(err);
  }
};
