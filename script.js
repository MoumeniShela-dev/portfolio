
document.addEventListener('DOMContentLoaded', () => {
   
    // --- 1. GESTION DU MENU MOBILE ---
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.querySelectorAll('.nav-links a');
    // Fermer le menu burger automatiquement après avoir cliqué sur un lien
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (menuToggle) menuToggle.checked = false;
        });
    });
    // --- 2. FILTRAGE DYNAMIQUE DES PROJETS ---
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Retirer la classe 'active' de l'ancien bouton et l'ajouter au nouveau
            document.querySelector('.filter-btn.active').classList.remove('active');
            button.classList.add('active');
            const filterValue = button.textContent.trim().toLowerCase();
            projectCards.forEach(card => {
                // Récupérer la catégorie du projet (située dans le paragraphe de .project-info)
                const projectCategory = card.querySelector('.project-info p').textContent.trim().toLowerCase();
               
                // Adapter la correspondance des noms
                let categoryType = '';
                if (projectCategory.includes('vitrine')) categoryType = 'sites vitrine';
                else if (projectCategory.includes('commerce')) categoryType = 'e-commerce';
                else if (projectCategory.includes('app') || projectCategory.includes('application')) categoryType = 'web apps';
                else categoryType = 'site personnel';
                // Animation de filtrage
                if (filterValue === 'tous' || filterValue === categoryType) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.95)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300); // Correspond à la durée de la transition CSS
                }
            });
        });
    });
    // --- 3. LIEN ACTIF DANS LA NAVBAR AU DÉFILEMENT (SCROLL) ---
    const sections = document.querySelectorAll('section');
   
    window.addEventListener('scroll', () => {
        let currentSectionId = '';
        const scrollPosition = window.scrollY + 150; // Ajustement pour détecter la section un peu avant le haut
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });
})