import "./css/_products.scss";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import i18n from "i18next";

import BestSales from "./brands/best-sales.jsx";
import AllItems from "./brands/all-items.jsx";

function Products() {
  const { t } = useTranslation();
  const [brands, setBrands] = useState([]);
  const [products, setProducts] = useState([]);
  const [activeBrand, setActiveBrand] = useState(null);
  const navigate = useNavigate();

  // Fetch products based on language
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const apiEndpoint = i18n.language === "ar" ? "products-ar" : "products-en";
        const response = await axios.get(`http://localhost:8081/${apiEndpoint}`);
        setProducts(response.data);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };

    fetchProducts();
  }, [i18n.language]);

  // Fetch brands from /brands API for image display
  useEffect(() => {
    const fetchBrands = async () => {
      try {
        const response = await axios.get("http://localhost:8081/brands");
        setBrands(response.data);
      } catch (error) {
        console.error("Error fetching brands:", error);
      }
    };

    fetchBrands();
  }, []);

  // Handle brand click to filter products
  const handleBrandClick = (brandName) => {
    setActiveBrand(brandName === activeBrand ? null : brandName);
  };

  // Filter products based on activeBrand
  const filteredProducts = activeBrand
    ? products.filter(
        (product) =>
          product.Brand.trim().toLowerCase() === activeBrand.trim().toLowerCase()
      )
    : products;

  // Navigate to the view all page
  const handleViewAll = () => {
    navigate("/view-all");
  };

  return (
    <div className="products-sections">
      <div className="brands-part">
        <div className="brands-lable">{t("shopByBrands")}</div>
        <div className="brands">
          {brands.map((brand) => (
            <div
              key={brand.id || brand.brandName}
              className={`brand-img-container ${
                activeBrand === brand.brandName ? "active-brand" : ""
              }`}
              onClick={() => handleBrandClick(brand.brandName)}
            >
              <img 
                                        src={`http://localhost:8081/brand-logos/${brand.brandLogo}`} 
                                        alt={brand.brandName} 
                                        className="brands-logo-img"
                                    
                                    />
                                    
            </div>
          ))}
        </div>
      </div>

      <div className="brands-items">
        <div className="view-all-products-section">
          <div className="brands-lable">{t("bestSales")}</div>
          <button className="view-all-button" onClick={handleViewAll}>
            {t("viewAll")}
            <FontAwesomeIcon
              icon={i18n.language === "ar" ? faArrowLeft : faArrowRight}
              className="right-arrow"
            />
          </button>
        </div>

        <div className="id-brand-container">
          {!activeBrand && <BestSales />}
          {activeBrand && <AllItems products={filteredProducts} />}
        </div>
      </div>
    </div>
  );
}

export default Products;
