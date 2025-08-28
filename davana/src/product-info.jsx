import './css/product-info.scss';
import Header from './header';
import Footer from './footer';
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import i18n from 'i18next';

function ProductInfo() {
    const { t } = useTranslation();
    const { productId } = useParams();
    const [product, setProduct] = useState(null);
    const [quantity, setQuantity] = useState(1);
    const [errorMessage, setErrorMessage] = useState('');
    const [successMessage, setSuccessMessage] = useState('');

    useEffect(() => {
        document.body.dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
    }, [i18n.language]);

    useEffect(() => {
        const apiEndpoint = i18n.language === 'ar' ? 'products-ar' : 'products-en';
        axios.get(`http://localhost:8081/${apiEndpoint}`)
            .then(response => {
                const foundProduct = response.data.find(p => p.ID.toString() === productId);
                setProduct(foundProduct);
                setErrorMessage('');
                setSuccessMessage('');
            })
            .catch(error => {
                console.error("Error fetching product details:", error);
                setErrorMessage(t('error_loading_product'));
            });
    }, [productId, i18n.language, t]);

    const handleAddToCart = async () => {
        const email = localStorage.getItem('email');
        setErrorMessage('');
        setSuccessMessage('');

        if (!email) {
            setErrorMessage(t('login_required'));
            return;
        }

        try {
            const response = await axios.post('http://localhost:8081/add-to-cart', {
                productId: product.ID,
                quantity: quantity,
                email: email,
            });

            if (response.status === 200) {
                setSuccessMessage(t('product_added_to_cart'));
                // Optionally, you can refresh the page or update the cart state here
            }
        } catch (error) {
            if (error.response) {
                setErrorMessage(error.response.data.message || t('add_to_cart_error'));
            } else {
                setErrorMessage(t('network_error'));
            }
        }
    };

    // Function to handle quantity changes
    const handleQuantityChange = (newQuantity) => {
        if (newQuantity < 1) {
            newQuantity = 1; // Minimum quantity is 1
        } else if (newQuantity > product.Stock) {
            newQuantity = product.Stock; // Maximum quantity is the available stock
        }
        setQuantity(newQuantity);
    };

    if (!product) {
        return <p>{t('Loading')}</p>;
    }

    return (
        <>
            <Header />
            <div className="product-info-container">
                <div className="product-container">
                    <div className="product-image">
                        <img 
                            src={`http://localhost:8081/images/${product.Image}`} 
                            alt={product.Name} 
                            onError={(e) => { e.target.onerror = null; e.target.src = '/placeholder-image.jpg'; }}
                        />
                    </div>
                    <div className="product-details">
                        <h1 className="product-title">{product.Name}</h1>
                        <p className="product-price">{product.Price} {t('Currency')}</p>
                        <div className="product-description">
                            <h2>{t('product_details')}</h2>
                            <p>{t('top_note')}: {product.Description}</p>
                        </div>
                        <div className="product-actions">
                            <label htmlFor="quantity" className='quantity'>{t('quantity')}</label>
                            <div className="quantity-selector">
                                <button 
                                    className="btn-decrease" 
                                    onClick={() => handleQuantityChange(quantity - 1)}
                                    disabled={quantity <= 1} // Disable if quantity is 1
                                >-</button>
                                <input 
                                    type="number" 
                                    id="quantity" 
                                    min="1" 
                                    max={product.Stock} // Set max to product stock
                                    value={quantity} 
                                    onChange={(e) => handleQuantityChange(parseInt(e.target.value) || 1)}
                                />
                                <button 
                                    className="btn-increase" 
                                    onClick={() => handleQuantityChange(quantity + 1)}
                                    disabled={quantity >= product.Stock} // Disable if quantity equals stock
                                >+</button>
                            </div>
                            <p className="stock-status">
                                {product.Stock > 0 ? t('in_stock') : t('out_of_stock')}
                            </p>
                            <div className="messages">
                                {errorMessage && <div className="error-message">{errorMessage}</div>}
                                {successMessage && <div className="success-message">{successMessage}</div>}
                            </div>
                            <button 
                                className="add-to-cart" 
                                onClick={handleAddToCart}
                                disabled={product.Stock <= 0}
                            >
                                {product.Stock > 0 ? t('add_to_cart') : t('out_of_stock')}
                            </button>
                        </div>
                    </div>
                </div>
            </div> 
            <Footer />
        </>
    );
}

export default ProductInfo;