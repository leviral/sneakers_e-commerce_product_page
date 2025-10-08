let data;

async function loadData() {
    const res = await fetch("./data.json");
    data = await res.json();

    loadImages();
    handleMQChange(mqTablet);
    handleThumbnails();
    loadDefaults();
}

loadData();


const hamburger = document.querySelector('.hamburger');
const closeMenu = document.querySelector('.close-menu');
const linkListContainer = document.querySelector('.nav__list-container');
const body = document.body;
const main = document.querySelector('main');
const overlay = document.querySelector('.overlay');
const navRight = document.querySelector(".nav__right");
const navBar = document.querySelector('.navbar');

hamburger.addEventListener('click', () => {
    openSidebar();
    overlay.addEventListener('click', onOverlayClick, overlayOpts);
})

closeMenu.addEventListener('click', () => {
    removeSidebar("set");
})

const overlayOpts = {
    capture: true
}

function onOverlayClick() {
    removeSidebar("set");
}

function openSidebar() {
    hamburger.classList.add("hidden");
    linkListContainer.classList.add('active');
    linkListContainer.removeAttribute("inert");
    overlay.hidden = false;
    body.classList.add('no-scroll');
    main.setAttribute("inert", "");
    footer.setAttribute("inert", "");
    navRight.setAttribute("inert", "");
}

function removeSidebar(attribute) {
    if (attribute === "set") {
        linkListContainer.setAttribute("inert", "");
    } else linkListContainer.removeAttribute("inert");
    overlay.hidden = true;
    overlay.removeEventListener('click', onOverlayClick, overlayOpts);
    hamburger.classList.remove("hidden");
    linkListContainer.classList.remove('active');
    body.classList.remove('no-scroll');
    main.removeAttribute("inert");
    footer.removeAttribute("inert");
    navRight.removeAttribute("inert");
}

const opts = {
    capture: false
}

function handleMQChange(event) {
    if (event.matches) {
        linkListContainer.removeAttribute("inert");
        imageEl.addEventListener("click", previewImage, opts);
    } else {
        linkListContainer.setAttribute("inert", "");
    }
}

const mqTablet = window.matchMedia("(min-width: 768px)");

mqTablet.addEventListener("change", (e) => {
    if (e.matches) {
        removeSidebar();
        imageEl.addEventListener("click", previewImage, opts);
    } else {
        linkListContainer.setAttribute("inert", "");
        imageEl.removeEventListener("click", previewImage, opts);
        if (document.querySelector(".image-section-preview")) {
            document.querySelector(".image-section-preview").remove();
            removePreview();
        }
        if (!overlay.hidden) {
            overlay.hidden = true;
        }
    }
});

const directionButtons = document.querySelectorAll('.arrow');

directionButtons.forEach(button => arrowButtonToggle(button));

function arrowButtonToggle(button) {
    button.addEventListener('click', () => {
        let previewImg;
        let index;
        if (document.querySelector(".image-section-preview")) {
            previewImg = document.querySelector('.image-section-preview').querySelector(".image-full");
            index = parseInt(previewImg.getAttribute('data-index'));
        } else
            index = parseInt(imageEl.getAttribute('data-index'));

        if (button.getAttribute("data-direction") === 'previous') {
            if (index > 0) {
                index -= 1;
            }
            imageEl.setAttribute('data-index', index.toString());
            imageEl.style.backgroundImage = `url(${images[index]})`;
            thumbnailContainer.querySelectorAll(".thumbnail__item").forEach(image => {
                image.classList.remove('active');
                if (image.getAttribute('data-index') === index.toString()) {
                    image.classList.add('active');
                }
            })
            if (previewImg != null) {
                previewImg.setAttribute('data-index', index.toString());
                previewImg.style.backgroundImage = `url(${images[index]})`;

                changeImage(index);
            }
        }
        if (button.getAttribute("data-direction") === 'next') {
            if (index < images.length - 1) {
                index += 1;
            }
            imageEl.setAttribute('data-index', index.toString());
            imageEl.style.backgroundImage = `url(${images[index]})`;
            thumbnailContainer.querySelectorAll(".thumbnail__item").forEach(image => {
                image.classList.remove('active');
                if (image.getAttribute('data-index') === index.toString()) {
                    image.classList.add('active');
                }
            })
            if (previewImg != null) {
                previewImg.setAttribute('data-index', index.toString());
                previewImg.style.backgroundImage = `url(${images[index]})`;

                changeImage(index);
            }
        }
    })
}

