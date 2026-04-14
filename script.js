const form = document.getElementById("uploadForm");
const fileInput = document.getElementById("fileInput");
const message = document.getElementById("message");

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const file = fileInput.files[0];

  if (!file) {
    message.textContent = "Please select a file.";
    message.className = "message error";
    return;
  }

  const formData = new FormData();
  formData.append("file", file);

  message.textContent = "Uploading...";
  message.className = "message";

  try {
    const response = await fetch("http://localhost:5000/api/files", {
      method: "POST",
      body: formData
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Upload failed.");
    }

    message.innerHTML = `
      Upload successful.<br>
      File ID: <strong>${result.data.id}</strong>
    `;
    message.className = "message success";
    form.reset();
  } catch (error) {
    message.textContent = error.message;
    message.className = "message error";
  }
});
