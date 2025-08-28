import './css/_header.scss';
import HeaderImage from '/logo.png';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { 
  faMagnifyingGlass, 
  faGlobe, 
  faShoppingBasket, 
  faUser, 
  faBars, 
  faTimes, 
  faSignOutAlt 
} from "@fortawesome/free-solid-svg-icons";
import { faHeart } from "@fortawesome/free-regular-svg-icons";
import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import './i18n.jsx';
import axios from 'axios';

function Header({ onSearch }) {
    const { t, i18n } = useTranslation();
    const navigate = useNavigate();
    const location = useLocation();
    const [isClickedMobile, changIsClickedMobile] = useState(false);
    const [isClicked, changIsClicked] = useState(false);
    const [isClickedLanguageIcon, changeIsClickedLanguageIcon] = useState(false);
    const [isClickedAccountIcon, changeIsClickedAccountIcon] = useState(false);
    const [favoriteCount, setFavoriteCount] = useState(0);
    const [cartCount, setCartCount] = useState(0);
    const [searchQuery, setSearchQuery] = useState('');
    const isLoggedIn = !!localStorage.getItem('email');

    const handleSearch = (e) => {
        e.preventDefault();
        if (location.pathname === '/') {
            navigate(`/?search=${encodeURIComponent(searchQuery)}`);
            onSearch(searchQuery);
        } else {
            navigate(`/`);
        }
        setSearchQuery('');
    };

    const switchLanguage = (lang) => {
        i18n.changeLanguage(lang);
    };

    useEffect(() => {
        if (isLoggedIn) {
            const email = localStorage.getItem('email');
            axios.get(`http://localhost:8081/favorites?email=${email}`)
                .then((response) => {
                    setFavoriteCount(response.data.length);
                })
                .catch((error) => {
                    console.error('Error fetching favorites:', error);
                });
        }
    }, [isLoggedIn]);

    useEffect(() => {
        if (isLoggedIn) {
            const email = localStorage.getItem('email');
            axios.get(`http://localhost:8081/cart2?email=${email}`)
                .then((response) => {
                    setCartCount(response.data.length);
                })
                .catch((error) => {
                    console.error('Error fetching cart items:', error);
                });
        }
    }, [isLoggedIn]);

    const toggelElementMobile = (EffectedElementId, Class) => {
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

    const toggelElement = (containerId, elementEffectedId, elementClassName, buttonId, classButtonName) => {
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

    const handleLogout = () => {
        localStorage.removeItem('email');
        navigate('/');
        window.location.reload();
    };

    function handelPages(PagePath) {
        navigate(PagePath);
    }

    useEffect(() => {
        document.body.dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
    }, [i18n.language]);

    return (
        <>
            <div className="header-container">
                <div className="section-one">
                    <img src={HeaderImage} alt="Logo" className='logo-img' onClick={() => handelPages('/')} />
                    <ul className='nav-ul'>
                        <li className='nav-li home' onClick={() => handelPages('/')}>{t('home')}</li>
                        <li className='nav-li about' onClick={() => handelPages('/about')}>{t('about')}</li>
                    </ul>
                </div>

                <div className="section-two">
                    <button id='search-button' className='icon icon-hover' onClick={() => toggelElement('search-form', 'search-bar', 'active', 'search-button', 'icon-hover')}>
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
                            <button className='language-btn arabic' onClick={() => switchLanguage('ar')}>{t('arabic')}</button>
                            <button className='language-btn english' onClick={() => switchLanguage('en')}>{t('english')}</button>
                        </div>
                    </div>

                    <button className='favourite icon icon-hover desktop' onClick={() => handelPages('/favorite')}>
                        <FontAwesomeIcon icon={faHeart} />
                        {favoriteCount > 0 && <span className="favorite-count">{favoriteCount}</span>}
                    </button>
                    
                    <button className='basket icon icon-hover' onClick={() => handelPages('/cart')}>
                        <FontAwesomeIcon icon={faShoppingBasket} />
                        {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
                    </button>

                    <div className="account-container desktop">
                        <div className="user-icon-container icon-hover">
                            <FontAwesomeIcon 
                                icon={faUser} 
                                className='user-icon' 
                                onClick={() => displayAccountContainer('dropMenu-account-container')} 
                            />
                        </div>
                        <div className="dropMenu-account-container" id='dropMenu-account-container'>
                            {!isLoggedIn ? (
                                <div className="account-btn-contaainer">
                                    <button className='account-btn sign-up' onClick={() => handelPages('/log-in')}>
                                        {t('login')}
                                    </button>
                                    <button className='account-btn create-account' onClick={() => handelPages('/sign-up')}>
                                        {t('createAccount')}
                                    </button>
                                </div>
                            ) : (
                                <div className="account-list-container">
                                    <ul className='account-ul'>
                                        <li className='account-li' onClick={() => handelPages('/profile')}>
                                            <div className='account-icon-container'>
                                                <FontAwesomeIcon icon={faUser} className='user-icon account-icons' />
                                            </div>
                                            {t('myAccount')}
                                        </li>
                                        <li className='account-li' onClick={() => handelPages('/history')}>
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

                    <button className='dropMenu-icon-mobile' id='dropMenu-icon-mobile' onClick={() => toggelElementMobile('mobile', 'dropMenu-icon-mobile')}>
                        <FontAwesomeIcon icon={isClickedMobile ? faTimes : faBars} />
                    </button>
                </div>

                {/* Mobile Section */}
                <div className="section-two mobile" id="mobile">
                    <div className='language-container'>
                        <div className="language-icon-container language-icon-container-cursor" onClick={() => displayLanguageContainer('language-btn-container-mobile')}>
                            <FontAwesomeIcon icon={faGlobe} className='icon icon-hover language-icon-hover'/> 
                            {t('Language')}
                        </div>
                        <div className="language-btn-container languages" id='language-btn-container-mobile'>
                            <button className='language-btn arabic' onClick={() => switchLanguage('ar')}>{t('arabic')}</button>
                            <button className='language-btn english' onClick={() => switchLanguage('en')}>{t('english')}</button>
                        </div>
                    </div>

                    <button className='favourite icon icon-hover' onClick={() => handelPages('/favorite')}>
                        <FontAwesomeIcon icon={faHeart} /> {t('FavoriteMenu')}
                        {favoriteCount > 0 && <span className="favorite-count">{favoriteCount}</span>}
                    </button>

                    <div className="account-container">
                        <div className="user-icon-container icon-hover" onClick={() => displayAccountContainer('dropMenu-account-container-mobile')}>
                            <FontAwesomeIcon icon={faUser} className='user-icon'/> {t('Account')}
                        </div>
                        <div className="dropMenu-account-container" id='dropMenu-account-container-mobile'>
                            {!isLoggedIn ? (
                                <div className="account-btn-contaainer">
                                    <button className='account-btn sign-up' onClick={() => handelPages('/log-in')}>
                                        {t('login')}
                                    </button>
                                    <button className='account-btn create-account' onClick={() => handelPages('/sign-up')}>
                                        {t('createAccount')}
                                    </button>
                                </div>
                            ) : (
                                <div className="account-list-container">
                                    <ul className='account-ul'>
                                        <li className='account-li' onClick={() => handelPages('/profile')}>
                                            <div className='account-icon-container'>
                                                <FontAwesomeIcon icon={faUser} className='user-icon account-icons' />
                                            </div>
                                            {t('myAccount')}
                                        </li>
                                        <li className='account-li' onClick={() => handelPages('/history')}>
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
            </div>

            <button className='basket basket-mobile icon icon-hover' onClick={() => handelPages('/cart')}>
                <FontAwesomeIcon icon={faShoppingBasket} />
                {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
            </button>
        </>
    );
}

export default Header;