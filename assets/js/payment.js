// Example dynamic paid course data
const selectedCourse = {
  title: "Advanced Data Science",
  instructor: "Dr. Eleanor Harper",
  price: 4999,
  duration: "12 weeks",
  level: "Advanced"
};

// Render payment form dynamically
const paymentSection = document.getElementById("paymentSection");

paymentSection.innerHTML = `
  <h1>Course Payment</h1>

  <div class="course-summary">
    <p><strong>Course Name:</strong> ${selectedCourse.title}</p>
    <p><strong>Instructor:</strong> ${selectedCourse.instructor}</p>
    <p><strong>Duration:</strong> ${selectedCourse.duration}</p>
    <p><strong>Level:</strong> ${selectedCourse.level}</p>
    <p><strong>Price:</strong> ₹${selectedCourse.price}</p>
  </div>

  <form id="paymentForm">

    <label for="name">Full Name</label>
    <input type="text" id="name" required>

    <label for="email">Email</label>
    <input type="email" id="email" required>

    <label for="amount">Enter Amount</label>
    <input type="number" id="amount" value="${selectedCourse.price}" required>

    <label for="card">Card Number</label>
    <input type="text" id="card" placeholder="1234 5678 9012 3456" required>

    <label for="expiry">Expiry Date</label>
    <input type="month" id="expiry" required>

    <label for="cvv">CVV</label>
    <input type="password" id="cvv" maxlength="3" required>

    <button type="button" id="payBtn">Pay Now</button>
    <button type="button" id="cancelBtn">Cancel</button>

  </form>
`;

// Payment button functionality
document.getElementById("payBtn").addEventListener("click", () => {

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const amount = document.getElementById("amount").value;
  const card = document.getElementById("card").value;
  const expiry = document.getElementById("expiry").value;
  const cvv = document.getElementById("cvv").value;

  if (!name || !email || !amount || !card || !expiry || !cvv) {
    alert("Please fill all fields");
    return;
  }

  alert(`Payment Successful!
  
Name: ${name}
Amount: ₹${amount}`);

  // Redirect after payment
  window.location.href = "courses.html";
});

// Cancel button
document.getElementById("cancelBtn").addEventListener("click", () => {
  window.location.href = "courses.html";
});

// Search functionality
document.getElementById("searchBtn").addEventListener("click", () => {

  const query = document.getElementById("searchInput").value.toLowerCase();

  if (!query) {
    alert("Please enter a search term.");
    return;
  }

  alert(`Searching for: ${query}`);
});
