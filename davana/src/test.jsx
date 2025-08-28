import './css/test.scss';
import HeaderImage from '/logo.png'; // Make sure the path is correct
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMagnifyingGlass, faGlobe, faShoppingBasket, faUser, faBars , faTimes , faSignOutAlt, faBoxArchive } from "@fortawesome/free-solid-svg-icons";
import { faHeart } from "@fortawesome/free-regular-svg-icons";

import { useContext } from "react";
import { BrandContext } from "./BrandContext";


import { useState, useEffect , useRef} from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import HeaderImage2 from './assets/header-img.png';

import AsafLogo from './assets/asaf-logo-small.png';
import LaverneLogo from './assets/laverne-logo.png';
import ThnyanLogo from './assets/thnyan.png';

import AsafLogoHover from './assets/asaf-hover.png';
import LaverneLogoHover from './assets/laverne-logo-hover.png';
import ThnyanLogoHover from './assets/thnyan-hover.png';

import AsafItems from './brands/asaf.jsx';
import LavernelItems from './brands/laverne.jsx';
import ThnyanItems from './brands/thnyan.jsx';
import AllItems from './brands/all-items.jsx';

import './i18n.jsx';

function Header() {
    const { t, i18n } = useTranslation();

    const switchLanguage = (lang) => {
        i18n.changeLanguage(lang);
    };

    const [isClicked, changIsClicked] = useState(false);

    const toggelElement = (containerId, elementEffectedId, elementClassName, buttonId, classButtonName , i) => {
        const elementEffected = document.getElementById(elementEffectedId);
        const buttonHover = document.getElementById(buttonId);

        if (!isClicked) {
            document.getElementById(containerId).style.opacity = '1';
            elementEffected.classList.add(elementClassName);
            buttonHover.classList.remove(classButtonName);

            changIsClicked(true);
        } else {
            document.getElementById('search-form').style.opacity = '0';
            elementEffected.classList.remove(elementClassName);
            buttonHover.classList.add(classButtonName);
            changIsClicked(false);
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
        // To ensure UI updates immediately after logout
        navigate('/'); 
    };

    function handelPages(PagePath) {
        navigate(PagePath);
    }

    useEffect(() => {
        document.body.dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
    }, [i18n.language]);


    const [isClickedMobile, changIsClickedMobile] = useState(false);

    function toggelElementMobile(EffectedElementId , Class) {
        const EffectedElement = document.getElementById(EffectedElementId);
        const ClassElement = document.getElementById(Class);

        if (!isClickedMobile) {
            EffectedElement.style.opacity = '1';
            EffectedElement.style.width = 'fit-content';
            ClassElement.style.fontSize = '1.5rem'
            
            changIsClickedMobile(true);
        } else {
            EffectedElement.style.opacity = '0';
            EffectedElement.style.width = '0';
            ClassElement.style.fontSize = '1.3rem'

            changIsClickedMobile(false);
        }
    }

    const AsafImge = useRef();
    const LeverneImage = useRef();
    const ThnyanImage = useRef();

    

    const { setActiveBrand } = useContext(BrandContext);

    function BrandItemsChange(brand) {
        setActiveBrand(brand.toLowerCase());
    }

    return (
        <>
        <div className="header-container">
            <div className="section-one">
                <img src={HeaderImage} alt="Logo Image" className='logo-img' />
                <ul className='nav-ul'>
                    <li className='nav-li home' onClick={() => handelPages('/')}>{t('home')}</li>
                    <li className='nav-li about' onClick={() => handelPages('/about')}>{t('about')}</li>
                </ul>
            </div>

            <div className="section-two">
                <button id='search-button' className='icon icon-hover' onClick={() => toggelElement('search-form', 'search-bar', 'active', 'search-button', 'icon-hover')}><FontAwesomeIcon icon={faMagnifyingGlass} /></button>
                <form id='search-form'>
                    <input type="search" placeholder={t('searchPlaceholder')} className='search-bar' id='search-bar' />
                </form>

                <div className='language-container desktop'>
                    <FontAwesomeIcon icon={faGlobe} className='icon icon-hover language-icon-hover' onClick={() => displayLanguageContainer('language-btn-container')}/>
                    <div className="language-btn-container" id='language-btn-container'>
                        <button className='language-btn arabic' onClick={() => switchLanguage('ar')}>{t('arabic')}</button>
                        <button className='language-btn english' onClick={() => switchLanguage('en')}>{t('english')}</button>
                    </div>
                </div>

                <button className='favourite icon icon-hover desktop' onClick={() => handelPages('/favorite')}><FontAwesomeIcon icon={faHeart} /></button>
                <button className='basket icon icon-hover' onClick={() => handelPages('/cart')}><FontAwesomeIcon icon={faShoppingBasket} /></button>

                <div className="account-container desktop">
                    <div className="user-icon-container icon-hover"><FontAwesomeIcon icon={faUser} className='user-icon' onClick={() => displayAccountContainer('dropMenu-account-container')} /></div>
                    <div className="dropMenu-account-container" id='dropMenu-account-container'>
                        <div className="account-btn-contaainer">
                                <button className='account-btn sign-up' onClick={() => handelPages('/log-in')}>{t('login')}</button>
                                <button className='account-btn create-account' onClick={() => handelPages('/sign-up')}>{t('createAccount')}</button>
                        </div>

                        <div className="account-list-container">
                            <ul className='account-ul'>
                                <li className='account-li' onClick={() => handelPages('/profile')}><div className='account-icon-container'><FontAwesomeIcon icon={faUser} className='user-icon account-icons' /></div>  {t('myAccount')}</li>
                                <li className='account-li' onClick={() => handelPages('/history')}><div className='order-icon-container'><FontAwesomeIcon icon={faShoppingBasket} className='account-icons' /></div>  {t('orderHistory')}</li>
                                <li className='account-li' onClick={handleLogout}><div className='order-icon-container'></div>  {t('Logout')}</li>
                            </ul>
                        </div>
                    </div>
                </div>

                <button className='dropMenu-icon-mobile' id='dropMenu-icon-mobile' onClick={() => toggelElementMobile('mobile' , 'dropMenu-icon-mobile')}><FontAwesomeIcon icon={isClickedMobile ? faTimes : faBars} /></button>
            </div>
            
        </div>

            {/* Mobile */}
            <div className="section-two mobile" id="mobile">
                    <div className='language-container brand-container'>
                        <div className="language-icon-container language-icon-container-cursor"  onClick={() => displayLanguageContainer('brands')}><FontAwesomeIcon icon={faBoxArchive} className='icon icon-hover language-icon-hover'/> {t('brands')}</div>
                        <div className="language-btn-container brands" id='brands'>
                            <div 
                                className="asaf brand-img-container"
                            >
                                <img 
                                    ref={AsafImge}
                                    src={AsafLogoHover} alt="Asaf Logo" 
                                    className="brands-logo-img"
                                    onClick={() => BrandItemsChange('asaf')}
                                />

                                
                            </div>
                            <div 
                                className="leverne brand-img-container"
                            >
                                <img 
                                    ref={LeverneImage}
                                    src={LaverneLogoHover} 
                                    alt="Laverne Logo" 
                                    className="brands-logo-img"
                                    onClick={() => BrandItemsChange('leverne')}
                                />
                            </div>
                            <div 
                                className="thnyan brand-img-container"
                            >
                            <img 
                                ref={ThnyanImage}
                                src={ThnyanLogoHover} 
                                alt="Thnyan Logo" 
                                className="brands-logo-img"
                                onClick={() => BrandItemsChange('thnyan')}
                            />
                            </div>
                        </div>
                    </div>
                    
                    <div className='language-container'>
                        <div className="language-icon-container language-icon-container-cursor"  onClick={() => displayLanguageContainer('language-btn-container-mobile')}><FontAwesomeIcon icon={faGlobe} className='icon icon-hover language-icon-hover'/> Language</div>
                        <div className="language-btn-container" id='language-btn-container-mobile'>
                            <button className='language-btn arabic' onClick={() => switchLanguage('ar')}>{t('arabic')}</button>
                            <button className='language-btn english' onClick={() => switchLanguage('en')}>{t('english')}</button>
                        </div>
                    </div>

                    <button className='favourite icon icon-hover' onClick={() => handelPages('/favorite')}><FontAwesomeIcon icon={faHeart} /> Favorite</button>

                    <div className="account-container">
                        <div className="user-icon-container icon-hover"  onClick={() => displayAccountContainer('dropMenu-account-container-mobile')} ><FontAwesomeIcon icon={faUser} className='user-icon'/>Account</div>
                        <div className="dropMenu-account-container" id='dropMenu-account-container-mobile'>
                            <div className="account-btn-contaainer">
                                    <button className='account-btn sign-up' onClick={() => handelPages('/log-in')}>{t('login')}</button>
                                    <button className='account-btn create-account' onClick={() => handelPages('/sign-up')}>{t('createAccount')}</button>
                            </div>

                            <div className="account-list-container">
                                <ul className='account-ul'>
                                    <li className='account-li' onClick={() => handelPages('/profile')}><div className='account-icon-container'><FontAwesomeIcon icon={faUser} className='user-icon account-icons' /></div>  {t('myAccount')}</li>
                                    <li className='account-li' onClick={() => handelPages('/history')}><div className='order-icon-container'><FontAwesomeIcon icon={faShoppingBasket} className='account-icons' /></div>  {t('orderHistory')}</li>
                                    <li className='account-li' onClick={handleLogout}><div className='order-icon-container'><FontAwesomeIcon icon={faSignOutAlt} /></div>  {t('Logout')}</li>
                                </ul>
                            </div>
                        </div>
                    </div>
            </div>
        </>
    );
}

export default Header;
