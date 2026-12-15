const sidebar = document.querySelector(".nav-sidebar");
const toggleBtn = document.querySelector(".btn-toggle-nav");

if (sidebar && toggleBtn) {
    toggleBtn.addEventListener("click", function () {
        sidebar.classList.toggle("open");
    });
}
