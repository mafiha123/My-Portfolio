const skillSpans = document.querySelectorAll('.skill-bar span');

function animateSkills() {
    skillSpans.forEach(span => {
        const skillTop = span.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;

        if(skillTop < windowHeight - 50){
            const width = span.getAttribute('data-width');
            const color = span.getAttribute('data-color');

            span.style.width = width;
            span.style.backgroundColor = color;
        }
    });
}

window.addEventListener('scroll', animateSkills);
animateSkills(); // Run on load
