function toggleMenu() {
    const navMenu = document.querySelector('.nav-menu');
    const hamburger = document.querySelector('.hamburger');

    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
}

// Agregar event listener al botón hamburguesa
document.querySelector('.hamburger').addEventListener('click', toggleMenu);

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Filter projects by category
function filterProjects(category) {
    const projects = document.querySelectorAll('[data-category]');

    projects.forEach(project => {
        if (category === 'all' || project.getAttribute('data-category') === category) {
            project.style.display = 'block';
        } else {
            project.style.display = 'none';
        }
    });
}

// Add event listeners to filter buttons
document.querySelectorAll('[data-filter]').forEach(button => {
    button.addEventListener('click', function () {
        const category = this.getAttribute('data-filter');
        filterProjects(category);
    });
});

// Modal for full-screen image view
function openImageModal(imageSrc) {
    const modal = document.createElement('div');
    modal.className = 'image-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <img src="${imageSrc}" alt="Full-screen image">
            <button class="modal-close">&times;</button>
        </div>
    `;

    document.body.appendChild(modal);

    modal.querySelector('.modal-close').addEventListener('click', () => {
        modal.remove();
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });
}

// Add click listeners to images
document.querySelectorAll('[data-modal-image]').forEach(img => {
    img.style.cursor = 'pointer';
    img.addEventListener('click', function () {
        openImageModal(this.src);
    });
});

// Contact form validation with error messages
const contactForm = document.querySelector('form[name="contact"]') || document.querySelector('form');

if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const email = this.querySelector('input[type="email"]');
        const name = this.querySelector('input[type="text"]');
        const message = this.querySelector('textarea');

        // Clear previous errors
        document.querySelectorAll('.error-message').forEach(msg => msg.remove());
        document.querySelectorAll('.input-error').forEach(input => input.classList.remove('input-error'));

        let isValid = true;

        // Validate name
        if (!name || name.value.trim() === '') {
            showError(name, 'Por favor, ingresa tu nombre');
            isValid = false;
        }

        // Validate email
        if (!email || email.value.trim() === '') {
            showError(email, 'Por favor, ingresa tu email');
            isValid = false;
        } else {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email.value)) {
                showError(email, 'Por favor, ingresa un email válido');
                isValid = false;
            }
        }

        // Validate message
        if (!message || message.value.trim() === '') {
            showError(message, 'Por favor, ingresa un mensaje');
            isValid = false;
        }

        if (isValid) {
            this.submit();
        }
    });

    function showError(input, message) {
        input.classList.add('input-error');
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.textContent = message;
        errorDiv.style.color = 'red';
        errorDiv.style.fontSize = '0.875rem';
        errorDiv.style.marginTop = '0.25rem';
        input.parentNode.insertBefore(errorDiv, input.nextSibling);
    }
}