import './css/admin-header.scss';
import HeaderImage from '/logo.png'; // Make sure the path is correct
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGlobe, faBars, faTimes, faGauge, faBoxArchive, faList, faUser, faGear } from "@fortawesome/free-solid-svg-icons";
import { useContext } from "react";
import { BrandContext } from "./BrandContext";
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import './i18n.jsx';

function AdminDashboardHeader({ setContent }) {
    const { t, i18n } = useTranslation();

    const switchLanguage = (lang) => {
        i18n.changeLanguage(lang);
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

            changIsClickedMobile(true);
        } else {
            EffectedElement.style.opacity = '0';
            EffectedElement.style.width = '0';
            EffectedElement.style.display = 'none';
            ClassElement.style.fontSize = '1.3rem';

            changIsClickedMobile(false);
        }
    };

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

    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem('userId');
        navigate('/');
    };

    const handelPages = (PagePath) => {
        navigate(PagePath);
    };

    useEffect(() => {
        document.body.dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
    }, [i18n.language]);

    const { setActiveBrand } = useContext(BrandContext);

    const BrandItemsChange = (brand) => {
        setActiveBrand(brand.toLowerCase());
    };

    return (
        <>
            <div className="header-container">
                <div className="section-one">
                    <img src={HeaderImage} alt="Logo Image" className='logo-img' onClick={() => handelPages('/admin')} />
                    <ul className='nav-ul'>
                        <li className='nav-li home' onClick={() => handelPages('/admin')}>{t('home')}</li>
                        <li className='nav-li about' onClick={() => handelPages('/about-admin')}>{t('about')}</li>
                    </ul>
                </div>

                <div className="section-two">
                    <div className='language-container desktop'>
                        <FontAwesomeIcon icon={faGlobe} className='icon icon-hover language-icon-hover' onClick={() => displayLanguageContainer('language-btn-container')} />
                        <div className="language-btn-container" id='language-btn-container'>
                            <button className='language-btn arabic' onClick={() => switchLanguage('ar')}>{t('arabic')}</button>
                            <button className='language-btn english' onClick={() => switchLanguage('en')}>{t('english')}</button>
                        </div>
                    </div>

                    <button className='dropMenu-icon-mobile' id='dropMenu-icon-mobile' onClick={() => toggleElementMobile('mobile', 'dropMenu-icon-mobile')}>
                        <FontAwesomeIcon icon={isClickedMobile ? faTimes : faBars} />
                    </button>
                </div>
            </div>

            {/* Mobile */}
            <div className="section-two mobile-admin" id="mobile">
                <div className='language-container brand-container'>
                    <div className="language-icon-container language-icon-container-cursor" onClick={() => displayLanguageContainer('Admin')}>
                        <FontAwesomeIcon icon={faGear} className='icon icon-hover language-icon-hover' /> {t('Admin')}
                    </div>
                    <div className="language-btn-container brands-header" id='Admin'>
                        <div className="option" onClick={() => setContent('dashboard')}>
                            <FontAwesomeIcon icon={faGauge} /> {t('DASHBOARD')}
                        </div>
                        <div className="option" onClick={() => setContent('allProducts')}>
                            <FontAwesomeIcon icon={faBoxArchive} /> {t('ALLPRODUCTS')}
                        </div>
                        <div className="option" onClick={() => setContent('orderList')}>
                            <FontAwesomeIcon icon={faList} /> {t('ORDERLIST')}
                        </div>
                        <div className="option" onClick={() => setContent('allUsers')}>
                            <FontAwesomeIcon icon={faUser} /> {t('ALLUSERS')}
                        </div>
                    </div>
                </div>

                <div className='language-container'>
                    <div className="language-icon-container language-icon-container-cursor" onClick={() => displayLanguageContainer('language-btn-container-mobile')}>
                        <FontAwesomeIcon icon={faGlobe} className='icon icon-hover language-icon-hover' /> {t('Language')}
                    </div>
                    <div className="language-btn-container languages" id='language-btn-container-mobile'>
                        <button className='language-btn arabic' onClick={() => switchLanguage('ar')}>{t('arabic')}</button>
                        <button className='language-btn english' onClick={() => switchLanguage('en')}>{t('english')}</button>
                    </div>
                </div>
            </div>
        </>
    );
}

export default AdminDashboardHeader;