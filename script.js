const form = document.querySelector(".form");

// Update resume preview
function updateResume() {

    document.getElementById("pName").innerText =
        document.getElementById("name").value || "Name";

    let email = document.getElementById("email").value || "Email";
    let phone = document.getElementById("phone").value || "Phone";
    let address = document.getElementById("address").value || "Address";

    document.getElementById("pContact").innerText =
        email + " | " + phone + " | " + address;

    document.getElementById("pAbout").innerText =
        document.getElementById("about").value;

    document.getElementById("pSkills").innerText =
        document.getElementById("skills").value;

    showEducation();
    showProjects();
    showExperience();

    let template = document.getElementById("template").value;
    document.getElementById("resume").className = template;

    let color = document.getElementById("color").value;
    document.getElementById("resume").style.setProperty("--accent", color);

    let font = document.getElementById("font").value;
    document.getElementById("resume").style.fontFamily = font;

    saveData();
}

function showEducation() {

    let entries = document.querySelectorAll("#education .entry");
    let result = "";

    entries.forEach(function(entry) {
        let degree = entry.querySelector(".degree").value;
        let college = entry.querySelector(".college").value;
        let year = entry.querySelector(".year").value;

        result += "<p><b>" + degree + "</b><br>" +
                  college + " " + year + "</p>";
    });

    document.getElementById("pEducation").innerHTML = result;
}

function showProjects() {

    let entries = document.querySelectorAll("#projects .entry");
    let result = "";

    entries.forEach(function(entry) {
        let name = entry.querySelector(".projectName").value;
        let desc = entry.querySelector(".projectDesc").value;

        result += "<p><b>" + name + "</b><br>" + desc + "</p>";
    });

    document.getElementById("pProjects").innerHTML = result;
}

function showExperience() {

    let entries = document.querySelectorAll("#experience .entry");
    let result = "";

    entries.forEach(function(entry) {
        let job = entry.querySelector(".job").value;
        let company = entry.querySelector(".company").value;
        let duration = entry.querySelector(".duration").value;
        let desc = entry.querySelector(".jobDesc").value;

        result += "<p><b>" + job + "</b><br>" +
                  company + " " + duration + "<br>" +
                  desc + "</p>";
    });

    document.getElementById("pExperience").innerHTML = result;
}

function addEntry(section, html) {
    document.getElementById(section).insertAdjacentHTML("beforeend", html);
    updateResume();
}

// Add buttons
document.addEventListener("click", function(event) {

    if (event.target.id === "addEducation") {
        addEntry("education", `
            <div class="entry">
                <input class="degree" placeholder="Degree">
                <input class="college" placeholder="College">
                <input class="year" placeholder="Year">
                <button type="button" class="remove">Remove</button>
            </div>
        `);
    }

    if (event.target.id === "addProject") {
        addEntry("projects", `
            <div class="entry">
                <input class="projectName" placeholder="Project Name">
                <textarea class="projectDesc" placeholder="Description"></textarea>
                <button type="button" class="remove">Remove</button>
            </div>
        `);
    }

    if (event.target.id === "addExperience") {
        addEntry("experience", `
            <div class="entry">
                <input class="job" placeholder="Job Role">
                <input class="company" placeholder="Company">
                <input class="duration" placeholder="Duration">
                <textarea class="jobDesc" placeholder="Description"></textarea>
                <button type="button" class="remove">Remove</button>
            </div>
        `);
    }

});

//remove button
document.addEventListener("click", function(event) {
    if (event.target.classList.contains("remove")) {
        event.target.parentElement.remove();
        updateResume();
    }
});

function saveData() {
    localStorage.setItem("resumeData", form.innerHTML);
    localStorage.setItem("resumeValues", JSON.stringify({
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        address: document.getElementById("address").value,
        about: document.getElementById("about").value,
        skills: document.getElementById("skills").value,
        template: document.getElementById("template").value,
        color: document.getElementById("color").value,
        font: document.getElementById("font").value
    }));
}

function loadData() {
    let saved = localStorage.getItem("resumeValues");

    if (saved) {
        let data = JSON.parse(saved);

        for (let id in data) {
            document.getElementById(id).value = data[id];
        }

        let oldForm = localStorage.getItem("resumeData");
        if (oldForm) {
            form.innerHTML = oldForm;
        }
    }

    updateResume();
}

form.addEventListener("input", updateResume);
form.addEventListener("change", updateResume);

loadData();