let images = [];
let thumbnails = [];
const imageEl = document.querySelector('.image-full');

function loadImages() {
    data.forEach((item) => {
        images.push(item["full-screen"]);
        thumbnails.push(item["thumbnail"]);
    });
}

function loadDefaults() {
    imageEl.style.backgroundImage = `url(${images[0]})`;
    thumbnailContainer.querySelector(".thumbnail__item").classList.add('active');
}

const checkoutAmount = document.querySelector(".prod__amount-container").querySelector("h4");
const checkoutButtons = document.querySelectorAll(".prod__amount-change");

checkoutButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        let checkoutAmountNumber = parseInt(checkoutAmount.innerText);
        if (btn.getAttribute("data-direction") === "minus") {
            if (checkoutAmountNumber > 0) {
                checkoutAmountNumber--;
                checkoutAmount.innerText = checkoutAmountNumber.toString();
            }
        }
        if (btn.getAttribute("data-direction") === "plus") {
            checkoutAmountNumber++;
            checkoutAmount.innerText = checkoutAmountNumber.toString();
        }
    })
})

const navCartContainer = document.querySelector(".nav__cart-container");
const navCartButton = document.querySelector(".nav__cart");

navCartButton.addEventListener("click", () => {
    navCartContainer.classList.toggle("active");
})

let resizeTimer;

window.addEventListener("resize", () => {
    document.body.classList.add("disable-transitions");
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        document.body.classList.remove("disable-transitions");
    }, 200);
});

const thumbnailContainer = document.querySelector(".image-thumbnail");

function handleThumbnails() {
    let index = 0;
    thumbnails.forEach(img => {
        const newThumbnail = document.createElement("div");
        newThumbnail.classList.add("thumbnail__item");
        newThumbnail.style.backgroundImage = `url(${img})`;
        newThumbnail.tabIndex = 0;
        newThumbnail.alt = "Thumbnail";
        newThumbnail.setAttribute("data-index", `${index}`);
        thumbnailContainer.appendChild(newThumbnail);
        newThumbnail.addEventListener("click", (event) => changeImage(event));
        newThumbnail.addEventListener("keydown", (event) => {
            if (event.key === "Enter") changeImage(event)
        });
        index++;
    })
}

function changeImage(input) {
    let index;
    if (input instanceof Event) {
        index = parseInt(input.target.getAttribute("data-index"));
        imageEl.style.backgroundImage = `url(${images[index]})`;
        imageEl.setAttribute("data-index", index.toString());

        if (document.querySelector(".image-section-preview")) {
            const imgPreviewContainer = document.querySelector(".image-section-preview");
            const imagePreview = imgPreviewContainer.querySelector(".image-full");
            const thumbnailContainerPreview = imgPreviewContainer.querySelector(".image-thumbnail");

            imagePreview.style.backgroundImage = `url(${images[index]})`;
            imagePreview.setAttribute("data-index", index.toString());

            thumbnailContainerPreview.querySelectorAll(".thumbnail__item").forEach(img => {
                img.classList.remove("active");
            })
            thumbnailContainer.querySelectorAll(".thumbnail__item").forEach(img => {
                img.classList.remove("active");
            })

            input.target.classList.add("active");
            thumbnailContainer.querySelectorAll(".thumbnail__item").forEach(img => {
                if (img.getAttribute("data-index") === input.target.getAttribute("data-index")) {
                    img.classList.add("active");
                }
            })
        } else {
            thumbnailContainer.querySelectorAll(".thumbnail__item").forEach(img => {
                img.classList.remove("active");
            })
            input.target.classList.add("active");
        }
    } else {
        index = input;

        if (document.querySelector(".image-section-preview")) {
            const imgPreviewContainer = document.querySelector(".image-section-preview");
            const thumbnailContainerPreview = imgPreviewContainer.querySelector(".image-thumbnail");


            let thumbnailImg;
            const thumbnailPreviewItems = thumbnailContainerPreview.querySelectorAll(".thumbnail__item");
            thumbnailPreviewItems.forEach(img => {
                img.classList.remove("active");

                if (parseInt(img.getAttribute("data-index")) === index) {
                    thumbnailImg = img;
                    img.classList.add("active");
                }
            })
            thumbnailContainer.querySelectorAll(".thumbnail__item").forEach(img => {
                img.classList.remove("active");
            })

            if (thumbnailImg) {
                thumbnailContainer.querySelectorAll(".thumbnail__item").forEach(img => {
                    if (img.getAttribute("data-index") === thumbnailImg.getAttribute("data-index")) {
                        img.classList.add("active");
                    }
                })
            }
        }
    }
}

