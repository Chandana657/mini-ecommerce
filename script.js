// =====================================================
// PRODUCT DATA
// =====================================================

let allProducts = [];
let displayedProducts = [];

let cart = JSON.parse(
    localStorage.getItem("cart")
) || [];

let selectedCategory = "All";


// =====================================================
// DOM ELEMENTS
// =====================================================

const productsContainer =
    document.getElementById("productsContainer");

const loading =
    document.getElementById("loading");

const noProducts =
    document.getElementById("noProducts");

const searchInput =
    document.getElementById("searchInput");

const searchBtn =
    document.getElementById("searchBtn");

const sortSelect =
    document.getElementById("sortSelect");

const cartBtn =
    document.getElementById("cartBtn");

const cartSidebar =
    document.getElementById("cartSidebar");

const cartOverlay =
    document.getElementById("cartOverlay");

const closeCart =
    document.getElementById("closeCart");

const cartItems =
    document.getElementById("cartItems");

const cartCount =
    document.getElementById("cartCount");

const cartTotal =
    document.getElementById("cartTotal");

const checkoutBtn =
    document.getElementById("checkoutBtn");

const productModal =
    document.getElementById("productModal");

const productDetails =
    document.getElementById("productDetails");

const closeModal =
    document.getElementById("closeModal");

const checkoutModal =
    document.getElementById("checkoutModal");

const closeCheckout =
    document.getElementById("closeCheckout");

const checkoutTotal =
    document.getElementById("checkoutTotal");

const checkoutForm =
    document.getElementById("checkoutForm");

const successMessage =
    document.getElementById("successMessage");

const continueShopping =
    document.getElementById("continueShopping");

const shopNowBtn =
    document.getElementById("shopNowBtn");


// =====================================================
// FORMAT PRICE
// =====================================================

function formatPrice(price) {

    return "₹" +
        price.toLocaleString("en-IN");

}


// =====================================================
// FETCH PRODUCTS
// =====================================================

async function getProducts() {

    try {

        loading.classList.remove("hidden");


        const response = await fetch(
            "https://dummyjson.com/products?limit=100"
        );


        if (!response.ok) {

            throw new Error(
                "Failed to fetch products"
            );

        }


        const data =
            await response.json();


        // =================================================
        // CONVERT API CATEGORIES
        // =================================================

        allProducts =
            data.products

                .map(function(product) {


                    let category = "";


                    // CLOTHING
                    if (

                        product.category ===
                            "mens-shirts"

                        ||

                        product.category ===
                            "womens-dresses"

                        ||

                        product.category ===
                            "tops"

                    ) {

                        category =
                            "Clothing";

                    }


                    // SHOES
                    else if (

                        product.category ===
                            "mens-shoes"

                        ||

                        product.category ===
                            "womens-shoes"

                    ) {

                        category =
                            "Shoes";

                    }


                    // ELECTRONICS
                    else if (

                        product.category ===
                            "laptops"

                        ||

                        product.category ===
                            "smartphones"

                        ||

                        product.category ===
                            "tablets"

                        ||

                        product.category ===
                            "mobile-accessories"

                    ) {

                        category =
                            "Electronics";

                    }


                    // ACCESSORIES
                    else if (

                        product.category ===
                            "sunglasses"

                        ||

                        product.category ===
                            "womens-jewellery"

                        ||

                        product.category ===
                            "womens-bags"

                        ||

                        product.category ===
                            "mens-watches"

                        ||

                        product.category ===
                            "womens-watches"

                        ||

                        product.category ===
                            "sports-accessories"

                    ) {

                        category =
                            "Accessories";

                    }


                    // Ignore products that don't
                    // belong to our four categories

                    else {

                        return null;

                    }


                    return {

                        id: product.id,

                        name: product.title,

                        price:
                            Math.round(
                                product.price * 85
                            ),

                        category:
                            category,

                        rating:
                            product.rating,

                        image:
                            product.thumbnail,

                        description:
                            product.description

                    };

                })

                .filter(function(product) {

                    return product !== null;

                });


        // Initially show all products

        displayedProducts =
            [...allProducts];


        displayProducts(
            displayedProducts
        );

    }


    catch (error) {

        console.log(
            "Error:",
            error
        );


        productsContainer.innerHTML = `

            <div style="
                text-align:center;
                width:100%;
                padding:40px;
            ">

                <h3>
                    Failed to load products 😔
                </h3>

                <p>
                    Please check your internet
                    connection and try again.
                </p>

            </div>

        `;

    }


    finally {

        loading.classList.add(
            "hidden"
        );

    }

}


// =====================================================
// DISPLAY PRODUCTS
// =====================================================

