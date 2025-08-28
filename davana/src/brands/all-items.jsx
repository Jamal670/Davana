import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faShoppingBasket } from "@fortawesome/free-solid-svg-icons";
import { faHeart } from "@fortawesome/free-regular-svg-icons";
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import axios from 'axios';

function AllItems({ products }) {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const [error, setError] = useState('');

    function handleViewAll(productID) {
        navigate(`/product-info/${productID}`); 
    }

    const handleAddToCart = async (productId) => {
        const userEmail = localStorage.getItem('email');

        if (!userEmail) {
            setError('Please login to add products to your cart.');
            return;
        }

        try {
            const response = await axios.post('http://localhost:8081/add-to-cart', {
                productId: productId,
                quantity: 1,
                email: userEmail,
            });

            if (response.status === 200) {
                window.location.reload();
            }
        } catch (error) {
            if (error.response) {
                setError(error.response.data.message || 'Failed to add product to cart.');
            } else {
                setError('Network error. Please check your connection and try again.');
            }
        }
    };

    const handleAddToFav = async (productId) => {
        const userEmail = localStorage.getItem('email');

        if (!userEmail) {
            setError('Please login to add products to your favorites.');
            return;
        }

        try {
            const response = await axios.post('http://localhost:8081/add-to-favorite', {
                productId: productId,
                quantity: 1,
                email: userEmail,
            });

            if (response.status === 200) {
                window.location.reload();
            }
        } catch (error) {
            if (error.response) {
                setError(error.response.data.message || 'Failed to add product to favorites.');
            } else {
                setError('Network error. Please check your connection and try again.');
            }
        }
    };

    return (
        <div className="items-container">
            {products.length === 0 ? (
                <p>{t('No products found')}</p>
            ) : (
                products.map(product => (
                    <div className="brand-item" key={product.ID}>
                        <div className="img-container">
                            <button
                                className='img-btn img-but-border faHeart'
                                onClick={() => handleAddToFav(product.ID)}
                            >
                                <FontAwesomeIcon icon={faHeart} className='icons' />
                            </button>

                            <button
                                className='img-btn img-but-border'
                                onClick={() => handleAddToCart(product.ID)}
                            >
                                <FontAwesomeIcon icon={faShoppingBasket} className='icons' />
                            </button>

                            <img
                                src={`http://localhost:8081/images/${product.Image}`}
                                alt={product.Name}
                                key={product.ID}
                                onClick={() => handleViewAll(product.ID)}
                                onError={(e) => {
                                    e.target.onerror = null;
                                    e.target.src = '/placeholder-image.jpg';
                                }}
                            />
                        </div>
                        <div className="item-detailes">
                            <div className="item-name">{product.Name}</div>
                            <div className="item-price">{product.Price} {t('OMR')}</div>
                        </div>
                    </div>
                ))
            )}
            {error && <p className="error-message">{error}</p>}
        </div>
    );
}

export default AllItems;