// ================= DATA =================

const whyData = [
  {
    title: "Expert instructors",
    text: "Learn from industry experts with years of experience."
  },

  {
    title: "Flexible learning",
    text: "Study at your own pace, anytime, anywhere."
  },

  {
    title: "Industry-relevant courses",
    text: "Gain skills that are in demand in today’s job market."
  },

  {
    title: "Certificates on completion",
    text: "Earn a certificate upon successful completion of the course."
  }
];

const stepsData = [
  {
    title: "Choose a course",
    text: "Pick from a wide range of topics."
  },

  {
    title: "Enroll and start learning",
    text: "Access lessons instantly after enrollment."
  },

  {
    title: "Complete lessons & quizzes",
    text: "Track progress and test your knowledge."
  }
];

const reviewsData = [
  {
    name: "Sarah Miller",
    profile: "https://i.pravatar.cc/60?img=1",
    stars: 5,
    text: "This course was excellent! The instructor explained complex concepts clearly.",
    likes: 15,
    replies: 2
  },

  {
    name: "David Chen",
    profile: "https://i.pravatar.cc/60?img=2",
    stars: 4,
    text: "The course provided a good overview of data science fundamentals.",
    likes: 8,
    replies: 1
  }
];

// ================= RENDER WHY CHOOSE =================

const whyCards = document.getElementById("whyCards");

whyData.forEach(item => {

  const card = document.createElement("div");

  card.className = "card";

  card.innerHTML = `
    <h3>${item.title}</h3>
    <p>${item.text}</p>
  `;

  whyCards.appendChild(card);

});

// ================= RENDER STEPS =================

const steps = document.getElementById("steps");

stepsData.forEach(item => {

  const card = document.createElement("div");

  card.className = "card";

  card.innerHTML = `
    <h3>${item.title}</h3>
    <p>${item.text}</p>
  `;

  steps.appendChild(card);

});

// ================= RENDER REVIEWS =================

const reviewsContainer = document.getElementById("reviewsContainer");

reviewsContainer.innerHTML = reviewsData.map(review => `

  <div class="review-card">

    <div class="review-header">

      <img 
        src="${review.profile}" 
        alt="${review.name}" 
        class="profile-img"
      >

      <div>
        <h3>${review.name}</h3>

        <p>
          ${"⭐".repeat(review.stars)}
        </p>
      </div>

    </div>

    <p class="review-text">
      ${review.text}
    </p>

    <div class="review-actions">
      <span>👍 ${review.likes}</span>
      <span>💬 ${review.replies}</span>
    </div>

  </div>

`).join("");

// ================= HERO SLIDER =================

const banner = document.querySelector(".banner");

const heroImages = [
  "https://images.unsplash.com/photo-1501504905252-473c47e087f8"
];

let currentImage = 0;

function rotateHero() {

  banner.style.transition = "opacity 0.5s ease";

  banner.style.opacity = 0;

  setTimeout(() => {

    banner.style.backgroundImage = `
      linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)),
      url('${heroImages[currentImage]}')
    `;

    banner.style.backgroundSize = "cover";

    banner.style.backgroundPosition = "center";

    banner.style.opacity = 1;

    currentImage = (currentImage + 1) % heroImages.length;

  }, 500);

}

rotateHero();

setInterval(rotateHero, 5000);

// ================= SEARCH =================

document.getElementById("searchBtn").addEventListener("click", () => {

  const query = document.getElementById("searchInput").value.toLowerCase();

  if (!query) {

    alert("Please enter a search term.");

    return;

  }

  const results = whyData.filter(item =>

    item.title.toLowerCase().includes(query) ||

    item.text.toLowerCase().includes(query)

  );

  if (results.length > 0) {

    alert(
      `Found ${results.length}: ${results.map(r => r.title).join(", ")}`
    );

  } else {

    alert("No matches found.");

  }

});

// ================= BUTTONS =================

document.getElementById("browseBtn").addEventListener("click", () => {

  alert("Browse Courses clicked!");

});

document.getElementById("startBtn").addEventListener("click", () => {

  alert("Get Started clicked!");

});

document.getElementById("ctaBtn").addEventListener("click", () => {

  alert("CTA clicked!");

});