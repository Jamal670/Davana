import './css/about.scss';

import Header from './header.jsx';
import Footer from './footer.jsx';
import React, { useEffect } from 'react';

import { useTranslation } from 'react-i18next';

import i18n from './i18n.jsx'

function PrivacyPolicy() {
    const { t } = useTranslation(); // استخدام الترجمة

    useEffect(() => { // تصحيح الدالة هنا
        document.body.dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
    }, [i18n.language]);

    return (
        <>
            <Header />
            <div className="privacy-policy-container">
                <div className="privacy-policy">
                    <label className='privacy-policy-label'>{t('privacy_policy_label')}</label>
                    
                    <p className="main-text">
                        {t('privacy_policy_text')}
                    </p>

                    <label className='sub-labels'>{t('information_collection_label')}</label>
                    <p className="sub-text">
                        {t('information_collection_text')}
                    </p>
                    
                    <label className='sub-labels'>{t('use_of_information_label')}</label>
                    <p className="sub-text">
                        {t('use_of_information_text')}
                    </p>
                    
                    <label className='sub-labels'>{t('data_protection_label')}</label>
                    <p className="sub-text">
                        {t('data_protection_text')}
                    </p>
                    
                    <label className='sub-labels'>{t('cookies_label')}</label>
                    <p className="sub-text">
                        {t('cookies_text')}
                    </p>
                    
                    <label className='sub-labels'>{t('third_party_disclosure_label')}</label>
                    <p className="sub-text">
                        {t('third_party_disclosure_text')}
                    </p>
                    
                    <label className='sub-labels'>{t('your_rights_label')}</label>
                    <p className="sub-text">
                        {t('your_rights_text')}
                    </p>
                    
                    <label className='sub-labels'>{t('changes_to_privacy_policy_label')}</label>
                    <p className="sub-text">
                        {t('changes_to_privacy_policy_text')}
                    </p>
                </div>
            </div>
            <Footer />
        </>
    );
}

export default PrivacyPolicy;
