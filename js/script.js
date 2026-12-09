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
