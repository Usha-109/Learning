// Load selected course dynamically (from localStorage or fallback example)
let selectedCourse = JSON.parse(localStorage.getItem("selectedCourse")) || {
  title: "Advanced Python Programming",
  instructor: "Dr. Eleanor Vance",
  duration: "12 weeks",
  level: "Advanced",
  price: "₹4999" // fixed fee for paid courses
};

// Render enrollment confirmation dynamically
const enrollSection = document.getElementById("enrollSection");
enrollSection.innerHTML = `
  <h1>Confirm Enrollment</h1>
  <div class="summary">
    <h2>Course Summary</h2>
    <p><strong>Course Name:</strong> ${selectedCourse.title}</p>
    <p><strong>Instructor:</strong> ${selectedCourse.instructor}</p>
    <p><strong>Duration:</strong> ${selectedCourse.duration}</p>
    <p><strong>Level:</strong> ${selectedCourse.level}</p>
    <p><strong>Price:</strong> ${selectedCourse.price}</p>
  </div>
  <div class="user">
    <h2>User Details</h2>
    <label for="userName">Name</label>
    <input type="text" id="userName" placeholder="Enter your name" required>
    <label for="userEmail">Email</label>
    <input type="email" id="userEmail" placeholder="Enter your email" required>
  </div>
  <label>
    <input type="checkbox" id="terms"> I agree to the terms and conditions
  </label>
  <button id="confirmBtn">Confirm Enroll</button>
  <button id="cancelBtn">Cancel</button>
`;

// Confirm button functionality
document.getElementById("confirmBtn").addEventListener("click", () => {
  const termsChecked = document.getElementById("terms").checked;
  const userName = document.getElementById("userName").value.trim();
  const userEmail = document.getElementById("userEmail").value.trim();

  if (!termsChecked) {
    alert("You must agree to the terms and conditions before enrolling.");
    return;
  }
  if (!userName || !userEmail) {
    alert("Please enter your name and email.");
    return;
  }

  // 👉 Check if course is Free or Paid
  if (selectedCourse.price.toLowerCase() === "free") {
    // Free course → enroll directly
    enrollSection.innerHTML = `
      <div class="success-message">
        <h2>Congratulations ${userName}, you have successfully enrolled in ${selectedCourse.title}!</h2>
        <button id="dashboardBtn">Go to Dashboard</button>
      </div>
    `;
    document.getElementById("dashboardBtn").addEventListener("click", () => {
      window.location.href = "dashboard.html"; // link to your dashboard page
    });
  } else {
    // Paid course → redirect to payment page
    alert("Redirecting to payment page...");
    // Save user details and course info in localStorage so payment page can access them
    localStorage.setItem("enrollUser", JSON.stringify({ name: userName, email: userEmail }));
    localStorage.setItem("selectedCourse", JSON.stringify(selectedCourse));
    window.location.href = "payment.html";
  }
});

// Cancel button functionality
document.getElementById("cancelBtn").addEventListener("click", () => {
  window.location.href = "courses.html"; // back to courses list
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
