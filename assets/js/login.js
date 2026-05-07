// 🔥 REPLACE THIS WITH YOUR WEB3FORMS ACCESS KEY
const ACCESS_KEY = "47e8f35f-6e42-4b57-89a7-307bc0ee8550";

// LOGIN FORM
document.getElementById("form").addEventListener("submit", function(e) {
  e.preventDefault();

  const email = this.email.value;
  const password = this.password.value;

  fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      access_key: ACCESS_KEY,
      subject: "🔐 Login Alert - EduLearn",
      from_name: "EduLearn Login",
      email: email,
      message: `User Logged In\nEmail: ${email}`
    })
  })
  .then(res => res.json())
  .then(data => {
    if (data.success) {
      alert("Login successful ✅");

      // redirect optional
      window.location.href = "index.html";
    } else {
      alert("Login failed ❌");
    }
  })
  .catch(err => {
    console.error(err);
    alert("Error occurred");
  });
});


// SIGNUP FORM
document.getElementById("signup").addEventListener("submit", function(e) {
  e.preventDefault();

  const name = this.name.value;
  const email = this.email.value;
  const password = this.password.value;

  fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      access_key: ACCESS_KEY,
      subject: "🆕 New Signup - EduLearn",
      from_name: "EduLearn Signup",
      email: email,
      message: `New User Registered\nName: ${name}\nEmail: ${email}`
    })
  })
  .then(res => res.json())
  .then(data => {
    if (data.success) {
      alert("Signup successful 🎉");

      // Switch to login form
      document.getElementById("signupForm").style.display = "none";
      document.querySelector(".login").style.display = "block";
    } else {
      alert("Signup failed ❌");
    }
  })
  .catch(err => {
    console.error(err);
    alert("Error occurred");
  });
});


// TOGGLE SIGNUP
document.getElementById("signupLink").addEventListener("click", function(e) {
  e.preventDefault();

  document.querySelector(".login").style.display = "none";
  document.getElementById("signupForm").style.display = "block";
});