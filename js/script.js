// BLOCK 2: Billing toggle
const toggleButtons = document.querySelectorAll(".toggle-btn");
const priceValues = document.querySelectorAll(".price-value");

toggleButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const mode = btn.dataset.billing;

    toggleButtons.forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");

    priceValues.forEach((el) => {
      el.textContent = mode === "yearly" ? el.dataset.yearly : el.dataset.monthly;
    });
  });
});

// BLOCK 4: FAQ Accordion
const faqTriggers = document.querySelectorAll(".faq-trigger");

faqTriggers.forEach((trigger) => {
  trigger.addEventListener("click", () => {
    const item = trigger.closest(".faq-item");
    const panel = item.querySelector(".faq-panel");
    const isOpen = item.classList.contains("is-open");

    item.classList.toggle("is-open", !isOpen);
    trigger.setAttribute("aria-expanded", String(!isOpen));
    panel.style.maxHeight = !isOpen ? `${panel.scrollHeight}px` : "0px";
  });
});

// BLOCK 5: CTA Form (front-end demo handler)
const ctaForm = document.querySelector("#ctaForm");
const ctaStatus = document.querySelector("#ctaStatus");

if (ctaForm && ctaStatus) {
  ctaForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const emailInput = ctaForm.querySelector("input[type='email']");
    ctaStatus.textContent = `Saved for demo: ${emailInput.value} (connect your form endpoint).`;
    ctaForm.reset();
  });
}

// Demo placeholder links: prevent jumping to top on "#"
document.querySelectorAll('a[href="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
  });
});