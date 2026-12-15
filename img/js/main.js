const loginForm = document.querySelector("#login-form");
const usernameInput = document.querySelector("#username");
const passwordInput = document.querySelector("#password");
const errorModal = document.querySelector("#error-modal");
const closeModalBtn = document.querySelector("#close-modal");

const VALID_USER = "admin";
const VALID_PASS = "1234";

loginForm.addEventListener("submit", function (event) {
  // Prevent the form from refreshing the page
  event.preventDefault();

  // Read the user's input values
  const userValue = usernameInput.value.trim();
  const passValue = passwordInput.value.trim();

  // Validate credentials
  if (userValue === VALID_USER && passValue === VALID_PASS) {
    // Redirect to index.html on valid login
    window.location.href = "index.html";
  } else {
    // Show error modal and clear password field on invalid login
    showModal();
    passwordInput.value = "";
  }
});

function showModal() {
    if (errorModal) {
        errorModal.style.display = "";
        errorModal.classList.remove("hidden");
    }
}

function hideModal() {
    if (errorModal) {
        errorModal.classList.add("hidden");
        errorModal.style.display = "none";
    }
}

window.dismissModal = hideModal;

if (closeModalBtn) {
    closeModalBtn.addEventListener("click", hideModal);
}

window.addEventListener("click", function (event) {
    if (event.target === errorModal) {
        hideModal();
    }
});

if (loginForm && usernameInput && passwordInput) {
    loginForm.addEventListener("submit", function (event) {
        event.preventDefault();
        const userValue = usernameInput.value.trim();
        const passValue = passwordInput.value.trim();

        if (userValue === "admin" && passValue === "1234") {
            window.location.href = "index.html";
        } else {
            showModal();
            passwordInput.value = "";
            passwordInput.focus();
        }
    });
}

document.addEventListener("DOMContentLoaded",function(){
    const sidebar = document.querySelector(".nav-sidebar");
    const toggleBtn = document.querySelector(".btn-toggle-nav");
    console.log("Sidebar found:", sidebar);
    console.log("Button found:",toggleBtn);
    if(sidebar && toggleBtn){
        toggleBtn.addEventListener("click",function(){
            sidebar.classList.toggle("open");
            console.log("Sidebar toggled , open?"); 
            sidebar.classList.contains("open");
        });
    }
});
