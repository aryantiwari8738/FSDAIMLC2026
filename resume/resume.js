const container = document.getElementById("container");
const btn = document.getElementById("btn");
const result = document.getElementById("result");

// Button click event
btn.addEventListener("click", function () {

    // Clear previous content
    result.innerHTML = "";

    // Create main resume div
    const resume = document.createElement("div");

    // Heading
    const name = document.createElement("h1");
    name.innerText = "Aryan Tiwari";

    const title = document.createElement("h3");
    title.innerText = "B.Tech CSE - AIML Student";

    // About
    const aboutHeading = document.createElement("h2");
    aboutHeading.innerText = "About Me";

    const about = document.createElement("p");
    about.innerText =
        "I am a Computer Science student interested in programming, web development, JavaScript, C++ and Artificial Intelligence.";

    // Education
    const educationHeading = document.createElement("h2");
    educationHeading.innerText = "Education";

    const education = document.createElement("p");
    education.innerText =
        "B.Tech in Computer Science and Engineering (AIML)";

    // Skills
    const skillsHeading = document.createElement("h2");
    skillsHeading.innerText = "Skills";

    const skills = document.createElement("p");
    skills.innerText =
        "C++, Java, JavaScript, HTML, CSS, React, Node.js, Python, DSA";

    // Projects
    const projectHeading = document.createElement("h2");
    projectHeading.innerText = "Projects";

    const project = document.createElement("p");
    project.innerText =
        "Equi-Pay - A web application for splitting rent, food and bills among roommates.";

    // Contact
    const contactHeading = document.createElement("h2");
    contactHeading.innerText = "Contact";

    const contact = document.createElement("p");
    contact.innerText =
        "Email: ankit@example.com | Phone: +91 XXXXX XXXXX";

    // Add all elements to resume
    resume.appendChild(name);
    resume.appendChild(title);

    resume.appendChild(aboutHeading);
    resume.appendChild(about);

    resume.appendChild(educationHeading);
    resume.appendChild(education);

    resume.appendChild(skillsHeading);
    resume.appendChild(skills);

    resume.appendChild(projectHeading);
    resume.appendChild(project);

    resume.appendChild(contactHeading);
    resume.appendChild(contact);

    
    result.appendChild(resume);
});