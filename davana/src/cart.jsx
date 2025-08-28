import './css/cart.scss';
import Header from './header.jsx';
import Footer from './footer.jsx';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faX } from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from 'react-router-dom';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import i18n from 'i18next';
import axios from 'axios';

function Cart() {
    const navigate = useNavigate();
    const { t } = useTranslation();
    const [cartItems, setCartItems] = useState([]);
    const [products, setProducts] = useState([]);
    const [error, setError] = useState('');
    const email = localStorage.getItem('email');

    useEffect(() => {
        document.body.dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
    }, [i18n.language]);

    // Fetch cart items for the logged-in user
    useEffect(() => {
        if (email) {
            axios.get(`http://localhost:8081/cart2?email=${email}`)
                .then(response => {
                    console.log("Cart Items:", response.data);
                    setCartItems(response.data);
                })
                .catch(error => console.error("Error fetching cart items:", error));
        }
    }, [email]);

    // Fetch product details including stock
    useEffect(() => {
        const apiEndpoint = i18n.language === 'ar' ? 'products-ar' : 'products-en';
        axios.get(`http://localhost:8081/${apiEndpoint}`)
            .then(response => {
                console.log("Products:", response.data);
                setProducts(response.data);
            })
            .catch(error => console.error("Error fetching products:", error));
    }, [i18n.language]);

    // Remove item from cart
    const handleRemoveCartItem = (productId) => {
        axios.delete(`http://localhost:8081/remove-from-cart?email=${email}&productId=${productId}`)
            .then(() => setCartItems(cartItems.filter(item => item.ProductID !== productId)))
            .catch(error => console.error("Error removing cart item:", error));
    };

    // Update item quantity in cart
    const handleQuantityChange = (productId, newQuantity) => {
        const product = products.find(p => p.ID.toString() === productId.toString());

        if (!product) {
            setError('Product not found.');
            return;
        }

        // Check if the new quantity exceeds the available stock
        if (newQuantity > product.Stock) {
            setError(`Only ${product.Stock} items available in stock.`);
            return;
        }

        // If the quantity is valid, update the cart
        axios.put(`http://localhost:8081/update-cart`, { email, productId, quantity: newQuantity })
            .then(() => {
                const updatedCart = cartItems.map(item =>
                    item.ProductID === productId ? { ...item, Quantity: newQuantity } : item
                );
                setCartItems(updatedCart);
                setError(''); // Clear any previous error
            })
            .catch(error => {
                console.error("Error updating item quantity:", error);
                setError('Failed to update quantity. Please try again.');
            });
    };

    // Calculate total price
    const calculateTotal = () => {
        return cartItems.reduce((total, item) => {
            const product = products.find(p => p.ID.toString() === item.ProductID.toString());
            return product ? total + (product.Price * item.Quantity) : total;
        }, 0).toFixed(2);
    };

    return (
        <>
            <Header />
            <div className="cart-container">
                <div className="cart-items">
                    <div className="cart-label-container">
                        <div className="cart-label">{t('cart')}</div>
                    </div>
                    <div className="cart-items-container">
                        {cartItems.length > 0 ? cartItems.map(item => {
                            const product = products.find(p => p.ID.toString() === item.ProductID.toString());
                            return product ? (
                                <div className="cart-item" key={product.ID}>
                                    <div className="item-img">
                                        <img src={`http://localhost:8081/images/${product.Image}`} alt="item image" />
                                    </div>
                                    <div className="item-details">
                                        <span id="item-name">{product.Name}</span>
                                        <span id="item-price">OMR{product.Price}</span>
                                        <span id="item-qty">
                                            {t('quantity')}: 
                                            <input 
                                                type="number" 
                                                value={item.Quantity} 
                                                min="1" 
                                                max={product.Stock} // Set max quantity to the available stock
                                                onChange={(e) => handleQuantityChange(item.ProductID, parseInt(e.target.value))}
                                            />
                                        </span>
                                        <span id="item-stock">({t('stock')}: {product.Stock})</span>
                                    </div>
                                    <div className="x-icon" onClick={() => handleRemoveCartItem(item.ProductID)}>
                                        <FontAwesomeIcon icon={faX} className='icon'/>
                                    </div>
                                </div>
                            ) : null;
                        }) : <p>{t('no_cart_items')}</p>}
                    </div>
                    {error && <p className="error-message">{error}</p>}
                    <div className="continue-btn">
                        <button onClick={() => navigate('/')}>{t('continue_shopping')}</button>
                    </div>
                </div>
                <div className="order-summary-container">
                    <div className="order-summary">
                        <div className="order-summary-content-container">
                            <div className="cart-label">{t('cart_label')}</div>
                            <div className="section summary-sections-one">
                                <div className="sub-containers subtotal-container">
                                    <div className="sub-label subtotal-label">{t('subtotal_label')}</div>
                                    <div className="sub-label sub-label-2 subtotal-amount">${calculateTotal()}</div>
                                </div>
                            </div>
                            <div className="btn-container">
                                <button onClick={() => navigate('/payment')}>{t('checkout_now')}</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </>
    );
}

export default Cart;