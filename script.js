// =========================
// SMOOTH SCROLL ANIMATION
// =========================

const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {

    sections.forEach(section => {

        const sectionTop = section.getBoundingClientRect().top;

        if(sectionTop < window.innerHeight - 100){

            section.style.opacity = "1";
            section.style.transform = "translateY(0)";

        }

    });

});

// =========================
// CONTACT FORM POPUP
// =========================

const contactForm = document.querySelector(".contact-form");

contactForm.addEventListener("submit", function(e){

    e.preventDefault();

    const popup = document.createElement("div");

    popup.className = "custom-popup";

    popup.innerHTML = `

        <div class="popup-box">

            <div class="popup-image">
                <img src="images/logo.png" alt="">
            </div>

            <h2>Thank You!</h2>

            <p>Your message has been sent successfully.</p>

            <button id="closePopup">
                CLOSE
            </button>

        </div>

    `;

    document.body.appendChild(popup);

    document
    .getElementById("closePopup")
    .addEventListener("click", function(){

        popup.remove();

    });

    contactForm.reset();

});

// =========================
// LIVE SEARCH
// =========================

document
.getElementById("searchInput")
.addEventListener("keyup", searchSection);

// =========================
// SEARCH FUNCTION
// =========================

function searchSection(){

    const input = document
        .getElementById("searchInput")
        .value
        .toLowerCase()
        .trim();

    document.getElementById("home").style.display = "flex";

    document.querySelector(".profile-section")
        .style.display = "block";

    const projectsSection =
        document.getElementById("projects");

    const skillsSection =
        document.getElementById("skills");

    const aboutSection =
        document.getElementById("about");

    const updatesSection =
        document.getElementById("updates");

    const contactSection =
        document.getElementById("contact");

    const testimonialSection =
        document.querySelector(".testimonial-section");

    const projectCards =
        document.querySelectorAll(".project-card");

    const skillCards =
        document.querySelectorAll(".skill-card");

    const updateCards =
        document.querySelectorAll(".update-card");

    if(input === ""){

        projectsSection.style.display = "block";
        skillsSection.style.display = "block";
        updatesSection.style.display = "block";

        aboutSection.style.display = "flex";
        testimonialSection.style.display = "block";
        contactSection.style.display = "flex";

        projectCards.forEach(card => {
            card.style.display = "block";
        });

        skillCards.forEach(card => {
            card.style.display = "block";
        });

        updateCards.forEach(card => {
            card.style.display = "block";
        });

        return;

    }

    aboutSection.style.display = "none";
    testimonialSection.style.display = "none";
    contactSection.style.display = "none";

    projectsSection.style.display = "none";
    skillsSection.style.display = "none";
    updatesSection.style.display = "none";

    let found = false;

    projectCards.forEach(card => {

        const text = card.innerText.toLowerCase();

        if(text.includes(input)){

            card.style.display = "block";

            projectsSection.style.display = "block";

            found = true;

        }else{

            card.style.display = "none";

        }

    });

    skillCards.forEach(card => {

        const text = card.innerText.toLowerCase();

        if(text.includes(input)){

            card.style.display = "block";

            skillsSection.style.display = "block";

            found = true;

        }else{

            card.style.display = "none";

        }

    });

    updateCards.forEach(card => {

        const text = card.innerText.toLowerCase();

        if(text.includes(input)){

            card.style.display = "block";

            updatesSection.style.display = "block";

            found = true;

        }else{

            card.style.display = "none";

        }

    });

    if(!found){

        projectsSection.style.display = "none";
        skillsSection.style.display = "none";
        updatesSection.style.display = "none";

    }

}