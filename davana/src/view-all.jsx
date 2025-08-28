import React, { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import axios from "axios";

import './css/view-all.scss';
import './css/_products.scss';

import ViewAllHeader from './view-all-header.jsx';
import Header from './header.jsx';
import Footer from './footer.jsx';
import AllItems from './brands/all-items.jsx';

function ViewAll({ searchQuery, onSearch }) {
    const { t, i18n } = useTranslation();
    
    const [screenWidth, setScreenWidth] = useState(window.innerWidth);
    const [activeBrand, setActiveBrand] = useState(null);
    const [brands, setBrands] = useState([]);
    const [products, setProducts] = useState([]);
    const [isLoading, setIsLoading] = useState(false);

    const prevScreenWidth = useRef(window.innerWidth);
    const BrandItemsContainer = useRef();

    // Handle window resize
    useEffect(() => {
        const handleResize = () => {
            const newWidth = window.innerWidth;
            if (prevScreenWidth.current > 480 && newWidth <= 480) {
                window.location.reload();
            }
            prevScreenWidth.current = newWidth;
            setScreenWidth(newWidth);
        };

        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    // Fetch brands from the backend API
    const fetchBrands = async () => {
        try {
            const response = await fetch('http://localhost:8081/brands');
            const data = await response.json();
            if (response.ok) {
                setBrands(data);
            } else {
                console.error('Error fetching brands:', data.message);
            }
        } catch (error) {
            console.error('Error fetching brands:', error);
        }
    };

    // Fetch products and brands
    useEffect(() => {
        const fetchData = async () => {
            setIsLoading(true);
            try {
                const apiEndpoint = i18n.language === 'ar' ? 'products-ar' : 'products-en';
                const response = await axios.get(`http://localhost:8081/${apiEndpoint}`);
                setProducts(response.data);

                // Fetch brands separately
                await fetchBrands();
            } catch (error) {
                console.error("Error fetching brands and products:", error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchData();
    }, [i18n.language]);

    // Toggle active brand for filtering
    const handleBrandClick = (brand) => {
        setActiveBrand(brand === activeBrand ? null : brand);
    };

    // Filter products based on activeBrand and searchQuery
    const filteredProducts = products.filter(product => {
        const matchesBrand = activeBrand 
            ? product.Brand.trim().toLowerCase() === activeBrand.trim().toLowerCase()
            : true;
        
        const matchesSearch = searchQuery 
            ? product.Name.toLowerCase().includes(searchQuery.toLowerCase())
            : true;

        return matchesBrand && matchesSearch;
    });

    return (
        <>
            <ViewAllHeader onSearch={onSearch} />

            <div className="container">
                <div className="sidebar">
                    <div className="brands-part">
                        <div className="brands">
                            {brands.map((brand) => (
                                <div 
                                    key={brand.id} // Use brand.id as the key
                                    className={`brand-img-container-view-all ${activeBrand === brand.brandName ? 'active-brand' : ''}`} 
                                    onClick={() => handleBrandClick(brand.brandName)}
                                >
                                    {/* Brand Logo */}
                                    <img 
                                        src={`http://localhost:8081/brand-logos/${brand.brandLogo}`} 
                                        alt={brand.brandName} 
                                        className="brands-logo-img"
                                    />
                                </div>
                            ))}
                        </div>
                        {/* Reset Brand Filter Button */}
                        {activeBrand && (
                            <button 
                                className="reset-brand-filter"
                                onClick={() => setActiveBrand(null)}
                            >
                                {t('resetFilter')}
                            </button>
                        )}
                    </div>
                </div>

                <div className="brands-items-section">
                    <div className="brands-lable" style={{ fontSize: '2.3rem', marginLeft: '0rem' }}>
                        {activeBrand ? `${t('products')} - ${activeBrand}` : t('products')}
                    </div>
                    <div className="items-container-2">
                        <div className="brand-container" ref={BrandItemsContainer}>
                            {isLoading ? (
                                <div className="loading-message">{t('Loading...')}</div>
                            ) : filteredProducts.length === 0 ? (
                                <div className="no-products-message">{t('NoProductsFound')}</div>
                            ) : (
                                <AllItems products={filteredProducts} />
                            )}
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </>
    );
}

export default ViewAll;