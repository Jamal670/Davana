import './css/about.scss';

import Header from './header.jsx';
import Footer from './footer.jsx';
import React, { useEffect } from 'react';

import { useTranslation } from 'react-i18next';

import i18n from './i18n.jsx'

function TermsConditions() {
    const { t } = useTranslation(); // استخدام الترجمة

    useEffect(() => { // تصحيح الدالة هنا
        document.body.dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
    }, [i18n.language]);

    return (
        <>
            <Header />
            <div className="terms-container">
                <div className="terms">
                    <label className='terms-label'>{t('terms_conditions_label')}</label>
                    
                    <p className="main-text">
                        {t('terms_conditions_text')}
                    </p>
                    
                    <label className='sub-labels'>{t('general')}</label>
                    <p className="sub-text">{t('general_text')}</p>
                    
                    <label className='sub-labels'>{t('products_orders')}</label>
                    <p className="sub-text">{t('products_orders_text')}</p>
                    
                    <label className='sub-labels'>{t('pricing_payments')}</label>
                    <p className="sub-text">{t('pricing_payments_text')}</p>
                    
                    <label className='sub-labels'>{t('shipping_delivery')}</label>
                    <p className="sub-text">{t('shipping_delivery_text')}</p>
                    
                    <label className='sub-labels'>{t('returns_refunds')}</label>
                    <p className="sub-text">{t('returns_refunds_text')}</p>
                    
                    <label className='sub-labels'>{t('intellectual_property')}</label>
                    <p className="sub-text">{t('intellectual_property_text')}</p>
                    
                    <label className='sub-labels'>{t('limitation_liability')}</label>
                    <p className="sub-text">{t('limitation_liability_text')}</p>
                    
                    <label className='sub-labels'>{t('privacy_policy')}</label>
                    <p className="sub-text">{t('privacy_policy_text')}</p>
                </div>
            </div>
            <Footer />
        </>
    );
}

export default TermsConditions;
