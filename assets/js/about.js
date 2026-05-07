// About page content data
const aboutData = [
  {
    title: "Our Mission",
    text: "At EduStream, our mission is to democratize education by providing accessible, high-quality online courses to learners worldwide. We believe that education should be a right, not a privilege, and we are committed to breaking down barriers to learning."
  },
  {
    title: "Our Vision",
    text: "Our vision is to become the leading online learning platform, empowering individuals to achieve their personal and professional goals through education. We strive to create a vibrant learning community where students can connect, collaborate, and grow together."
  },
  {
    title: "Our Story",
    text: "EduStream was founded in 2018 by a group of passionate educators and technology enthusiasts who recognized the potential of online learning to transform lives. Starting with a small selection of courses, we have grown into a comprehensive platform offering a wide range of subjects and skill-building programs."
  },
  {
    title: "Our Team",
    text: "Our team consists of experienced educators, subject matter experts, and dedicated support staff who are committed to providing the best possible learning experience. We are passionate about education and believe in the power of knowledge to change the world."
  },
  {
    title: "Achievements",
    text: "EduStream has been recognized for its commitment to quality education and innovation in online learning. We have received numerous awards and accolades, including being named one of the top online learning platforms by several industry publications."
  }
];

// Render About content dynamically
const aboutContent = document.getElementById("aboutContent");
aboutData.forEach(section => {
  const div = document.createElement("div");
  div.className = "about-section";
  div.innerHTML = `<h2>${section.title}</h2><p>${section.text}</p>`;
  aboutContent.appendChild(div);
});

// Search functionality (same header behavior)
document.getElementById("searchBtn").addEventListener("click", () => {
  const query = document.getElementById("searchInput").value.toLowerCase();
  if (!query) {
    alert("Please enter a search term.");
    return;
  }
  const results = aboutData.filter(item => item.title.toLowerCase().includes(query) || item.text.toLowerCase().includes(query));
  if (results.length > 0) {
    alert(`Found ${results.length} matching section(s): ${results.map(r => r.title).join(", ")}`);
  } else {
    alert("No matches found.");
  }
});
