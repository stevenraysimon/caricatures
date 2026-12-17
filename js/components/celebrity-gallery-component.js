
class CelebrityGalleryComponent extends HTMLElement {
    connectedCallback() {
        if (this.dataset.initialized) return;
        this.dataset.initialized = 'true';

        const celebrities = [
            ['Gene Simmons', 'geneSimmons.webp', 'geneSimmons.jpg', 'Celebrity caricature of professional rock star Gene Simmons by Dallas-based caricature artist Steven Simon'],
            ['Cardi B', 'cardib.webp', 'cardib.jpg', 'Celebrity caricature of rapper and pop singer Cardi B by Dallas-based caricature artist Steven Simon'],
            ['Steve Harvey', 'steveharvey.webp', 'steveharvey.jpg', 'Celebrity caricature of comedian and TV host Steve Harvey by Dallas-based caricature artist Steven Simon'],
            ['Christopher Walken', 'christopherWalken.webp', 'christopherWalken.jpg', 'Celebrity caricature of actor Christopher Walken by Dallas-based caricature artist Steven Simon'],
            ['Jackie Chan', 'jackie.webp', 'jackie.jpg', 'Celebrity caricature of country singer Jackie by Dallas-based caricature artist Steven Simon'],
            ['Morgan Freeman', 'morganFreeman.webp', 'morganFreeman.jpg', 'Celebrity caricature of actor Morgan Freeman by Dallas-based caricature artist Steven Simon'],
            ['Cynthia Erivo', 'cynthiaErivo.webp', 'cynthiaErivo.jpg', 'Celebrity caricature of actress Cynthia Erivo by Dallas-based caricature artist Steven Simon'],
            ['Katy Perry', 'katyperry.webp', 'katyperry.jpg', 'Celebrity caricature of pop singer Katy Perry by Dallas-based caricature artist Steven Simon'],
            ['Kanye West', 'kanyeWest.webp', 'kanyeWest.jpeg', 'Celebrity caricature of rapper and producer Kanye West by Dallas-based caricature artist Steven Simon'],
            ['Billie Eilish', 'billieEilish.webp', 'billieEilish.jpg', 'Celebrity caricature of alternative pop singer Billie Eilish by Dallas-based caricature artist Steven Simon'],
            ['Nick Offerman', 'nickofferman.webp', 'nickofferman.jpg', 'Celebrity caricature of actor and comedian Nick Offerman by Dallas-based caricature artist Steven Simon'],
            ['The Big Show', 'bigshow.webp', 'bigshow.jpg', 'Celebrity caricature of professional wrestler The Big Show by Dallas-based caricature artist Steven Simon']
        ];

        const slides = celebrities.map(([name, webp, jpg, alt], index) => `
            <div class="swiper-slide">
                <div class="caricature">
                    <picture>
                        <source
                            srcset="images/${webp}"
                            type="image/webp"
                            sizes="(max-width: 600px) 100vw, 25vw"
                            width="400"
                            height="450">
                        <img
                            src="images/${jpg}"
                            alt="${alt}"
                            title="${name}"
                            width="400"
                            height="450"
                            style="max-width: 100%; height: auto;"
                            ${index === 0 ? 'fetchpriority="high"' : 'loading="lazy"'}
                            decoding="async">
                    </picture>
                    <p class="text">${name}</p>
                </div>
            </div>
        `).join('');

        this.innerHTML = `
            <section class="celebrity-gallery">
                <div class="celebrity-gallery__container">
                    <div class="content celebrity-content">
                        <div class="text">
                            <p class="eyebrow">A few familiar faces</p>
                            <h2>Celebrity Caricature Examples</h2>
                            <p>Every caricature is drawn by hand in my signature black-and-white style.</p>
                        </div>
                    </div>
                    <div class="swiper celebrity-gallery__swiper">
                        <div class="swiper-wrapper">
                            ${slides}
                        </div>
                    </div>
                </div>
            </section>
        `;

        this.initializeSwiper();
    }

    async initializeSwiper() {
        try {
            await this.loadSwiper();

            if (!this.isConnected) return;

            this.swiper = new Swiper(
                this.querySelector('.celebrity-gallery__swiper'),
                {
                    slidesPerView: 1,
                    slidesPerGroup: 1,
                    spaceBetween: 20,
                    speed: 500,
                    loop: true,
                    grabCursor: true,
                    watchOverflow: true,

                    breakpoints: {
                        651: {
                            slidesPerView: 4,
                            slidesPerGroup: 1,
                            spaceBetween: 20
                        }
                    },

                    autoplay: {
                        delay: 5000,
                        disableOnInteraction: false,
                        pauseOnMouseEnter: true
                    },

                    a11y: {
                        enabled: true
                    },

                    on: {
                        init: function () {
                            this.el.setAttribute('aria-label', 'Celebrity caricature gallery');
                        }
                    }
                }
            );
        } catch (error) {
            console.error('Celebrity gallery could not initialize:', error);
        }
    }

    loadSwiper() {
        if (window.Swiper) return Promise.resolve();

        if (this.swiperPromise) return this.swiperPromise;

        this.swiperPromise = new Promise((resolve, reject) => {
            if (!document.querySelector('#swiper-css')) {
                const css = document.createElement('link');
                css.id = 'swiper-css';
                css.rel = 'stylesheet';
                css.href = 'https://cdn.jsdelivr.net/npm/swiper@11.2.10/swiper-bundle.min.css';
                document.head.appendChild(css);
            }

            const existingScript = document.querySelector('#swiper-js');

            if (existingScript) {
                if (window.Swiper) {
                    resolve();
                } else {
                    existingScript.addEventListener('load', resolve, { once: true });
                    existingScript.addEventListener('error', reject, { once: true });
                }
                return;
            }

            const script = document.createElement('script');
            script.id = 'swiper-js';
            script.src = 'https://cdn.jsdelivr.net/npm/swiper@11.2.10/swiper-bundle.min.js';
            script.onload = resolve;
            script.onerror = reject;
            document.head.appendChild(script);
        });

        return this.swiperPromise;
    }

    disconnectedCallback() {
        if (this.swiper) {
            this.swiper.destroy(true, true);
            this.swiper = null;
        }
    }
}

customElements.define('celebrity-gallery', CelebrityGalleryComponent);
