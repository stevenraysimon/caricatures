
// Accessible slideshow for the homepage's Instagram photos.
class InstagramSlideshowComponent extends HTMLElement {
    connectedCallback() {
        // Build the slideshow only once.
        if (!this.dataset.initialized) {
            this.dataset.initialized = 'true';

            const photos = Array.from({ length: 13 }, (_, index) => index + 1);

            this.innerHTML = `
                <div class="instagram-slideshow__frame"
                     aria-roledescription="carousel"
                     aria-label="Live caricature event photos">

                    ${photos.map((number, index) => `
                        <img
                            class="instagram-slideshow__image${index === 0 ? ' is-active' : ''}"
                            src="/images/instagram-photos/${number}.jpg"
                            alt="Live caricature event photo ${number}"
                            ${index === 0 ? 'fetchpriority="high"' : 'loading="lazy"'}
                            decoding="async">
                    `).join('')}

                    <div class="instagram-slideshow__controls">
                        <span class="instagram-slideshow__label">
                            A look at the experience
                        </span>

                        <button
                            class="instagram-slideshow__toggle"
                            type="button"
                            aria-pressed="true"
                            aria-label="Play slideshow">
                            <i class="fa fa-play" aria-hidden="true"></i>
                            <span>Play</span>
                        </button>
                    </div>
                </div>
            `;

            this.images = Array.from(
                this.querySelectorAll('.instagram-slideshow__image')
            );

            this.button = this.querySelector('.instagram-slideshow__toggle');
            this.index = 0;

            this.paused = window.matchMedia(
                '(prefers-reduced-motion: reduce)'
            ).matches;

            this.button.addEventListener('click', () => {
                this.setPaused(!this.paused);
            });
        }

        // Restore the correct state if the component reconnects.
        this.setPaused(this.paused);
    }

    setPaused(paused) {
        this.paused = paused;

        // Always clear the previous timer before changing state.
        this.stopTimer();

        this.button.setAttribute('aria-pressed', String(paused));
        this.button.setAttribute(
            'aria-label',
            paused ? 'Play slideshow' : 'Pause slideshow'
        );

        this.button.innerHTML = paused
            ? '<i class="fa fa-play" aria-hidden="true"></i><span>Play</span>'
            : '<i class="fa fa-pause" aria-hidden="true"></i><span>Pause</span>';

        if (!paused) {
            this.startTimer();
        }
    }

    startTimer() {
        this.stopTimer();

        this.timer = window.setInterval(() => {
            this.showNext();
        }, 4500);
    }

    stopTimer() {
        if (this.timer !== null) {
            window.clearInterval(this.timer);
            this.timer = null;
        }
    }

    showNext() {
        if (!this.images || this.images.length < 2) return;

        this.images[this.index].classList.remove('is-active');

        this.index = (this.index + 1) % this.images.length;

        this.images[this.index].classList.add('is-active');
    }

    disconnectedCallback() {
        this.stopTimer();
    }
}

if (!customElements.get('instagram-slideshow')) {
    customElements.define(
        'instagram-slideshow',
        InstagramSlideshowComponent
    );
}