function previewImage() {
    const imageSection = document.querySelector(".prod-image-section");
    overlay.hidden = false;
    main.setAttribute("inert", "");
    footer.setAttribute("inert", "");
    navBar.setAttribute("inert", "");


    const imageSectionCopy = imageSection.cloneNode(true);
    imageSectionCopy.classList.add("preview");
    imageSectionCopy.classList.add("image-section-preview");

    const closeButton = document.createElement("button");
    const closeMenuSVG = closeMenu.querySelector("svg");
    const copy = closeMenuSVG.cloneNode(true);
    closeButton.appendChild(copy);

    closeButton.classList.add("close-preview");
    closeButton.addEventListener("click", (event) => removePreview(event));

    imageSectionCopy.prepend(closeButton);
    imageSectionCopy.querySelector(".image-full").classList.add("preview");
    imageSectionCopy.querySelector(".image-thumbnail").classList.add("preview");
    imageSectionCopy.querySelectorAll(".arrow").forEach(arrow => {
        arrow.classList.add("preview");
        arrow.setAttribute("previewArrow", "");
        arrowButtonToggle(arrow);
    });
    imageSectionCopy.querySelectorAll(".thumbnail__item").forEach(img => {
        img.classList.add("preview");
        img.addEventListener("click", (event) => changeImage(event));
        img.addEventListener("keydown", (event) => {
            if (event.key === "Enter") changeImage(event)
        });
    });

    body.prepend(imageSectionCopy);
}

function removePreview(event) {
    if (event) {
        event.currentTarget.parentElement.remove();
    }
    overlay.hidden = true;
    main.removeAttribute("inert");
    footer.removeAttribute("inert");
    navBar.removeAttribute("inert");
}

const addCartButton = document.querySelector(".add-to-cart")
addCartButton.addEventListener("click", addToCart);

function addToCart() {
    if (parseInt(checkoutAmount.innerText) > 0) {
        if (navCartContainer.querySelector(".checkout-style"))
            navCartContainer.querySelector(".checkout-style").remove();
        if (navCartContainer.querySelector(".newOrder"))
            navCartContainer.querySelector(".newOrder").remove();
        const prodData = main.getAttribute("data-prod");
        renderCart(prodData);
        renderCartCounter(checkoutAmount.innerText);
        checkoutAmount.innerText = "0";
        navCartContainer.classList.add("active");
    }
}

