// Example dynamic certificate data (course info is fixed, user inputs name and date)
const certificateData = {
  courseName: "Introduction to Data Science"
};

// Render certificate form dynamically
const certificateSection = document.getElementById("certificateSection");
certificateSection.innerHTML = `
  <h1>Certificate of Completion</h1>
  <div class="user-input">
    <label for="studentName">Enter Your Name</label>
    <input type="text" id="studentName" placeholder="Type your full name" required>
    
    <label for="completionDate">Enter Completion Date</label>
    <input type="date" id="completionDate" required>
    
    <button id="generateBtn">Generate Certificate</button>
  </div>
`;

// Generate certificate after user types their name and date
document.getElementById("generateBtn").addEventListener("click", () => {
  const studentName = document.getElementById("studentName").value.trim();
  const completionDate = document.getElementById("completionDate").value;

  if (!studentName) {
    alert("Please enter your name to generate the certificate.");
    return;
  }
  if (!completionDate) {
    alert("Please enter the completion date.");
    return;
  }

  certificateSection.innerHTML = `
    <div id="certificateContent">
      <div class="certificate-preview">
        <h2>Certificate of Completion</h2>
        <p>This certificate confirms that <strong>${studentName}</strong> has successfully completed the course <strong>‘${certificateData.courseName}’</strong>.</p>
        <p><em>Completion Date: ${completionDate}</em></p>
      </div>
      <div class="certificate-details">
        <h2>Certificate Details</h2>
        <p><strong>Student Name:</strong> ${studentName}</p>
        <p><strong>Course Name:</strong> ${certificateData.courseName}</p>
        <p><strong>Completion Date:</strong> ${completionDate}</p>
        <div class="action-buttons">
          <button id="downloadBtn">Download Certificate (PDF)</button>
          <button id="shareBtn">Share Certificate</button>
          <button id="dashboardBtn">Back to Dashboard</button>
        </div>
      </div>
    </div>
  `;

  // Download functionality (PDF via print)
  document.getElementById("downloadBtn").addEventListener("click", () => {
    window.print(); // triggers browser print dialog, user can save as PDF
  });

  // Share functionality (Web Share API)
  document.getElementById("shareBtn").addEventListener("click", async () => {
    const shareData = {
      title: "Certificate of Completion",
      text: `Certificate of Completion\nStudent: ${studentName}\nCourse: ${certificateData.courseName}\nCompletion Date: ${completionDate}`,
      url: window.location.href
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
        alert("Certificate shared successfully!");
      } else {
        alert("Sharing not supported on this browser.");
      }
    } catch (err) {
      alert("Error sharing certificate: " + err);
    }
  });

  // Back to dashboard
  document.getElementById("dashboardBtn").addEventListener("click", () => {
    window.location.href = "dashboard.html";
  });
});

// Search functionality in header
document.getElementById("searchBtn").addEventListener("click", () => {
  const query = document.getElementById("searchInput").value.toLowerCase();
  if (!query) {
    alert("Please enter a search term.");
    return;
  }
  alert(`Searching for: ${query}`);
});
