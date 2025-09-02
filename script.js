document.addEventListener("DOMContentLoaded", function () {
    const skills = document.querySelectorAll(".progress div");
    skills.forEach(skill => {
        const value = skill.getAttribute("data-skill");
        setTimeout(() => {
            skill.style.width = value + "%";
        }, 300);
    });
});