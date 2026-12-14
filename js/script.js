(function () {
    const toggleBtn = document.querySelector('.menu-toggle');
    const navMenu = document.getElementById('nav-menu');

    if (!toggleBtn || !navMenu) return;

    toggleBtn.addEventListener('click', function () {
        const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
        toggleBtn.setAttribute('aria-expanded', String(!isExpanded));
        toggleBtn.setAttribute('aria-label', !isExpanded ? 'Menü bezárása' : 'Menü megnyitása');
        navMenu.classList.toggle('is-open', !isExpanded);
    });

    navMenu.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
            toggleBtn.setAttribute('aria-expanded', 'false');
            toggleBtn.setAttribute('aria-label', 'Menü megnyitása');
            navMenu.classList.remove('is-open');
        });
    });
})();

//email küldés

function validateForm() {
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    if (!name || !email || !message) {
        alert('Kérlek, töltsd ki az összes mezőt!');
        return false;
    }
    return true;
}

window.formbutton = window.formbutton || function () { (formbutton.q = formbutton.q || []).push(arguments) };

formbutton("create", {
    action: "https://formspree.io/f/mljngkyr",
    title: "Miben segíthetünk?",
    fields: [
        {
            type: "email",
            label: "Email cím:",
            name: "email",
            required: true,
            placeholder: "your@email.com"
        },
        {
            type: "textarea",
            label: "Üzenet:",
            name: "message",
            placeholder: "Kérdésem van",
        },
        { type: "submit" }
    ],    
});

document.getElementById("phone").innerHTML =
  '+36 ' + 'husz ' + '340 ' + '1758';