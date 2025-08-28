import './css/product-details.scss';

import AdminHeader from './adminHeader';
import Footer from './footer';

import { useNavigate } from 'react-router-dom';
import React , {useState , useEffect} from 'react';

import AroqueteCometeSet from './assets/aroquete comete set.jpeg';
import WhildColt from './assets/whild colt.jpeg';

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrash , faImage ,  faAngleRight , faPlus , faMagnifyingGlass} from "@fortawesome/free-solid-svg-icons";

import { useTranslation } from 'react-i18next'; // إضافة الترجمة

import i18n from 'i18next';

function ProductDetails() {
    const { t } = useTranslation(); // استخدام الترجمة

    useEffect(() => { // تصحيح الدالة هنا
        document.body.dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
    }, [i18n.language]);
    return (
        <>
            <AdminHeader />
            <div className='add-new-product-container'>
                <div className="container">
                    <h2>{t('product_details')}</h2>

                    <div className="form-group">
                        <label htmlFor="product-name">{t('product_name')}</label>
                        <div className="product-inputs-continer">
                            <input type="text" id="product-name" placeholder="Enter product name in English" />
                            <input type="text" id="product-name" placeholder="أدخل اسم المنتج بالعربي"  />
                        </div>
                    </div>

                    <div className="form-group">
                        <label htmlFor="description">{t('Description')}</label>
                        <div className="product-inputs-continer">
                            <textarea id="description" placeholder="Enter product description in English"></textarea>
                            <textarea id="description" placeholder="أدخل اسم المنتج يالعربي"></textarea>
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="brand-name">{t('BrandName')}</label>
                            <div className="product-inputs-continer">
                                <input type="text" id="brand-name" placeholder="Enter brand name" />
                                <input type="text" id="brand-name" placeholder="أدخل اسم العلامة التجارية" />
                            </div>
                        </div>

                        <div className="form-group">
                            <label htmlFor="stock-quantity">{t('StockQuantity')}</label>
                            <div className="product-inputs-continer">
                                <input type="text" id="stock-quantity" placeholder="Enter stock quantity in English" />
                                <input type="text" id="stock-quantity" placeholder="أدخل كمية المنتج المتوفرة في المخزون بالعربي" />
                            </div>
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="price">{t('Price')}</label>
                            <div className="product-inputs-continer">
                                <input type="text" id="price" placeholder="Enter the product price" />
                                <input type="text" id="stock-quantity" placeholder="أدخل سعر المنتج" />
                            </div>
                        </div>
                        <div className="form-group">
                            <label htmlFor="note">{t('Note')}</label>
                            <div className="product-inputs-continer">
                                <input type="text" id="note" placeholder="Enter note in English" />
                                <input type="text" id="stock-quantity" placeholder="الملاحظات بالعربي" />
                            </div>
                        </div>
                    </div>

                    <div className="preview-box">
                        <div className="image-preview-container">
                            product image
                        </div>

                        <div className="image-preview-container">
                            product image
                        </div>

                        <div className="image-preview-container">
                            product image
                        </div>
                        
                        <div className="image-preview-container">
                            product image
                        </div>
                    </div>

                    <h2>{t('ProductGallery')}</h2>
                    <div className="upload-box">
                        <input type="file" accept=".jpeg, .jpg, .png" />
                        <div className="icon"><FontAwesomeIcon icon={faImage} /></div>
                        <p>{t('ProductText')}</p>
                        <p className="allowed">({t('Allowed')})</p>
                    </div>
                    
                    <div className="product-gallery">
                        <div className="product-gallery-container">
                            <div className="gallery-item">
                                <div className="gallery-item-section-one">
                                    <img src={WhildColt} alt="" />
                                    <input type="file" accept=".jpeg, .jpg, .png" />
                                    <label className='product-lable'>Product.png</label>
                                </div>
                                <div className="gallery-item-section-two">
                                    <FontAwesomeIcon icon={faTrash} className='trash-icon'/>    
                                </div>
                                
                                
                            </div>
                        </div>
                    </div>

                    <div className="button-group">
                        {/* <button className="cancel-btn">CANCEL</button> */}
                        <button className="save-btn">{t('save_btn')}</button>
                    </div>
                </div>
            </div>
            <Footer />
        </>
    );
}

export default ProductDetails;
