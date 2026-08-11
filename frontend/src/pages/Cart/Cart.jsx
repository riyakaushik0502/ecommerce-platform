
import React, { useEffect, useState } from "react";
import {
  getUserCart,
  updateCartItem,
  removeFromCart,
  clearCart,
} from "../../services/cartService";

import { getUser } from "../../utils/auth";

import "./Cart.css";


function Cart() {

    const user = getUser();
    const userId = user?.userId;

    const [cartItems, setCartItems] = useState([]);
    const [loading, setLoading] = useState(true);


    // ==============================
    // LOAD CART
    // ==============================

    const loadCart = async () => {

        if (!userId) {
            setCartItems([]);
            setLoading(false);
            return;
        }

        try {

            const response = await getUserCart(userId);

            setCartItems(response.data || []);

        } catch (error) {

            console.error(
                "Failed to load cart:",
                error
            );

            setCartItems([]);

        } finally {

            setLoading(false);

        }
    };


    // ==============================
    // INITIAL LOAD
    // ==============================

    useEffect(() => {

        loadCart();

    }, [userId]);


    // ==============================
    // INCREASE QUANTITY
    // ==============================

    const increaseQuantity = async (item) => {

        try {

            await updateQuantity(
                item.id,
                item.quantity + 1
            );

            // Tell Navbar cart changed
            window.dispatchEvent(
                new Event("cartUpdated")
            );

            // Refresh cart
            await loadCart();

        } catch (error) {

            console.error(
                "Failed to increase quantity:",
                error
            );

        }
    };


    // ==============================
    // DECREASE QUANTITY
    // ==============================

    const decreaseQuantity = async (item) => {

        // Don't allow quantity below 1
        if (item.quantity <= 1) {
            return;
        }

        try {

            await updateQuantity(
                item.id,
                item.quantity - 1
            );

            // Tell Navbar cart changed
            window.dispatchEvent(
                new Event("cartUpdated")
            );

            // Refresh cart
            await loadCart();

        } catch (error) {

            console.error(
                "Failed to decrease quantity:",
                error
            );

        }
    };


    // ==============================
    // REMOVE ITEM
    // ==============================

    const deleteItem = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to remove this item?"
        );

        if (!confirmDelete) {
            return;
        }

        try {

            await removeItem(id);

            // Tell Navbar cart changed
            window.dispatchEvent(
                new Event("cartUpdated")
            );

            // Refresh cart
            await loadCart();

        } catch (error) {

            console.error(
                "Failed to remove item:",
                error
            );

        }
    };


    // ==============================
    // CLEAR CART
    // ==============================

    const deleteCart = async () => {

        const confirmDelete = window.confirm(
            "Are you sure you want to clear your cart?"
        );

        if (!confirmDelete) {
            return;
        }

        try {

            await clearCart(userId);

            // Tell Navbar cart changed
            window.dispatchEvent(
                new Event("cartUpdated")
            );

            // Refresh cart
            await loadCart();

        } catch (error) {

            console.error(
                "Failed to clear cart:",
                error
            );

        }
    };


    // ==============================
    // TOTAL QUANTITY
    // ==============================

    const totalItems = cartItems.reduce(
        (total, item) =>
            total + Number(item.quantity || 0),
        0
    );


    // ==============================
    // GRAND TOTAL
    // ==============================

    const grandTotal = cartItems.reduce(
        (total, item) =>
            total + Number(item.totalPrice || 0),
        0
    );


    // ==============================
    // LOADING
    // ==============================

    if (loading) {

        return (
            <div className="cart-loading">
                <div className="cart-spinner"></div>
                <h2>Loading your cart...</h2>
            </div>
        );

    }


    // ==============================
    // NOT LOGGED IN
    // ==============================

    if (!userId) {

        return (
            <div className="cart-empty-page">

                <div className="empty-cart-icon">
                    🛒
                </div>

                <h1>Please Login</h1>

                <p>
                    Please login to view your shopping cart.
                </p>

            </div>
        );

    }


    // ==============================
    // EMPTY CART
    // ==============================

    if (cartItems.length === 0) {

        return (
            <div className="cart-empty-page">

                <div className="empty-cart-icon">
                    🛒
                </div>

                <h1>Your Cart is Empty</h1>

                <p>
                    Looks like you haven't added anything
                    to your cart yet.
                </p>

                <button
                    className="continue-shopping-btn"
                    onClick={() => {
                        window.location.href = "/";
                    }}
                >
                    Continue Shopping
                </button>

            </div>
        );

    }


    // ==============================
    // CART UI
    // ==============================

    return (

        <div className="cart-page">

            {/* =========================
                PAGE HEADER
            ========================= */}

            <div className="cart-header">

                <div>

                    <h1>
                        My Shopping Cart
                    </h1>

                    <p>
                        {totalItems} item
                        {totalItems !== 1 ? "s" : ""} in your cart
                    </p>

                </div>


                <button
                    className="clear-cart-top-btn"
                    onClick={deleteCart}
                >
                    🗑 Clear Cart
                </button>

            </div>


            {/* =========================
                MAIN CONTAINER
            ========================= */}

            <div className="cart-container">


                {/* =====================
                    LEFT SIDE
                ===================== */}

                <div className="cart-items">


                    {cartItems.map((item) => (

                        <div
                            className="cart-card"
                            key={item.id}
                        >


                            {/* PRODUCT IMAGE */}

                            <div className="cart-image-container">

                                <img
                                    src={item.imageUrl}
                                    alt={item.productName}
                                    className="cart-image"

                                    onError={(e) => {
                                        e.currentTarget.src =
                                            "https://via.placeholder.com/250x250?text=Product";
                                    }}
                                />

                            </div>


                            {/* PRODUCT DETAILS */}

                            <div className="cart-details">

                                <h2>
                                    {item.productName}
                                </h2>


                                <p className="unit-price">

                                    ₹ {Number(item.price).toLocaleString("en-IN")}

                                    <span>
                                        / item
                                    </span>

                                </p>


                                {/* QUANTITY */}

                                <div className="quantity-section">

                                    <span>
                                        Quantity:
                                    </span>


                                    <div className="quantity-box">

                                        <button
                                            className="quantity-btn"
                                            onClick={() =>
                                                decreaseQuantity(item)
                                            }
                                            disabled={
                                                item.quantity <= 1
                                            }
                                        >
                                            −
                                        </button>


                                        <span className="quantity">
                                            {item.quantity}
                                        </span>


                                        <button
                                            className="quantity-btn"
                                            onClick={() =>
                                                increaseQuantity(item)
                                            }
                                        >
                                            +
                                        </button>

                                    </div>

                                </div>


                                {/* REMOVE */}

                                <button
                                    className="remove-btn"
                                    onClick={() =>
                                        deleteItem(item.id)
                                    }
                                >
                                    🗑 Remove
                                </button>

                            </div>


                            {/* ITEM TOTAL */}

                            <div className="item-total">

                                <span>
                                    Item Total
                                </span>

                                <strong>
                                    ₹{" "}
                                    {Number(
                                        item.totalPrice
                                    ).toLocaleString("en-IN")}
                                </strong>

                            </div>

                        </div>

                    ))}

                </div>


                {/* =====================
                    RIGHT SIDE
                ===================== */}

                <div className="summary">


                    <h2>
                        Order Summary
                    </h2>


                    <div className="summary-line">

                        <span>
                            Items
                        </span>

                        <span>
                            {totalItems}
                        </span>

                    </div>


                    <div className="summary-line">

                        <span>
                            Subtotal
                        </span>

                        <span>
                            ₹{" "}
                            {grandTotal.toLocaleString(
                                "en-IN"
                            )}
                        </span>

                    </div>


                    <div className="summary-line">

                        <span>
                            Delivery
                        </span>

                        <span className="free">
                            FREE
                        </span>

                    </div>


                    <hr />


                    <div className="summary-total">

                        <span>
                            Grand Total
                        </span>

                        <strong>
                            ₹{" "}
                            {grandTotal.toLocaleString(
                                "en-IN"
                            )}
                        </strong>

                    </div>


                    {/* CHECKOUT */}

                    <button
                        className="checkout-btn"
                        onClick={() =>
                            alert(
                                "Checkout will be implemented in the next phase."
                            )
                        }
                    >
                        Proceed to Checkout →
                    </button>


                    {/* CLEAR CART */}

                    <button
                        className="clear-btn"
                        onClick={deleteCart}
                    >
                        Clear Cart
                    </button>


                    <div className="secure-message">

                        🔒 Secure & Safe Checkout

                    </div>

                </div>

            </div>

        </div>

    );
}


export default Cart;