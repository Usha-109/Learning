// Example dynamic course data
const courseData = {
  title: "Introduction to Python",
  lessons: [
    { title: "Introduction to Python", duration: "10 min", content: "This introductory lesson covers the basics of Python programming, including its history, key features, and setup instructions.", progress: 10, img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e" },
    { title: "Variables and Data Types", duration: "15 min", content: "Learn about Python variables, data types, and how to use them effectively.", progress: 20 },
    { title: "Control Structures", duration: "20 min", content: "Understand if-else statements, loops, and how to control program flow.", progress: 30 },
    { title: "Functions", duration: "12 min", content: "Discover how to write reusable functions in Python.", progress: 40 },
    { title: "Object-Oriented Programming", duration: "18 min", content: "Learn about classes, objects, and OOP principles in Python.", progress: 50 },
    { title: "Data Structures", duration: "25 min", content: "Explore lists, tuples, dictionaries, and sets.", progress: 60 },
    { title: "File Handling", duration: "15 min", content: "Learn how to read and write files in Python.", progress: 70 },
    { title: "Exception Handling", duration: "20 min", content: "Handle errors gracefully using try-except blocks.", progress: 80 },
    { title: "Modules and Packages", duration: "18 min", content: "Organize code with modules and packages.", progress: 90 },
    { title: "Advanced Topics", duration: "22 min", content: "Dive into advanced Python features and libraries.", progress: 100 }
  ]
};

let currentLessonIndex = 0;

// Render lesson list
const lessonList = document.getElementById("lessonList");
lessonList.innerHTML = `
  <h2>Course Content</h2>
  <ul>
    ${courseData.lessons.map((lesson, index) => `
      <li onclick="loadLesson(${index})">${lesson.title} — ${lesson.duration}</li>
    `).join("")}
  </ul>
`;

// Render lesson content
function loadLesson(index) {
  currentLessonIndex = index;
  const lesson = courseData.lessons[index];
  const lessonContent = document.getElementById("lessonContent");
  lessonContent.innerHTML = `
    <h1>${lesson.title}</h1>
    ${lesson.img ? `<img src="${lesson.img}" alt="${lesson.title}">` : ""}
    <p>${lesson.content}</p>
    <div class="progress-bar">
      <div class="progress-fill" style="width:${lesson.progress}%"></div>
    </div>
    <p>${lesson.progress}% Complete</p>
    <div class="lesson-buttons">
      <button onclick="markComplete()">Mark as Complete</button>
      <button onclick="downloadNotes()">Download Notes</button>
      <button onclick="prevLesson()">Previous Lesson</button>
      <button onclick="nextLesson()">Next Lesson</button>
    </div>
  `;
}

// Button functionality
function markComplete() {
  alert("Lesson marked as complete!");
}

function downloadNotes() {
  alert("Downloading notes for this lesson...");
}

function prevLesson() {
  if (currentLessonIndex > 0) {
    loadLesson(currentLessonIndex - 1);
  } else {
    alert("This is the first lesson.");
  }
}

function nextLesson() {
  if (currentLessonIndex < courseData.lessons.length - 1) {
    loadLesson(currentLessonIndex + 1);
  } else {
    alert("You have reached the last lesson.");
    // 👉 Redirect to progress page after last lesson
    alert("You have completed all lessons! Redirecting to your progress page...");
    window.location.href = "progress.html";
  }
}

// Initial load
loadLesson(currentLessonIndex);

// Search functionality in header
document.getElementById("searchBtn").addEventListener("click", () => {
  const query = document.getElementById("searchInput").value.toLowerCase();
  if (!query) {
    alert("Please enter a search term.");
    return;
  }
  alert(`Searching for: ${query}`);
});
