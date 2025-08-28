import './css/admin-header.scss';

import HeaderImage from '/logo.png'; // تأكد من المسار
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGlobe, faBars, faTimes, faSignOutAlt } from "@fortawesome/free-solid-svg-icons";
import { faHeart } from "@fortawesome/free-regular-svg-icons";

import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import './i18n.jsx';

function AdminHeader() {
    const { t, i18n } = useTranslation();

    const switchLanguage = (lang) => {
        i18n.changeLanguage(lang);
    };

    useEffect(() => {
        document.body.dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
    }, [i18n.language]);

    const [isClickedLanguageIcon, changeIsClickedLanguageIcon] = useState(false);

    const displayLanguageContainer = (containerId) => {
        const languageContainer = document.getElementById(containerId);

        if (!isClickedLanguageIcon) {
            languageContainer.style.opacity = "1";
            languageContainer.style.visibility = "visible";
            languageContainer.style.zIndex = '100';

            changeIsClickedLanguageIcon(true);
        } else {
            languageContainer.style.opacity = "0";
            languageContainer.style.visibility = "hidden";

            changeIsClickedLanguageIcon(false);
        }
    };

    const [isClickedAccountIcon, changeIsClickedAccountIcon] = useState(false);

    const displayAccountContainer = (containerId) => {
        const container = document.getElementById(containerId);

        if (!isClickedAccountIcon) {
            container.style.opacity = "1";
            container.style.visibility = "visible";
            container.style.zIndex = '100';

            changeIsClickedAccountIcon(true);
        } else {
            container.style.opacity = "0";
            container.style.visibility = "hidden";

            changeIsClickedAccountIcon(false);
        }
    };

    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem('userId');
        navigate('/');
    };

    const handelPages = (PagePath) => {
        navigate(PagePath);
    };

    const [isClickedMobile, changIsClickedMobile] = useState(false);

    const toggleElementMobile = (EffectedElementId, Class) => {
        const EffectedElement = document.getElementById(EffectedElementId);
        const ClassElement = document.getElementById(Class);

        if (!isClickedMobile) {
            EffectedElement.style.opacity = '1';
            EffectedElement.style.width = 'fit-content';
            EffectedElement.style.display = 'flex';
            ClassElement.style.fontSize = '1.5rem';

            changeIsClickedAccountIcon(false);
            changIsClickedMobile(true);
        } else {
            EffectedElement.style.opacity = '0';
            EffectedElement.style.width = '0';
            EffectedElement.style.display = 'none';
            ClassElement.style.fontSize = '1.3rem';

            changIsClickedMobile(false);
        }
    };

    return (
        <div className="header-container-admin">
            <div className="section-one-admin">
                <img src={HeaderImage} alt="Logo Image" className='logo-img' onClick={() => handelPages('/admin')} />
                <ul className='nav-ul'>
                    <li className='nav-li home' onClick={() => handelPages('/admin')}>{t('home')}</li>
                    <li className='nav-li about' onClick={() => handelPages('/about-admin')}>{t('about')}</li>
                </ul>
            </div>

            <div className="section-two-admin">
                <div className="language-and-admin-btn-container">
                    <div className='language-container language-container-admin'>
                        <FontAwesomeIcon icon={faGlobe} className='icon icon-hover language-icon-hover' onClick={() => displayLanguageContainer('language-btn-container')} />
                        <div className="language-btn-container" id='language-btn-container'>
                            <button className='language-btn arabic' onClick={() => switchLanguage('ar')}>{t('arabic')}</button>
                            <button className='language-btn english' onClick={() => switchLanguage('en')}>{t('english')}</button>
                        </div>
                    </div>

                    <button className='admin-button admin-button-desktop' onClick={() => handelPages('/admin-dashboard')}>
                        {t('Admin')}
                    </button>
                </div>

                <button className='dropMenu-icon-mobile' id='dropMenu-icon-mobile' onClick={() => toggleElementMobile('mobile', 'dropMenu-icon-mobile')}>
                    <FontAwesomeIcon icon={isClickedMobile ? faTimes : faBars} />
                </button>
            </div>

            {/* Mobile */}
            <div className="section-two-admin mobile-admin" id="mobile">
                <div className='language-container mobile-language-container'>
                    <div className="language-icon-container language-icon-container-cursor" onClick={() => displayLanguageContainer('language-btn-container-mobile')}>
                        <FontAwesomeIcon icon={faGlobe} className='icon icon-hover language-icon-hover' /> {t('Language')}
                    </div>
                    <div className="language-btn-container languages" id='language-btn-container-mobile'>
                        <button className='language-btn arabic' onClick={() => switchLanguage('ar')}>{t('arabic')}</button>
                        <button className='language-btn english' onClick={() => switchLanguage('en')}>{t('english')}</button>
                    </div>

                    <button className='admin-button mobile-admin-button' onClick={() => handelPages('/admin-dashboard')}>
                        {t('Admin')}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default AdminHeader;