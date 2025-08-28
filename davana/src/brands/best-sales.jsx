import '../css/brands.scss';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faShoppingBasket } from "@fortawesome/free-solid-svg-icons";
import { faHeart } from "@fortawesome/free-regular-svg-icons";
import { useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import i18n from 'i18next';

function BestSales() {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const location = useLocation();
    const [bestSales, setBestSales] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const queryParams = new URLSearchParams(location.search);
    const searchQuery = queryParams.get('search') || '';

    const currentLanguage = i18n.language;
    const apiEndpoint = currentLanguage === 'ar' ? 'products-ar' : 'products-en';

    useEffect(() => {
        setLoading(true);
        setError(null);

        axios.get(`http://localhost:8081/${apiEndpoint}`)
            .then(response => {
                const filteredProducts = response.data.filter(product => 
                    product.Name.toLowerCase().includes(searchQuery.toLowerCase())
                ).slice(0, 4);
                setBestSales(filteredProducts);
            })
            .catch(error => {
                console.error("Error fetching best sales:", error);
                setError(t('ErrorFetchingProducts'));
            })
            .finally(() => setLoading(false));
    }, [currentLanguage, searchQuery]);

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

    useEffect(() => {
        document.body.dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
    }, [i18n.language]);

    return (
        <div className="items-container">
            {loading && <p className="loading-message">{t('Loading')}</p>}
            {error && <p className="error-message">{error}</p>}
            {!loading && !error && bestSales.map(product => (
                <div className="brand-item" key={product.ID}>
                    <div className="img-container">
                        <button className='img-btn faHeart' onClick={(e) => {
                            e.stopPropagation();
                            handleAddToFav(product.ID);
                        }}>
                            <FontAwesomeIcon icon={faHeart} />
                        </button>
                        <button className='img-btn' onClick={(e) => {
                            e.stopPropagation();
                            handleAddToCart(product.ID);
                        }}>
                            <FontAwesomeIcon icon={faShoppingBasket} />
                        </button>
                        <img
                            src={`http://localhost:8081/images/${product.Image}`}
                            alt={product.Name}
                            onClick={() => navigate(`/product-info/${product.ID}`)}
                        />
                    </div>
                    <div className="item-detailes">
                        <div className="item-name">{product.Name}</div>
                        <div className="item-price">{product.Price} {t('OMR')}</div>
                    </div>
                </div>
            ))}
        </div>
    );
}

export default BestSales;