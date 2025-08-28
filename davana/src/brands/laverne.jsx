import '../css/brands.scss';
import React, { useEffect, useState } from 'react';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faShoppingBasket } from "@fortawesome/free-solid-svg-icons";
import { faHeart } from "@fortawesome/free-regular-svg-icons";
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import i18n from 'i18next';

function LevernelItems() {
    const { t, i18n } = useTranslation();
    const [brands, setBrands] = useState([]);
    const [selectedBrand, setSelectedBrand] = useState(null);
    const [products, setProducts] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        document.body.dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
    }, [i18n.language]);

    useEffect(() => {
        const apiEndpoint = i18n.language === 'ar' ? 'products-ar' : 'products-en';
        axios.get(`http://localhost:8081/${apiEndpoint}`)
            .then(response => {
                setBrands([...new Set(response.data.map(product => product.Brand))]);
                setProducts(response.data);
            })
            .catch(error => console.error("Error fetching products data:", error));
    }, [i18n.language]);

    function handleViewAll(ref) {
        navigate(ref);
    }

    function filterByBrand(brand) {
        setSelectedBrand(brand);
    }

    return (
        <div className="view-all-container">
            <div className="sidebar">
                <div className="brands-list">
                    
                    {brands.map((brand, index) => (
                        <div key={index} className="brand-item" onClick={() => filterByBrand(brand)}>
                            {brand}
                        </div>
                    ))}
                </div>
            </div>

            <div className="items-container">
                {products.filter(product => !selectedBrand || product.Brand === selectedBrand).map((product) => (
                    <div className="brand-item" key={product.ID} onClick={() => handleViewAll('/product-info')}>
                        <div className="img-container">
                            <button className='img-btn faHeart'><FontAwesomeIcon icon={faHeart} /></button>
                            <button className='img-btn'><FontAwesomeIcon icon={faShoppingBasket} /></button>
                            <img src={`http://localhost:8081/images/${product.Image}`} alt="Item Image" />
                        </div>
                        <div className="item-detailes">
                            <div className="item-name">{product.Name}</div>
                            <div className="item-price">{product.Price} {t('Currency')}</div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default LevernelItems;
