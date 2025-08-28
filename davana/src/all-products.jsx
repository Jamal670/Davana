import './css/all-products.scss';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus, faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from 'react-router-dom';
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useTranslation } from 'react-i18next';
import './i18n.jsx';

function AllProducts() {
    const { t, i18n } = useTranslation();
    const navigate = useNavigate();
    const [products, setProducts] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // Determine the API endpoint based on selected language
    const currentLanguage = i18n.language;
    const apiEndpoint = currentLanguage === 'ar' ? 'products-ar' : 'products-en';

    // Fetch all products based on the selected language
    useEffect(() => {
        setLoading(true);
        setError(null);

        axios.get(`http://localhost:8081/${apiEndpoint}`)
            .then(response => setProducts(response.data))
            .catch(error => {
                console.error("Error fetching products:", error);
                setError(t('ErrorFetchingProducts'));
            })
            .finally(() => setLoading(false));
    }, [currentLanguage]);

    // Debounce search input
    useEffect(() => {
        const delayDebounceFn = setTimeout(() => {
            if (searchQuery) {
                const searchApi = currentLanguage === 'ar' ? 'search-products-ar' : 'search-products-en';
                setLoading(true);

                axios.get(`http://localhost:8081/${searchApi}?query=${searchQuery}`)
                    .then(response => setProducts(response.data))
                    .catch(error => {
                        console.error("Error searching products:", error);
                        setError(t('ErrorFetchingProducts'));
                    })
                    .finally(() => setLoading(false));
            } else {
                // If search query is empty, fetch all products
                axios.get(`http://localhost:8081/${apiEndpoint}`)
                    .then(response => setProducts(response.data))
                    .catch(error => {
                        console.error("Error fetching products:", error);
                        setError(t('ErrorFetchingProducts'));
                    })
                    .finally(() => setLoading(false));
            }
        }, 300); // 300ms delay

        return () => clearTimeout(delayDebounceFn);
    }, [searchQuery, currentLanguage]);

    return (
        <div className="all-products-container">
            <div className="all-products-label">{t('ALLPRODUCTS')}</div>
            <div className="all-products-path">{t('home')} &gt; {t('ALLPRODUCTS')}</div>

            <div className="search-bar-div">
                <div className='search-bar-container'>
                    <button className="icon" onClick={() => handleSearch(searchQuery)}>
                        <FontAwesomeIcon icon={faMagnifyingGlass} />
                    </button>
                    <input
                        type="search"
                        id="productSearch"
                        name="productSearch"
                        className='search-bar'
                        placeholder={t('SearchByProductName')}
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        autoComplete="on"
                    />
                </div>
                <button className="create-new-product" onClick={() => navigate('/add-new-product')}>
                    <FontAwesomeIcon className='plus-icon' icon={faPlus} /> {t('AddProduct')}
                </button>
            </div>

            {loading && <p className="loading-message">{t('Loading')}</p>}
            {error && <p className="error-message">{error}</p>}

            <div className="products-grid">
                {products.map(product => (
                    <div className="product-card" key={product.ID}>
                        <div className="product-section-one">
                            <div className="product-img-container">
                            <img src={`http://localhost:8081/images/${product.Image}`} />
                            </div>
                            <div className="all-products-product-details">
                                <div className="product-name">{product.Name}</div>
                                <div className="product-price">{product.Price} {t('OMR')}</div>
                            </div>
                        </div>
                        <div className="product-section-two">
                            <div className="summary-label">{t('Summary')}</div>
                            <div className="summary-text">{product.Description}</div>
                        </div>
                        <div className="product-section-three">
                            <div className="product-sales">
                                <div className="sales">{t('sales')}:</div>
                                <div className="sales-total">{product.Sales || 0}</div>
                            </div>
                            <div className="product-remaining">
                                <div className="product-remaining-label">{t('RemainingProducts')}</div>
                                <div className="product-remaining-total">{product.Stock}</div>
                            </div>
                        </div>

                        {/* Add additional fields here if needed */}
                        <div className="product-details">
                            <div className="product-brand">
                                <strong>{t('Brand')}:</strong> {product.Brand}
                            </div>
                            <div className="product-note">
                                <strong>{t('Note')}:</strong> {product.Note || t('NoNotes')}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default AllProducts;