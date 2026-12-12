// js/components/header-component.js
class HeaderComponent extends HTMLElement {
    constructor() {
        super();
    }

    connectedCallback() {
        this.innerHTML = `
            <header>
                <a href="/">
                    <picture>
                        <source srcset="/images/logo.webp" type="image/webp"
                            sizes="(max-width: 600px) 80vw, 250px" width="766" height="217">
                        <img src="/images/logo.png"
                            alt="Caricatures by Steven Simon" title="Caricatures by Steven Simon" class="logo"
                            style="width: 100%; height: auto;" width="766" height="217">
                    </picture>
                </a>
                <div class="hero-layout">
                    <div class="hero-copy">
                        <div class="inside-wrapper">
                            <p class="eyebrow">Live caricature entertainment</p>
                            <h1>Give Guests a Custom Caricature to Remember</h1>
                            <p class="hero-text">Hand-drawn caricatures that bring people together, spark laughs, and make weddings, parties, corporate events, and festivals even more memorable.<br><button onclick="document.dispatchEvent(new CustomEvent('openBookingModal')); gtag('event', 'book_now_click'); playSound('pop');" class="hero-button">Get a Free Quote</button></p>
                        </div><!--inside wrapper-->
                        <icon-nav-component></icon-nav-component>
                    </div>
                    <instagram-slideshow></instagram-slideshow>
                </div>
            </header>
        `;
    }
}

// Register the new element
customElements.define('header-component', HeaderComponent);
