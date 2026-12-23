document.addEventListener('DOMContentLoaded', () => {
    // 1. Project Technology Filter
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            filterButtons.forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.dataset.filter;
            projectCards.forEach((card) => {
                const tags = (card.dataset.tags || '').split(' ');
                if (filter === 'all' || tags.includes(filter)) {
                    card.classList.remove('hidden');
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });

    // 2. Chart Lightbox Modal
    const modal = document.getElementById('chart-modal');
    const modalImg = document.getElementById('modal-img');
    const modalCaption = document.getElementById('modal-caption');
    const modalClose = document.getElementById('modal-close');
    const modalBackdrop = modal.querySelector('.modal-backdrop');

    function openModal(src, caption) {
        modalImg.src = src;
        modalImg.alt = caption;
        modalCaption.textContent = caption;
        modal.classList.add('open');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        modal.classList.remove('open');
        modal.setAttribute('aria-hidden', 'true');
        modalImg.src = '';
        document.body.style.overflow = '';
    }

    document.querySelectorAll('.card-media').forEach((media) => {
        media.addEventListener('click', () => {
            const src = media.dataset.chart;
            const captionKey = media.dataset.captionKey;
            const caption = (captionKey && window.getTranslation)
                ? window.getTranslation(captionKey)
                : (media.dataset.caption || '');
            if (src) openModal(src, caption);
        });
    });

    modalClose.addEventListener('click', closeModal);
    modalBackdrop.addEventListener('click', closeModal);
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('open')) {
            closeModal();
        }
    });

    // 3. One-Click Email Copy
    const copyBtn = document.getElementById('copy-email-btn');
    if (copyBtn) {
        copyBtn.addEventListener('click', async () => {
            const email = copyBtn.dataset.email;
            try {
                await navigator.clipboard.writeText(email);
                copyBtn.textContent = window.getTranslation
                    ? window.getTranslation('contact.copied')
                    : 'Copied!';
                setTimeout(() => {
                    copyBtn.textContent = window.getTranslation
                        ? window.getTranslation('contact.copyBtn')
                        : 'Copy Email';
                }, 2000);
            } catch {
                window.location.href = `mailto:${email}`;
            }
        });
    }
});