function displayProducts(productList) {

    productsContainer.innerHTML = "";


    if (productList.length === 0) {

        noProducts.classList.remove(
            "hidden"
        );

        return;

    }


    noProducts.classList.add(
        "hidden"
    );


    productList.forEach(
        function(product) {


            const card =
                document.createElement(
                    "div"
                );


            card.classList.add(
                "product-card"
            );


            card.innerHTML = `

                <img
                    src="${product.image}"
                    alt="${product.name}"
                    class="product-image"
                >


                <div class="product-info">


                    <span
                        class="product-category">

                        ${product.category}

                    </span>


                    <h3
                        class="product-name">

                        ${product.name}

                    </h3>


                    <div
                        class="product-rating">

                        ⭐ ${product.rating}

                    </div>


                    <div
                        class="product-price">

                        ${formatPrice(
                            product.price
                        )}

                    </div>


                    <div
                        class="product-buttons">


                        <button
                            class="view-btn"
                            onclick="
                                showProductDetails(
                                    ${product.id}
                                )
                            ">

                            View

                        </button>


                        <button
                            class="add-cart-btn"
                            onclick="
                                addToCart(
                                    ${product.id}
                                )
                            ">

                            Add Cart

                        </button>


                    </div>


                </div>

            `;


            productsContainer.appendChild(
                card
            );

        }
    );

}


// =====================================================
// SEARCH PRODUCTS
// =====================================================

function searchProducts() {

    const searchText =
        searchInput.value
            .toLowerCase()
            .trim();


    displayedProducts =
        allProducts.filter(
            function(product) {


                const matchesSearch =
                    product.name
                        .toLowerCase()
                        .includes(searchText);


                const matchesCategory =
                    selectedCategory === "All"

                    ||

                    product.category ===
                        selectedCategory;


                return (
                    matchesSearch &&
                    matchesCategory
                );

            }
        );


    applySorting();

}


// =====================================================
// CATEGORY FILTER
// =====================================================

function filterByCategory(category) {

    selectedCategory =
        category;

    searchProducts();

}


// =====================================================
// SORT PRODUCTS
// =====================================================

function applySorting() {

    const sortValue =
        sortSelect.value;


    if (sortValue === "low") {

        displayedProducts.sort(
            function(a, b) {

                return a.price -
                    b.price;

            }
        );

    }


    else if (sortValue === "high") {

        displayedProducts.sort(
            function(a, b) {

                return b.price -
                    a.price;

            }
        );

    }


    else if (sortValue === "rating") {

        displayedProducts.sort(
            function(a, b) {

                return b.rating -
                    a.rating;

            }
        );

    }


    displayProducts(
        displayedProducts
    );

}


// =====================================================
// ADD TO CART
// =====================================================

function addToCart(productId) {

    const product =
        allProducts.find(
            function(product) {

                return product.id ===
                    productId;

            }
        );


    if (!product) {

        return;

    }


    const existingItem =
        cart.find(
            function(item) {

                return item.id ===
                    productId;

            }
        );


    if (existingItem) {

        existingItem.quantity++;

    }


    else {

        cart.push({

            ...product,

            quantity: 1

        });

    }


    saveCart();

    updateCart();


    alert(
        `${product.name} added to cart!`
    );

}


// =====================================================
// SAVE CART
// =====================================================

function saveCart() {

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

}


// =====================================================
// UPDATE CART
// =====================================================

function updateCart() {

    cartItems.innerHTML = "";


    if (cart.length === 0) {

        cartItems.innerHTML = `

            <p style="
                text-align:center;
            ">

                Your cart is empty 🛒

            </p>

        `;

    }


    cart.forEach(
        function(item) {


            const cartItem =
                document.createElement(
                    "div"
                );


            cartItem.classList.add(
                "cart-item"
            );


            cartItem.innerHTML = `

                <img
                    src="${item.image}"
                    alt="${item.name}"
                >


                <div
                    class="cart-item-info">


                    <h4>
                        ${item.name}
                    </h4>


                    <p>
                        ${formatPrice(
                            item.price
                        )}
                    </p>


                    <div
                        class="quantity-controls">


                        <button
                            onclick="
                                changeQuantity(
                                    ${item.id},
                                    -1
                                )
                            ">

                            −

                        </button>


                        <span>

                            ${item.quantity}

                        </span>


                        <button
                            onclick="
                                changeQuantity(
                                    ${item.id},
                                    1
                                )
                            ">

                            +

                        </button>


                    </div>


                    <button
                        class="remove-btn"
                        onclick="
                            removeFromCart(
                                ${item.id}
                            )
                        ">

                        Remove

                    </button>


                </div>

            `;


            cartItems.appendChild(
                cartItem
            );

        }
    );


    updateCartCount();

    calculateCartTotal();

}


// =====================================================
// CHANGE QUANTITY
// =====================================================

function changeQuantity(
    productId,
    change
) {

    const item =
        cart.find(
            function(item) {

                return item.id ===
                    productId;

            }
        );


    if (!item) {

        return;

    }


    item.quantity += change;


    if (item.quantity <= 0) {

        cart =
            cart.filter(
                function(item) {

                    return item.id !==
                        productId;

                }
            );

    }


    saveCart();

    updateCart();

}


// =====================================================
// REMOVE FROM CART
// =====================================================

function removeFromCart(productId) {

    cart =
        cart.filter(
            function(item) {

                return item.id !==
                    productId;

            }
        );


    saveCart();

    updateCart();

}


// =====================================================
// CART COUNT
// =====================================================

