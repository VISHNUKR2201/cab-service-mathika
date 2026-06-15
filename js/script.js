window.addEventListener("load", () => {

  const preloader = document.getElementById("preloader");

  setTimeout(() => {
    preloader.style.transition = "opacity 0.5s ease";
    preloader.style.opacity = "0";

    setTimeout(() => {
      preloader.style.display = "none";
    }, 500);

  }, 3000); // 3 seconds

});

function goTo404(){
  window.location.href = "404.html";
}

  /* SCROLL EFFECT */
  window.addEventListener("scroll", () => {
    document.querySelector(".navbar")
      .classList.toggle("scrolled", window.scrollY > 50);
  });

    /* MOBILE MENU */
  const menuBtn = document.getElementById("menu-btn");
  const navLinks = document.getElementById("nav-links");

  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("open");
    menuBtn.classList.toggle("active");
  });

  /* DROPDOWN (ARROW ONLY) */
  document.querySelectorAll(".dropdown .arrow").forEach(arrow => {
    arrow.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      arrow.closest(".dropdown").classList.toggle("active");
    });
  });


/* OPEN LOGIN */
function openLogin(){
  document.getElementById("loginModal").style.display = "flex";

  isSignup = false;
  updateForm();
}

/* OPEN SIGNUP */
function openSignup(){
  document.getElementById("loginModal").style.display = "flex";

  isSignup = true;
  updateForm();
}

/* CLOSE */
function closeLogin(){
  document.getElementById("loginModal").style.display = "none";
}

let isSignup = false;

function toggleAuth(){
  isSignup = !isSignup;
  updateForm();
}

function updateForm(){

  document.getElementById("formTitle").innerText =
    isSignup ? "Create Account to Book a Ride" : "Login to Book Your Ride";

  document.getElementById("formSubtitle").innerText =
    isSignup
      ? "Sign up to book taxis, track rides and manage bookings"
      : "Enter your details to access cab booking services";

  document.getElementById("submitBtn").innerText =
    isSignup ? "Sign Up" : "Log In";

  document.getElementById("switchText").innerText =
    isSignup
      ? "Already have an account?"
      : "Don't have an account?";

  document.querySelector(".switch-text a").innerText =
    isSignup ? "Log in" : "Sign up";

  document.getElementById("fullName").style.display =
    isSignup ? "block" : "none";

  document.getElementById("phoneNumber").style.display =
    isSignup ? "block" : "none";

  document.getElementById("confirmPassword").style.display =
    isSignup ? "block" : "none";

  const btn = document.getElementById("submitBtn");

  if(isSignup){
    btn.classList.add("signup-style");
  }else{
    btn.classList.remove("signup-style");
  }

}

/* SUBMIT */
function handleAuthSubmit(event){
  event.preventDefault();
  window.location.href = "404.html";
}

/* PASSWORD TOGGLE */
function togglePassword(){
  const password = document.getElementById("loginPassword");
  const eyeIcon = document.getElementById("eyeIcon");

  if(password.type === "password"){
    password.type = "text";
    eyeIcon.classList.replace("fa-eye-slash","fa-eye");
  }else{
    password.type = "password";
    eyeIcon.classList.replace("fa-eye","fa-eye-slash");
  }
}

/* OUTSIDE CLICK CLOSE */
window.addEventListener("click", function(e){
  const modal = document.getElementById("loginModal");
  if(e.target === modal){
    modal.style.display = "none";
  }
});

