import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import i18n from 'i18next';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './css/favorite.scss';
import Header from './header.jsx';
import Footer from './footer.jsx';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faX } from "@fortawesome/free-solid-svg-icons";

function Favorite() {
  const { t } = useTranslation();
  const [favorites, setFavorites] = useState([]);
  const [products, setProducts] = useState([]);
  const email = localStorage.getItem('email');
  const navigate = useNavigate();

  useEffect(() => {
    document.body.dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
  }, [i18n.language]);

  useEffect(() => {
    if (email) {
      axios
        .get(`http://localhost:8081/favorites?email=${email}`)
        .then(response => setFavorites(response.data))
        .catch(error =>
          console.error("Error fetching favorite products:", error)
        );
    }
  }, [email]);

  useEffect(() => {
    const apiEndpoint = i18n.language === 'ar' ? 'products-ar' : 'products-en';
    axios
      .get(`http://localhost:8081/${apiEndpoint}`)
      .then(response => setProducts(response.data))
      .catch(error =>
        console.error("Error fetching products:", error)
      );
  }, [i18n.language]);

  const handleRemoveFavorite = (productId) => {
    axios
      .delete(`http://localhost:8081/favorites?email=${email}&productId=${productId}`)
      .then(() => {
        setFavorites(prevFavorites =>
          prevFavorites.filter(
            item => item.ProductID.toString() !== productId.toString()
          )
        );
      })
      .catch(error =>
        console.error("Error removing favorite product:", error)
      );
  };

  return (
    <>
      <Header />
      <div className="favorite-container">
        <div className="favorite-content-container">
          <div className="test">
            <div className="favorite-label">{t('favorite')}</div>
            <div className="favorite-items">
              {favorites.length > 0 ? (
                favorites.map(item => {
                  // Use item.ProductID to match with product.ID
                  const product = products.find(
                    p => p.ID.toString() === item.ProductID.toString()
                  );
                  return product ? (
                    <div className="favorite-item" key={product.ID}>
                      <div className="item-img">
                        <img 
                          src={`http://localhost:8081/images/${product.Image}`} 
                          alt="item image" 
                        />
                      </div>
                      <div className="item-details">
                        <span id="item-name">{product.Name}</span>
                        <span id="item-price">OMR{product.Price}</span>
                        <span id="item-quantity">
                          {t('quantity')}: {item.Quantity}
                        </span>
                      </div>
                      <div
                        className="x-icon"
                        onClick={() => handleRemoveFavorite(product.ID)}
                      >
                        <FontAwesomeIcon icon={faX} className="icon" />
                      </div>
                    </div>
                  ) : null;
                })
              ) : (
                <p>{t('no_favorites')}</p>
              )}
            </div>
            <div className="continue-btn">
              <button onClick={() => navigate('/')}>
                {t('continue_shopping')}
              </button>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default Favorite;