const cartItemSpace = document.querySelector(".checkout-product-space");
const cartPlaceholder = document.querySelector(".empty-cart-placeholder");
const checkoutButton = document.getElementById("checkout_btn");
checkoutButton.addEventListener("click", () => {
    cartItemSpace.querySelectorAll(".cart-product-container").forEach((item) => {
        item.remove();
    })
    checkoutButton.classList.remove("active");
    cartCounterText.innerText = "";
    cartCounter.classList.remove("active");

    const checkoutMsg = document.createElement("p");
    checkoutMsg.innerText = "Thanks for your purchase!";
    checkoutMsg.classList.add("checkout-style");
    cartItemSpace.appendChild(checkoutMsg);

    const newOrderBtn = document.createElement("button");
    newOrderBtn.innerText = "Start a new order";
    newOrderBtn.classList.add("checkout_btn-style");
    newOrderBtn.classList.add("newOrder");

    newOrderBtn.addEventListener("click", () => {
        emptyCart();
        navCartContainer.querySelector(".checkout-style").remove();
        navCartContainer.querySelector(".newOrder").remove();
        navCartContainer.classList.remove("active");
    });
    cartItemSpace.appendChild(newOrderBtn);
})

function renderCart(prodData) {
    cartItemSpace.classList.add("not-empty");
    cartPlaceholder.classList.add("hidden");
    checkoutButton.classList.add("active");
    cartItemSpace.querySelectorAll(".cart-product-container").forEach(item => {
        if (item.getAttribute("data-prod") === prodData) {
            item.remove();
        }
    })

    const cartProduct = document.createElement("div");
    cartProduct.classList.add("cart-product-container");
    cartProduct.setAttribute("data-prod", prodData);
    cartProduct.setAttribute("data-amount", checkoutAmount.innerText);
    cartItemSpace.prepend(cartProduct);

    const cartItemImg = document.createElement("img");
    const cartItemTextContainer = document.createElement("div");

    const cartItemTitle = document.createElement("p");
    const cartItemPrice = document.createElement("p");
    const cartItemPriceSum = document.createElement("p");

    const deleteButton = document.createElement("button");
    deleteButton.addEventListener("click", () => emptyCart(cartProduct));

    cartItemImg.src = thumbnails[0];
    cartItemImg.alt = "";
    cartProduct.appendChild(cartItemImg);

    cartProduct.appendChild(cartItemTextContainer);
    cartProduct.appendChild(deleteButton);

    cartItemTitle.innerText = document.querySelector(".prod__title").innerText;
    cartItemTextContainer.appendChild(cartItemTitle);


    let prodPrice = document.querySelector(".prod__price").innerText;
    let priceSum = parseInt(checkoutAmount.innerText) * parseInt(prodPrice.replace("$", ""));
    prodPrice += (" x " + checkoutAmount.innerText);
    cartItemPrice.innerText = prodPrice;
    cartItemTextContainer.appendChild(cartItemPrice);

    priceSum = "$" + priceSum.toFixed(2);
    cartItemPriceSum.innerText = priceSum;
    cartItemTextContainer.appendChild(cartItemPriceSum);
}

function emptyCart(cartProduct) {
    let prodAmount;
    if (cartProduct instanceof HTMLElement) {
        cartProduct.setAttribute("data-amount", "0");
        prodAmount = cartProduct.getAttribute("data-amount");
        renderCartCounter(prodAmount);
        cartProduct.remove();
    }
    if (!cartItemSpace.querySelector(".cart-product-container")) {
        cartItemSpace.classList.remove("not-empty");
        cartPlaceholder.classList.remove("hidden");
        checkoutButton.classList.remove("active");
    }
}

const cartCounter = document.querySelector(".nav__cart-counter");
const cartCounterText = cartCounter.querySelector("p");

function renderCartCounter(prodAmount) {
    if (cartCounterText.innerText === "") {
        cartCounterText.innerText = prodAmount;
        cartCounter.classList.add("active");
    } else {
        let currentCartCounter = 0;
        cartItemSpace.querySelectorAll(".cart-product-container").forEach(item => {
            currentCartCounter += parseInt(item.getAttribute("data-amount"));
        })
        cartCounterText.innerText = currentCartCounter.toString();
        if (cartCounterText.innerText === "0") {
            cartCounterText.innerText = "";
            cartCounter.classList.remove("active");
        }
    }
}

const footer = document.getElementById("footer");
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            footer.classList.add("visible");
        } else {
            footer.classList.remove("visible");
        }
    });
}, {threshold: 1.0}); // 100% sichtbar

observer.observe(footer);