function updateCartCount() {

    const totalQuantity =
        cart.reduce(
            function(total, item) {

                return total +
                    item.quantity;

            },

            0

        );


    cartCount.innerText =
        totalQuantity;

}


// =====================================================
// CART TOTAL
// =====================================================

function calculateCartTotal() {

    const total =
        cart.reduce(
            function(sum, item) {

                return sum +
                    item.price *
                    item.quantity;

            },

            0

        );


    cartTotal.innerText =
        formatPrice(total);


    checkoutTotal.innerText =
        formatPrice(total);


    return total;

}


// =====================================================
// OPEN CART
// =====================================================

function openCart() {

    cartSidebar.classList.add(
        "show"
    );

    cartOverlay.classList.add(
        "show"
    );

}


// =====================================================
// CLOSE CART
// =====================================================

function closeCartSidebar() {

    cartSidebar.classList.remove(
        "show"
    );

    cartOverlay.classList.remove(
        "show"
    );

}


// =====================================================
// PRODUCT DETAILS
// =====================================================

function showProductDetails(
    productId
) {

    const product =
        allProducts.find(
            function(product) {

                return product.id ===
                    productId;

            }
        );


    if (!product) {

        return;

    }


    productDetails.innerHTML = `

        <div class="details-container">


            <img
                src="${product.image}"
                class="details-image"
                alt="${product.name}"
            >


            <div>


                <div
                    class="details-category">

                    ${product.category}

                </div>


                <h2
                    class="details-title">

                    ${product.name}

                </h2>


                <div
                    class="details-rating">

                    ⭐ ${product.rating}

                </div>


                <div
                    class="details-price">

                    ${formatPrice(
                        product.price
                    )}

                </div>


                <p
                    class="details-description">

                    ${product.description}

                </p>


                <button
                    class="details-cart-btn"
                    onclick="
                        addToCart(
                            ${product.id}
                        )
                    ">

                    Add to Cart

                </button>


            </div>


        </div>

    `;


    productModal.classList.add(
        "show"
    );

}


// =====================================================
// CLOSE PRODUCT MODAL
// =====================================================

function closeProductModal() {

    productModal.classList.remove(
        "show"
    );

}


// =====================================================
// CHECKOUT
// =====================================================

function openCheckout() {

    if (cart.length === 0) {

        alert(
            "Your cart is empty!"
        );

        return;

    }


    calculateCartTotal();


    checkoutModal.classList.add(
        "show"
    );


    closeCartSidebar();

}


// =====================================================
// PLACE ORDER
// =====================================================

function placeOrder(event) {

    event.preventDefault();


    const name =
        document.getElementById(
            "fullName"
        ).value;


    alert(
        `Thank you ${name}! Your order is being processed.`
    );


    cart = [];


    saveCart();

    updateCart();


    checkoutModal.classList.remove(
        "show"
    );


    successMessage.classList.add(
        "show"
    );


    checkoutForm.reset();

}


// =====================================================
// CATEGORY BUTTONS
// =====================================================

const categoryButtons =
    document.querySelectorAll(
        ".category-btn"
    );


categoryButtons.forEach(
    function(button) {

        button.addEventListener(
            "click",
            function() {


                categoryButtons.forEach(
                    function(btn) {

                        btn.classList.remove(
                            "active"
                        );

                    }
                );


                button.classList.add(
                    "active"
                );


                const category =
                    button.dataset.category;


                filterByCategory(
                    category
                );

            }
        );

    }
);


// =====================================================
// SEARCH
// =====================================================

searchBtn.addEventListener(
    "click",
    searchProducts
);


searchInput.addEventListener(
    "input",
    searchProducts
);


// =====================================================
// SORT
// =====================================================

sortSelect.addEventListener(
    "change",
    applySorting
);


// =====================================================
// CART EVENTS
// =====================================================

cartBtn.addEventListener(
    "click",
    openCart
);


closeCart.addEventListener(
    "click",
    closeCartSidebar
);


cartOverlay.addEventListener(
    "click",
    closeCartSidebar
);


// =====================================================
// MODAL EVENTS
// =====================================================

closeModal.addEventListener(
    "click",
    closeProductModal
);


// =====================================================
// CHECKOUT EVENTS
// =====================================================

checkoutBtn.addEventListener(
    "click",
    openCheckout
);


closeCheckout.addEventListener(
    "click",
    function() {

        checkoutModal.classList.remove(
            "show"
        );

    }
);


checkoutForm.addEventListener(
    "submit",
    placeOrder
);


// =====================================================
// CONTINUE SHOPPING
// =====================================================

continueShopping.addEventListener(
    "click",
    function() {

        successMessage.classList.remove(
            "show"
        );


        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    }
);


// =====================================================
// SHOP NOW
// =====================================================

shopNowBtn.addEventListener(
    "click",
    function() {

        document
            .querySelector(
                ".products-section"
            )
            .scrollIntoView({

                behavior: "smooth"

            });

    }
);


// =====================================================
// INITIALIZE WEBSITE
// =====================================================

async function initializeApp() {

    updateCart();

    await getProducts();

}


initializeApp();