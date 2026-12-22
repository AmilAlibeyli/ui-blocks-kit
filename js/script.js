
/* ========================================
   LOAD HTML BLOCKS FOR LIVE DEMO
======================================== */

async function loadDemoBlocks() {
    const container = document.querySelector("#blocks-container");

    // If there is no demo container, initialize standalone blocks.
    if (!container) {
        initializeBlocks();
        return;
    }

    const blockFiles = [
        "hero.html",
        "pricing.html",
        "testimonials.html",
        "faq.html",
        "cta.html"
    ];

    try {
        const blocks = await Promise.all(
            blockFiles.map(async (file) => {
                const response = await fetch(`html-blocks/${file}`);

                if (!response.ok) {
                    throw new Error(`Failed to load ${file}`);
                }

                return response.text();
            })
        );

        container.innerHTML = blocks.join("\n");

        initializeBlocks();

    } catch (error) {
        console.error("HTML block loading error:", error);

        container.textContent =
            "Unable to load the demo. Please run the project using a local server.";
    }
}


/* ========================================
   INITIALIZE ALL INTERACTIVE BLOCKS
======================================== */

function initializeBlocks() {
    initializePricing();
    initializeFAQ();
    initializeCTA();
    initializePlaceholderLinks();
}


/* ========================================
   BLOCK 2: PRICING - BILLING TOGGLE
======================================== */

function initializePricing() {
    const toggleButtons = document.querySelectorAll(".toggle-btn");
    const priceValues = document.querySelectorAll(".price-value");

    toggleButtons.forEach((button) => {
        const isActive = button.dataset.billing === "monthly";

        button.classList.toggle("is-active", isActive);
        button.setAttribute("aria-pressed", String(isActive));
    });

    priceValues.forEach((price) => {
        if (price.dataset.monthly !== undefined) {
            price.textContent = price.dataset.monthly;
        }
    });

    document.querySelectorAll(".period").forEach((period) => {
        period.textContent = "/mo";
    });

    toggleButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const mode = button.dataset.billing;

            if (mode !== "monthly" && mode !== "yearly") return;

            toggleButtons.forEach((btn) => {
                const isActive = btn === button;

                btn.classList.toggle("is-active", isActive);
                btn.setAttribute("aria-pressed", String(isActive));
            });

            priceValues.forEach((price) => {
                const newPrice = price.dataset[mode];

                if (newPrice !== undefined) {
                    price.textContent = newPrice;
                }
            });

            document.querySelectorAll(".period").forEach((period) => {
                period.textContent = mode === "yearly" ? "/year" : "/mo";
            });
        });
    });
}


/* ========================================
   BLOCK 4: FAQ - ACCORDION
======================================== */

function initializeFAQ() {
    const faqTriggers = document.querySelectorAll(".faq-trigger");

    faqTriggers.forEach((trigger) => {
        const item = trigger.closest(".faq-item");
        const panel = item?.querySelector(".faq-panel");

        if (!item || !panel) return;

        const isOpen = item.classList.contains("is-open");

        trigger.setAttribute("aria-expanded", String(isOpen));

        panel.style.maxHeight = isOpen
            ? `${panel.scrollHeight}px`
            : "0px";

        trigger.addEventListener("click", () => {
            const shouldOpen = !item.classList.contains("is-open");

            item.classList.toggle("is-open", shouldOpen);

            trigger.setAttribute(
                "aria-expanded",
                String(shouldOpen)
            );

            panel.style.maxHeight = shouldOpen
                ? `${panel.scrollHeight}px`
                : "0px";
        });
    });
}


/* ========================================
   BLOCK 5: CTA - DEMO FORM
======================================== */

function initializeCTA() {
    const ctaForm = document.querySelector("#ctaForm");
    const ctaStatus = document.querySelector("#ctaStatus");

    if (!ctaForm || !ctaStatus) return;

    ctaForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const emailInput = ctaForm.querySelector(
            'input[type="email"]'
        );

        if (!emailInput || !emailInput.checkValidity()) {
            emailInput?.reportValidity();
            return;
        }

        ctaStatus.textContent =
            `Saved for demo: ${emailInput.value} (connect your form endpoint).`;

        ctaForm.reset();
    });
}


/* ========================================
   PREVENT EMPTY PLACEHOLDER LINKS
======================================== */

function initializePlaceholderLinks() {
    document.querySelectorAll('a[href="#"]').forEach((link) => {
        link.addEventListener("click", (event) => {
            event.preventDefault();
        });
    });
}


/* ========================================
   START APPLICATION
======================================== */

loadDemoBlocks();
