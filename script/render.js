const toggleLabels = {
    "Ver menos -": "Ver mais +",
    "Ver mais +": "Ver menos -",
    "View less -": "View more +",
    "View more +": "View less -",
};

function toggleMoreLess(button) {
    let target = button.nextElementSibling;
    if (target && target.classList.contains("line")) {
        target = target.nextElementSibling;
    }
    if (!target) {
        return;
    }
    target.classList.toggle("none");
    button.innerHTML = toggleLabels[button.innerHTML] || button.innerHTML;
}

function link(href, text) {
    return `<a class="links" href="${href}" target="_blank" rel="noopener">${text}</a>`;
}

function renderResume(resume) {
    const { labels } = resume;

    document.getElementById("personal").innerHTML = resume.contacts
        .map(
            (contact) => `<li class="linha">
                <a class="contact" href="${contact.href}" target="_blank" rel="noopener">
                    ${contact.icon ? `<i class="devicon-${contact.icon}"></i>` : contact.symbol} ${contact.text}
                </a>
            </li>`
        )
        .join("");

    document.getElementById("languages").innerHTML = resume.skills
        .map(
            (skill) => `<li>
                <i class="devicon-${skill.icon} colored"></i>
                <p>${skill.name}</p>
            </li>`
        )
        .join("");

    document.getElementById("professional").innerHTML = resume.experience
        .map(
            (job) => `<li>
                <p><strong>${job.title}</strong>: ${job.period}</p>
                <button class="show-more-less" onclick="toggleMoreLess(this)">${labels.less}</button>
                <div>
                    ${job.activities.map((item) => `<p class="arrow-before"><em>${item}</em></p>`).join("")}
                    <p class="arrow-before"><em><strong>${labels.tech}:</strong> ${job.tech}</em></p>
                </div>
            </li><br>`
        )
        .join("");

    document.getElementById("projects").innerHTML = resume.projects
        .map(
            (project) => `<li>
                <p><strong>${project.title}</strong>: ${project.subtitle}</p>
                <button class="show-more-less" onclick="toggleMoreLess(this)">${labels.less}</button>
                <div>
                    ${project.items.map((item) => `<p class="arrow-before"><em>${item}</em></p>`).join("")}
                </div>
                <br>
            </li>`
        )
        .join("");

    document.getElementById("courses").innerHTML = resume.certifications
        .map(
            (cert) => `<li>
                <p><strong>${cert.name}</strong> – ${cert.institution}</p>
                <button class="show-more-less" onclick="toggleMoreLess(this)">${labels.more}</button>
                <div class="none">
                    <p class="arrow-before"><em>${cert.description}</em>
                    ${cert.link ? link(cert.link, labels.verify) : ""}</p>
                </div>
            </li>`
        )
        .join("");

    document.getElementById("complementary").innerHTML = resume.complementary
        .map((item, index) => `<li class="linha${index === 0 ? " margin-t" : ""}">${item}</li>`)
        .join("");
}
