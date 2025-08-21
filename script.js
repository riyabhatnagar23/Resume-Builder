
document.querySelectorAll("input, textarea").forEach(el => {
  el.addEventListener("input", updatePreview);
});

function updatePreview() {
  document.getElementById("namePreview").textContent = document.getElementById("nameInput").value || "Your Name";
  document.getElementById("contactPreview").textContent = 
    (document.getElementById("emailInput").value || "Email") + " | " +
    (document.getElementById("phoneInput").value || "Phone");

  document.getElementById("aboutPreview").textContent = document.getElementById("aboutInput").value;
  document.getElementById("skillsPreview").textContent = document.getElementById("skillsInput").value;
  document.getElementById("experiencePreview").textContent = document.getElementById("experienceInput").value;
}


document.getElementById("templateSelect").addEventListener("change", function() {
  let resume = document.getElementById("resumePreview");
  resume.className = this.value;
});


function downloadPDF() {
  const element = document.getElementById("resumePreview");
  html2pdf().from(element).save("resume.pdf");
}
