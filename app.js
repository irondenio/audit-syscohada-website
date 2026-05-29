document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       1. Theme Management (Dark / Light Mode)
       ========================================================================== */
    const themeToggleBtn = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;

    // Load theme preference
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;

    if (savedTheme) {
        htmlElement.setAttribute('data-theme', savedTheme);
    } else if (systemPrefersLight) {
        htmlElement.setAttribute('data-theme', 'light');
    } else {
        htmlElement.setAttribute('data-theme', 'dark');
    }

    // Toggle theme
    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        
        // Add a subtle spin effect to the toggle icon
        const icon = themeToggleBtn.querySelector('i:not([style*="display: none"])');
        if (icon) {
            icon.style.transform = 'rotate(360deg)';
            setTimeout(() => {
                icon.style.transform = '';
            }, 500);
        }
    });


    /* ==========================================================================
       2. Mobile Responsive Menu
       ========================================================================== */
    const mobileToggle = document.getElementById('mobile-nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const menuIcon = mobileToggle.querySelector('i');

    mobileToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        
        // Toggle burger vs close icon
        if (navMenu.classList.contains('active')) {
            menuIcon.className = 'fa-solid fa-xmark';
        } else {
            menuIcon.className = 'fa-solid fa-bars';
        }
    });

    // Close menu when clicking links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            menuIcon.className = 'fa-solid fa-bars';
        });
    });


    /* ==========================================================================
       3. Interactive Cycles Tab Switcher
       ========================================================================== */
    const tabButtons = document.querySelectorAll('.cycle-tab-btn');
    const cyclePanes = document.querySelectorAll('.cycle-pane');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetCycle = button.getAttribute('data-cycle');
            
            // Toggle active state in buttons
            tabButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            // Toggle active state in panes
            cyclePanes.forEach(pane => {
                pane.classList.remove('active');
                if (pane.id === `pane-${targetCycle}`) {
                    pane.classList.add('active');
                }
            });
            
            // Smoothly scroll to the content panel on mobile view
            if (window.innerWidth <= 1024) {
                const contentPanel = document.querySelector('.cycles-content-panel');
                contentPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }
        });
    });


    /* ==========================================================================
       4. FAQ Accordion Animation
       ========================================================================== */
    const faqTriggers = document.querySelectorAll('.faq-trigger');

    faqTriggers.forEach(trigger => {
        trigger.addEventListener('click', () => {
            const faqItem = trigger.parentElement;
            const faqContent = faqItem.querySelector('.faq-content');
            const isActive = faqItem.classList.contains('active');

            // Close all other FAQ items first for accordion effect
            document.querySelectorAll('.faq-item').forEach(item => {
                item.classList.remove('active');
                item.querySelector('.faq-content').style.maxHeight = null;
            });

            if (!isActive) {
                faqItem.classList.add('active');
                faqContent.style.maxHeight = faqContent.scrollHeight + "px";
            }
        });
    });


    /* ==========================================================================
       5. Dynamic WhatsApp Link Customization
       ========================================================================== */
    const nameInput = document.getElementById('name');
    const professionInput = document.getElementById('profession');
    const messageInput = document.getElementById('message');
    const whatsappBtn = document.getElementById('whatsapp-direct-btn');

    function updateWhatsAppLink() {
        const name = encodeURIComponent(nameInput.value.trim());
        const profession = encodeURIComponent(professionInput.value.trim());
        const msgText = encodeURIComponent(messageInput.value.trim());
        
        let customText = "Bonjour, je souhaite commander l'outil d'Audit Financier SYSCOHADA Excel au tarif de 50 000 FCFA.";
        
        if (name || profession) {
            customText = `Bonjour, je suis ${nameInput.value.trim()}`;
            if (professionInput.value.trim()) {
                customText += ` (${professionInput.value.trim()})`;
            }
            customText += `. Je souhaite passer commande pour l'outil d'Audit Financier Excel - SYSCOHADA Révisé.`;
            
            if (messageInput.value.trim()) {
                customText += `%0D%0AMon message : ${messageInput.value.trim()}`;
            }
        }
        
        whatsappBtn.href = `https://wa.me/237691650720?text=${customText}`;
    }

    // Attach listeners to update WhatsApp dynamic text
    nameInput.addEventListener('input', updateWhatsAppLink);
    professionInput.addEventListener('input', updateWhatsAppLink);
    messageInput.addEventListener('input', updateWhatsAppLink);


    /* ==========================================================================
       6. Secure Form Submission & Validation (With Email Fallback)
       ========================================================================== */
    const orderForm = document.getElementById('order-form');
    const submitBtn = document.getElementById('submit-btn');
    const formStatus = document.getElementById('form-status');

    orderForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Get values
        const name = nameInput.value.trim();
        const profession = professionInput.value.trim();
        const email = document.getElementById('email').value.trim();
        const comment = messageInput.value.trim();
        const consent = document.getElementById('consent').checked;
        const accessKey = orderForm.querySelector('input[name="access_key"]').value;

        if (!name || !profession || !email || !consent) {
            showStatus('Veuillez remplir tous les champs obligatoires.', 'error');
            return;
        }

        // Add loading state
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;

        // Check if Web3Forms Access Key is set to default
        if (accessKey === 'YOUR_WEB3FORMS_ACCESS_KEY_HERE') {
            // Fallback mode: Trigger direct email client with pre-filled fields
            setTimeout(() => {
                const subject = encodeURIComponent("Commande - Outil Audit Financier Excel");
                const body = encodeURIComponent(
                    `Bonjour,\n\n` +
                    `Je souhaite commander l'outil d'Audit Financier Excel SYSCOHADA.\n\n` +
                    `Détails du client :\n` +
                    `- Nom complet : ${name}\n` +
                    `- Profession / Cabinet : ${profession}\n` +
                    `- Adresse E-mail : ${email}\n\n` +
                    `Commentaire libre :\n${comment || "Aucun commentaire supplémentaire."}\n\n` +
                    `Merci de me recontacter pour finaliser l'envoi.`
                );

                // Open mailto link
                window.location.href = `mailto:adjoumbissi@gmail.com?subject=${subject}&body=${body}`;

                submitBtn.classList.remove('loading');
                submitBtn.disabled = false;
                
                showStatus('Le formulaire a été préparé pour votre client de messagerie. Si votre client ne s\'est pas ouvert automatiquement, veuillez nous contacter directement à adjoumbissi@gmail.com ou via WhatsApp.', 'success');
            }, 800);
            return;
        }

        // Web3Forms API submission
        try {
            const formData = new FormData(orderForm);
            
            // Adjust fields for Web3Forms structure
            formData.append("Nom du client", name);
            formData.append("Profession / Cabinet", profession);
            formData.append("Adresse E-mail", email);
            formData.append("Commentaires", comment);

            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                body: formData
            });

            const result = await response.json();

            if (response.status === 200 || result.success) {
                showStatus('Votre commande a bien été enregistrée ! Nous allons vous recontacter par e-mail sous peu.', 'success');
                orderForm.reset();
                updateWhatsAppLink(); // reset whatsapp text
            } else {
                throw new Error(result.message || 'Une erreur est survenue lors de l\'envoi.');
            }
        } catch (error) {
            console.error('Submission error:', error);
            
            // Ultimate fallback to mailto on API failure
            const subject = encodeURIComponent("Commande - Outil Audit Financier Excel");
            const body = encodeURIComponent(
                `Bonjour,\n\n` +
                `Je souhaite commander l'outil d'Audit Financier Excel SYSCOHADA.\n\n` +
                `Détails du client :\n` +
                `- Nom complet : ${name}\n` +
                `- Profession / Cabinet : ${profession}\n` +
                `- Adresse E-mail : ${email}\n\n` +
                `Commentaire libre :\n${comment || "Aucun commentaire."}`
            );
            
            window.location.href = `mailto:adjoumbissi@gmail.com?subject=${subject}&body=${body}`;
            
            showStatus('Envoi via le serveur impossible. Votre logiciel de messagerie a été ouvert avec les informations pré-remplies. Vous pouvez également cliquer sur le bouton WhatsApp pour valider instantanément.', 'success');
        } finally {
            submitBtn.classList.remove('loading');
            submitBtn.disabled = false;
        }
    });

    function showStatus(message, type) {
        formStatus.textContent = message;
        formStatus.className = `form-status ${type}`;
        
        // Auto scroll to status
        formStatus.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
});