/* STATS COUNTER ANIMATION */
document.addEventListener("DOMContentLoaded", () => {
  const statNumbers = document.querySelectorAll(".stat-number");
  
  const countUp = (el) => {
    const target = parseInt(el.getAttribute("data-target"), 10);
    const duration = 2000; // 2 seconds
    const startTime = performance.now();
    
    const updateCount = (timestamp) => {
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing out function
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(easeProgress * target);
      
      el.innerText = current.toLocaleString() + (el.getAttribute("data-suffix") || "");
      
      if (progress < 1) {
        requestAnimationFrame(updateCount);
      } else {
        el.innerText = target.toLocaleString() + (el.getAttribute("data-suffix") || "");
      }
    };
    
    requestAnimationFrame(updateCount);
  };
  
  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        countUp(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  
  statNumbers.forEach(num => observer.observe(num));
});

/* INTERACTIVE FARE CALCULATOR */
function calculateFare(event, elementIdPrefix = "") {
  if (event) event.preventDefault();
  
  const distanceInput = document.getElementById(elementIdPrefix + "calcDistance");
  const cabTypeSelect = document.getElementById(elementIdPrefix + "calcCabType");
  const resultDiv = document.getElementById(elementIdPrefix + "calcResult");
  const priceSpan = document.getElementById(elementIdPrefix + "calcPrice");
  
  if (!distanceInput || !cabTypeSelect || !resultDiv || !priceSpan) return;
  
  const distance = parseFloat(distanceInput.value);
  const rate = parseFloat(cabTypeSelect.value);
  
  if (isNaN(distance) || distance <= 0) {
    alert("Please enter a valid positive distance.");
    return;
  }
  
  if (isNaN(rate) || rate <= 0) {
    alert("Please select a cab category.");
    return;
  }
  
  const estimatedFare = Math.round(distance * rate);
  
  // Dynamic text bindings
  const cabClassSpan = document.getElementById(elementIdPrefix + "calcCabClass");
  const distanceSpan = document.getElementById(elementIdPrefix + "calcDistanceVal");
  
  if (cabClassSpan && cabTypeSelect.selectedIndex >= 0) {
    const selectedText = cabTypeSelect.options[cabTypeSelect.selectedIndex].text;
    const cabName = selectedText.split(" (")[0] || selectedText;
    cabClassSpan.innerText = cabName;
  }
  
  if (distanceSpan) {
    distanceSpan.innerText = distance + " km";
  }
  
  // Show result box
  resultDiv.classList.add("show");
  
  // Count up animation for fare
  let start = 0;
  const end = estimatedFare;
  const duration = 1000;
  const startTime = performance.now();
  
  const animatePrice = (timestamp) => {
    const elapsed = timestamp - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const current = Math.floor(progress * (end - start) + start);
    
    priceSpan.innerText = "₹" + current.toLocaleString();
    
    if (progress < 1) {
      requestAnimationFrame(animatePrice);
    } else {
      priceSpan.innerText = "₹" + end.toLocaleString();
    }
  };
  
  requestAnimationFrame(animatePrice);
}

/* FAQ TOGGLE */
function toggleFaq(element) {
  const answer = element.nextElementSibling;
  const icon = element.querySelector('.icon');
  
  if (answer.style.maxHeight && answer.style.maxHeight !== "0px") {
    answer.style.maxHeight = "0px";
    icon.textContent = '+';
  } else {
    // Close other FAQs in the same section
    const faqSection = element.closest('.faq-section');
    if (faqSection) {
      faqSection.querySelectorAll('.faq-answer').forEach(ans => ans.style.maxHeight = "0px");
      faqSection.querySelectorAll('.faq-question .icon').forEach(ic => ic.textContent = '+');
    }
    
    answer.style.maxHeight = answer.scrollHeight + 'px';
    icon.textContent = '-';
  }
}

/* GLOBAL SCROLL REVEAL OBSERVER */
document.addEventListener("DOMContentLoaded", () => {
  const revealElements = document.querySelectorAll(".reveal, .reveal-fade, .reveal-left, .reveal-right, .reveal-zoom");

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.05,
    rootMargin: "0px 0px -40px 0px"
  });

  revealElements.forEach(el => {
    revealObserver.observe(el);
  });
});

/* COPY PROMO CODE HELPER */
function copyPromoCode() {
  const promoText = document.getElementById("promoCodeText");
  if (!promoText) return;
  
  navigator.clipboard.writeText(promoText.innerText.trim()).then(() => {
    // Custom beautiful alert or notice
    const btn = document.querySelector(".copy-promo-btn");
    const originalHTML = btn.innerHTML;
    btn.innerHTML = '<i class="ri-check-line"></i>';
    btn.style.background = '#4CAF50';
    btn.style.color = '#fff';
    
    setTimeout(() => {
      btn.innerHTML = originalHTML;
      btn.style.background = '';
      btn.style.color = '';
    }, 2000);
  }).catch(err => {
    console.error("Failed to copy: ", err);
  });
}