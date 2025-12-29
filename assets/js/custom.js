document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-link');
    const contentDiv = document.getElementById('content');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const page = this.getAttribute('href').substring(1) + '.html';

            // Handle Home link separately
            if (this.getAttribute('href') === '#header') {
                contentDiv.innerHTML = '';
                contentDiv.classList.remove('section-show');
                setActiveLink(this);
                return;
            }

            loadContent(page);
            setActiveLink(this);
        });
    });

    // Load default content
    loadContent('about.html');
    setActiveLink(document.querySelector('a[href="#about"]'));

    function loadContent(page) {
        fetch(page)
            .then(response => response.text())
            .then(data => {
                contentDiv.innerHTML = data;
                contentDiv.classList.add('section-show');
            })
            .catch(error => console.error('Error loading page: ', error));
    }

    function setActiveLink(activeLink) {
        navLinks.forEach(link => {
            link.classList.remove('active');
        });
        activeLink.classList.add('active');
    }
});

function toggleDescription(element) {
    // Get the next sibling element, which is the project description
    var description = element.parentNode.querySelector('.project-description');

    // Toggle the display property of the description
    if (description.style.display === 'none' || description.style.display === '') {
        description.style.display = 'block';
        description.style.height="auto";
        element.parentElement.classList.add('rotated');
    } else {
        description.style.display = 'none';
        description.style.height="0";
        element.parentElement.classList.remove('rotated');
    }
}
