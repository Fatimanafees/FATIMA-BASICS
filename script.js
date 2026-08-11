/* SHOP FILTER */

const filters = document.querySelectorAll(".filter");
const products = document.querySelectorAll(".shop-product");

filters.forEach(filter => {

    filter.addEventListener("click", () => {

        filters.forEach(btn => {
            btn.classList.remove("active");
        });

        filter.classList.add("active");

        const category = filter.dataset.filter;

        products.forEach(product => {

            if (
                category === "all" ||
                product.dataset.category === category
            ) {
                product.style.display = "";
            } else {
                product.style.display = "none";
            }

        });

    });

});


/* SHOP REVEAL */

const shopItems = document.querySelectorAll(".reveal-product");

const shopObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        }

    });

}, {
    threshold: .12
});

shopItems.forEach(item => {
    shopObserver.observe(item);
});
/* ROUTINE PAGE ANIMATION */

const routineElements = document.querySelectorAll(
    ".routine-step, .time-card, .routine-note"
);

const routineObserver = new IntersectionObserver(
    (entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {
                entry.target.classList.add("routine-visible");
            }

        });

    },
    {
        threshold: 0.15
    }
);

routineElements.forEach(element => {
    routineObserver.observe(element);
});
/* INGREDIENTS PAGE ANIMATION */

const ingredientItems = document.querySelectorAll(
    ".reveal-ingredient"
);

const ingredientObserver = new IntersectionObserver(
    (entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {
                entry.target.classList.add("ingredient-visible");
            }

        });

    },
    {
        threshold: 0.12
    }
);

ingredientItems.forEach(item => {
    ingredientObserver.observe(item);
});