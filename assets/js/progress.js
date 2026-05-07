// Example dynamic progress data
const progressData = {
  completion: 100,
  lessons: [
    "Introduction to Data Science",
    "Data Analysis Techniques",
    "Machine Learning Basics",
    "Deep Learning Fundamentals",
    "Data Visualization",
    "Big Data Technologies",
    "Cloud Computing for Data Science",
    "Data Ethics and Privacy",
    "Advanced Machine Learning",
    "Capstone Project"
  ],
  quizzes: [
    { title: "Introduction to Data Science (Quiz 1)", score: "90%" },
    { title: "Data Analysis Techniques (Quiz 2)", score: "85%" },
    { title: "Machine Learning Basics (Quiz 3)", score: "92%" },
    { title: "Deep Learning Fundamentals (Quiz 4)", score: "88%" },
    { title: "Data Visualization (Quiz 5)", score: "95%" },
    { title: "Big Data Technologies (Quiz 6)", score: "80%" },
    { title: "Cloud Computing for Data Science (Quiz 7)", score: "87%" },
    { title: "Data Ethics and Privacy (Quiz 8)", score: "91%" },
    { title: "Advanced Machine Learning (Quiz 9)", score: "89%" },
    { title: "Capstone Project (Quiz 10)", score: "93%" }
  ]
};

// Pagination variables
let currentPage = 1;
const itemsPerPage = 5;

// Render progress dynamically
function renderProgress() {
  const container = document.getElementById("progressSection");
  container.innerHTML = `
    <h1>Your Progress</h1>
    <h2>Course Completion</h2>
    <div class="progress-bar">
      <div class="progress-fill" style="width:${progressData.completion}%"></div>
    </div>
    <p>${progressData.completion}% Complete</p>
  `;

  // Lessons with pagination
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedLessons = progressData.lessons.slice(startIndex, endIndex);

  container.innerHTML += `
    <div class="lesson-list">
      <h2>Completed Lessons</h2>
      <ul>
        ${paginatedLessons.map(lesson => `<li>✔ ${lesson}</li>`).join("")}
      </ul>
    </div>
    <div class="pagination">
      <button onclick="prevPage()" ${currentPage === 1 ? "disabled" : ""}>Prev</button>
      <span>Page ${currentPage} of ${Math.ceil(progressData.lessons.length / itemsPerPage)}</span>
      <button onclick="nextPage()" ${currentPage === Math.ceil(progressData.lessons.length / itemsPerPage) ? "disabled" : ""}>Next</button>
    </div>
  `;

  // Quiz scores
  container.innerHTML += `
    <div class="quiz-scores">
      <h2>Quiz Scores</h2>
      <ul>
        ${progressData.quizzes.map(q => `<li>${q.title}: ${q.score}</li>`).join("")}
      </ul>
    </div>
    <div class="action-buttons">
      <button id="certificateBtn">View Certificate</button>
      <button id="dashboardBtn">Go to Dashboard</button>
    </div>
  `;

  // Button functionality
  document.getElementById("certificateBtn").addEventListener("click", () => {
    window.location.href = "certificate.html";
  });

  document.getElementById("dashboardBtn").addEventListener("click", () => {
    window.location.href = "dashboard.html";
  });
}

// Pagination functions
function prevPage() {
  if (currentPage > 1) {
    currentPage--;
    renderProgress();
  }
}

function nextPage() {
  const totalPages = Math.ceil(progressData.lessons.length / itemsPerPage);
  if (currentPage < totalPages) {
    currentPage++;
    renderProgress();
  }
}

// Initial render
renderProgress();

// Search functionality in header
document.getElementById("searchBtn").addEventListener("click", () => {
  const query = document.getElementById("searchInput").value.toLowerCase();
  if (!query) {
    alert("Please enter a search term.");
    return;
  }
  alert(`Searching for: ${query}`);
});
