import './css/_header.scss';
import HeaderImage from '/logo.png'; // Make sure the path is correct
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMagnifyingGlass, faGlobe, faShoppingBasket, faUser, faBars, faTimes, faSignOutAlt, faBoxArchive } from "@fortawesome/free-solid-svg-icons";
import { faHeart } from "@fortawesome/free-regular-svg-icons";

import { useContext } from "react";
import { BrandContext } from "./BrandContext";

import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import AsafLogoHover from './assets/asaf-hover.png';
import LaverneLogoHover from './assets/laverne-logo-hover.png';
import ThnyanLogoHover from './assets/thnyan-hover.png';

import './i18n.jsx';

function ViewAllHeader({ onSearch }) {
    const { t, i18n } = useTranslation();

    const [searchQuery, setSearchQuery] = useState('');
    const [isClicked, setIsClicked] = useState(false);
    const [isClickedLanguageIcon, setIsClickedLanguageIcon] = useState(false);
    const [isClickedAccountIcon, setIsClickedAccountIcon] = useState(false);
    const [isClickedMobile, setIsClickedMobile] = useState(false);

    const navigate = useNavigate();
    const { setActiveBrand } = useContext(BrandContext);

    const handleSearch = (e) => {
        e.preventDefault();
        onSearch(searchQuery);
    };

    const handleLogout = () => {
        localStorage.removeItem('email'); // Remove email from local storage
        navigate('/'); // Redirect to home page
    };

    const handlePages = (pagePath) => {
        navigate(pagePath);
    };

    const toggleElement = (containerId, elementEffectedId, elementClassName, buttonId, classButtonName) => {
        const elementEffected = document.getElementById(elementEffectedId);
        const buttonHover = document.getElementById(buttonId);

        if (!isClicked) {
            document.getElementById(containerId).style.opacity = '1';
            elementEffected.classList.add(elementClassName);
            buttonHover.classList.remove(classButtonName);
            setIsClicked(true);
        } else {
            document.getElementById(containerId).style.opacity = '0';
            elementEffected.classList.remove(elementClassName);
            buttonHover.classList.add(classButtonName);
            setIsClicked(false);
        }
    };

    const displayLanguageContainer = (containerId) => {
        const languageContainer = document.getElementById(containerId);

        if (!isClickedLanguageIcon) {
            languageContainer.style.opacity = "1";
            languageContainer.style.visibility = "visible";
            languageContainer.style.zIndex = '100';
            setIsClickedLanguageIcon(true);
        } else {
            languageContainer.style.opacity = "0";
            languageContainer.style.visibility = "hidden";
            setIsClickedLanguageIcon(false);
        }
    };

    const displayAccountContainer = (containerId) => {
        const container = document.getElementById(containerId);

        if (!isClickedAccountIcon) {
            container.style.opacity = "1";
            container.style.visibility = "visible";
            container.style.zIndex = '100';
            setIsClickedAccountIcon(true);
        } else {
            container.style.opacity = "0";
            container.style.visibility = "hidden";
            setIsClickedAccountIcon(false);
        }
    };

    const toggleElementMobile = (effectedElementId, classElementId) => {
        const effectedElement = document.getElementById(effectedElementId);
        const classElement = document.getElementById(classElementId);

        if (!isClickedMobile) {
            effectedElement.style.opacity = '1';
            effectedElement.style.width = 'fit-content';
            effectedElement.style.display = 'flex';
            classElement.style.fontSize = '1.5rem';
            setIsClickedMobile(true);
        } else {
            effectedElement.style.opacity = '0';
            effectedElement.style.width = '0';
            effectedElement.style.display = 'none';
            classElement.style.fontSize = '1.3rem';
            setIsClickedMobile(false);
        }
    };

    const BrandItemsChange = (brand) => {
        setActiveBrand(brand.toLowerCase());
    };

    const email = localStorage.getItem('email'); // Check if email exists in local storage

    return (
        <>
            <div className="header-container">
                <div className="section-one">
                    <img src={HeaderImage} alt="Logo Image" className='logo-img' onClick={() => handlePages('/')} />
                    <ul className='nav-ul'>
                        <li className='nav-li home' onClick={() => handlePages('/')}>{t('home')}</li>
                        <li className='nav-li about' onClick={() => handlePages('/about')}>{t('about')}</li>
                    </ul>
                </div>

                <div className="section-two">
                    <button id='search-button' className='icon icon-hover' onClick={() => toggleElement('search-form', 'search-bar', 'active', 'search-button', 'icon-hover')}>
                        <FontAwesomeIcon icon={faMagnifyingGlass} />
                    </button>
                    <form id='search-form' onSubmit={handleSearch}>
                        <input 
                            type="search" 
                            placeholder={t('searchPlaceholder')} 
                            className='search-bar' 
                            id='search-bar' 
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </form>

                    <div className='language-container desktop'>
                        <FontAwesomeIcon icon={faGlobe} className='icon icon-hover language-icon-hover' onClick={() => displayLanguageContainer('language-btn-container')} />
                        <div className="language-btn-container" id='language-btn-container'>
                            <button className='language-btn arabic' onClick={() => i18n.changeLanguage('ar')}>{t('arabic')}</button>
                            <button className='language-btn english' onClick={() => i18n.changeLanguage('en')}>{t('english')}</button>
                        </div>
                    </div>

                    <button className='favourite icon icon-hover desktop' onClick={() => handlePages('/favorite')}>
                        <FontAwesomeIcon icon={faHeart} />
                    </button>
                    <button className='basket icon icon-hover' onClick={() => handlePages('/cart')}>
                        <FontAwesomeIcon icon={faShoppingBasket} />
                    </button>

                    <div className="account-container desktop">
                        <div className="user-icon-container icon-hover">
                            <FontAwesomeIcon icon={faUser} className='user-icon' onClick={() => displayAccountContainer('dropMenu-account-container')} />
                        </div>
                        <div className="dropMenu-account-container" id='dropMenu-account-container'>
                            {!email ? (
                                <div className="account-btn-contaainer">
                                    <button className='account-btn sign-up' onClick={() => handlePages('/log-in')}>{t('login')}</button>
                                    <button className='account-btn create-account' onClick={() => handlePages('/sign-up')}>{t('createAccount')}</button>
                                </div>
                            ) : (
                                <div className="account-list-container">
                                    <ul className='account-ul'>
                                        <li className='account-li' onClick={() => handlePages('/profile')}>
                                            <div className='account-icon-container'>
                                                <FontAwesomeIcon icon={faUser} className='user-icon account-icons' />
                                            </div>
                                            {t('myAccount')}
                                        </li>
                                        <li className='account-li' onClick={() => handlePages('/history')}>
                                            <div className='order-icon-container'>
                                                <FontAwesomeIcon icon={faShoppingBasket} className='account-icons' />
                                            </div>
                                            {t('orderHistory')}
                                        </li>
                                        <li className='account-li' onClick={handleLogout}>
                                            <div className='order-icon-container'>
                                                <FontAwesomeIcon icon={faSignOutAlt} />
                                            </div>
                                            {t('Logout')}
                                        </li>
                                    </ul>
                                </div>
                            )}
                        </div>
                    </div>

                    <button className='dropMenu-icon-mobile' id='dropMenu-icon-mobile' onClick={() => toggleElementMobile('mobile', 'dropMenu-icon-mobile')}>
                        <FontAwesomeIcon icon={isClickedMobile ? faTimes : faBars} />
                    </button>
                </div>
            </div>

            {/* Mobile Section */}
            <div className="section-two mobile" id="mobile">
                <div className='language-container brand-container'>
                    <div className="language-icon-container language-icon-container-cursor" onClick={() => displayLanguageContainer('brands')}>
                        <FontAwesomeIcon icon={faBoxArchive} className='icon icon-hover language-icon-hover' /> {t('brands')}
                    </div>
                    <div className="language-btn-container brands-header" id='brands'>
                        <div className="asaf brand-img-container">
                            <img
                                src={AsafLogoHover}
                                alt="Asaf Logo"
                                className="brands-logo-img"
                                onClick={() => BrandItemsChange('asaf')}
                            />
                        </div>
                        <div className="leverne brand-img-container">
                            <img
                                src={LaverneLogoHover}
                                alt="Laverne Logo"
                                className="brands-logo-img"
                                onClick={() => BrandItemsChange('leverne')}
                            />
                        </div>
                        <div className="thnyan brand-img-container">
                            <img
                                src={ThnyanLogoHover}
                                alt="Thnyan Logo"
                                className="brands-logo-img"
                                onClick={() => BrandItemsChange('thnyan')}
                            />
                        </div>
                    </div>
                </div>

                <div className='language-container'>
                    <div className="language-icon-container language-icon-container-cursor" onClick={() => displayLanguageContainer('language-btn-container-mobile')}>
                        <FontAwesomeIcon icon={faGlobe} className='icon icon-hover language-icon-hover' /> {t('Language')}
                    </div>
                    <div className="language-btn-container" id='language-btn-container-mobile'>
                        <button className='language-btn arabic' onClick={() => i18n.changeLanguage('ar')}>{t('arabic')}</button>
                        <button className='language-btn english' onClick={() => i18n.changeLanguage('en')}>{t('english')}</button>
                    </div>
                </div>

                <button className='favourite icon icon-hover' onClick={() => handlePages('/favorite')}>
                    <FontAwesomeIcon icon={faHeart} /> {t('FavoriteMenu')}
                </button>

                <div className="account-container">
                    <div className="user-icon-container icon-hover" onClick={() => displayAccountContainer('dropMenu-account-container-mobile')}>
                        <FontAwesomeIcon icon={faUser} className='user-icon' />{t('Account')}
                    </div>
                    <div className="dropMenu-account-container" id='dropMenu-account-container-mobile'>
                        {!email ? (
                            <div className="account-btn-contaainer">
                                <button className='account-btn sign-up' onClick={() => handlePages('/log-in')}>{t('login')}</button>
                                <button className='account-btn create-account' onClick={() => handlePages('/sign-up')}>{t('createAccount')}</button>
                            </div>
                        ) : (
                            <div className="account-list-container">
                                <ul className='account-ul'>
                                    <li className='account-li' onClick={() => handlePages('/profile')}>
                                        <div className='account-icon-container'>
                                            <FontAwesomeIcon icon={faUser} className='user-icon account-icons' />
                                        </div>
                                        {t('myAccount')}
                                    </li>
                                    <li className='account-li' onClick={() => handlePages('/history')}>
                                        <div className='order-icon-container'>
                                            <FontAwesomeIcon icon={faShoppingBasket} className='account-icons' />
                                        </div>
                                        {t('orderHistory')}
                                    </li>
                                    <li className='account-li' onClick={handleLogout}>
                                        <div className='order-icon-container'>
                                            <FontAwesomeIcon icon={faSignOutAlt} />
                                        </div>
                                        {t('Logout')}
                                    </li>
                                </ul>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
}

export default ViewAllHeader;