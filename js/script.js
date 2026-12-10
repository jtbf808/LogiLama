/* MOBILE MENU */
/* Clicking the menu button switches data-navstate between "open" and "closed". */
/* The CSS (globals-structure.css) shows or hides the menu based on that value. */

const siteNav = document.querySelector('.site-nav');
const menuButton = document.querySelector('.menu-button');

menuButton.onclick = () => {
    if (siteNav.getAttribute('data-navstate') === 'open') {
        siteNav.setAttribute('data-navstate', 'closed');
    } else {
        siteNav.setAttribute('data-navstate', 'open');
    }
};

/* Close the menu after a link is clicked */
const navLinks = document.querySelectorAll('.site-nav a');

navLinks.forEach((link) => {
    link.onclick = () => {
        siteNav.setAttribute('data-navstate', 'closed');
    };
});


const animatedSections = document.querySelectorAll('.animate-on-scroll');

const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            scrollObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.25
});

animatedSections.forEach((section) => {
    scrollObserver.observe(section);
});
