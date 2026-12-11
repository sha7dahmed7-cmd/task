

const card = document.getElementById("profileCard");
const studentName = document.querySelector("#studentName");
const status = document.querySelector("#status");
const skillsContainer = document.getElementById("skillsContainer");

studentName.textContent = "Shahd Ahmed";
document.querySelector("#about").innerHTML =
    "I am a <strong>PPIS student</strong> interested in programming and technology.";

let course = card.getAttribute("data-course");

card.setAttribute("title", "Student Profile Card");
card.setAttribute("data-course", "Public Policy and Information Systems");

document.querySelector("#courseInfo").textContent =
    "Major: " + card.getAttribute("data-course");

card.style.borderColor = "#315b96";
card.style.borderStyle = "solid";
const skills = ["HTML", "CSS", "JavaScript", "GitHub"];

for (let i = 0; i < skills.length; i++) {
    const skill = document.createElement("span");

    skill.textContent = skills[i];
    skill.classList.add("skill");

    skillsContainer.appendChild(skill);
}
const allSkills = document.querySelectorAll(".skill");

allSkills.forEach(function(skill) {
    skill.style.cursor = "pointer";
});
card.classList.add("card-ready");
document.getElementById("changeBtn").addEventListener("click", function() {
    studentName.textContent = "Student Profile";
    status.textContent = "Name has been changed!";
});
document.getElementById("highlightBtn").addEventListener("click", function() {
    card.classList.toggle("highlight");

    if (card.classList.contains("highlight")) {
        status.textContent = "Card is highlighted!";
    } else {
        status.textContent = "Highlight removed!";
    }
});
document.getElementById("removeBtn").addEventListener("click", function() {
    card.classList.remove("highlight");
    status.textContent = "Highlight removed!";
});
document.getElementById("moreBtn").addEventListener("click", function() {
    document.querySelector("#about").innerHTML =
        "I am studying PPIS and learning HTML, CSS, JavaScript and other technologies.";
    document.querySelector("#about").style.color = "#315b96";

    status.textContent = "More information is displayed!";
});
