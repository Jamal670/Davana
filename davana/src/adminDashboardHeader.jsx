import './css/admin-header.scss';

import HeaderImage from '/logo.png'; // تأكد من المسار
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMagnifyingGlass , faGlobe , faAngleDown , faUser, faL} from "@fortawesome/free-solid-svg-icons";
import { faHeart } from "@fortawesome/free-regular-svg-icons"; 

import { useState , useRef , useEffect } from 'react';

import { useNavigate } from 'react-router-dom';


import { useTranslation } from 'react-i18next';

import './i18n.jsx';


function AdminDashboardHeader() {
    const { t, i18n } = useTranslation();

    const switchLanguage = (lang) => {
            i18n.changeLanguage(lang);
        };
    
    useEffect(() => { // تصحيح الدالة هنا
        document.body.dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
    }, [i18n.language]);

    const [isClicked , changIsClicked] = useState(false);

    const toggelElement = (containerId ,  elementEffectedId , elementClassName , buttonId , classButtonName) => {

        const elementEffected = document.getElementById(elementEffectedId);
        const buttonHover = document.getElementById(buttonId);
        

        if (!isClicked) {
            document.getElementById(containerId).style.opacity = '1';
            elementEffected.classList.add(elementClassName);
            buttonHover.classList.remove(classButtonName);

            changIsClicked(true)
        }
        else {
            document.getElementById('search-form').style.opacity = '0';
            elementEffected.classList.remove(elementClassName);
            buttonHover.classList.add(classButtonName);
            changIsClicked(false)
        }

        }

        const [isClickedLanguageIcon , changeIsClickedLanguageIcon] = useState(false);

        const displayLanguageContainer = (containerId) => {

        const languageContainer = document.getElementById(containerId);

        if(!isClickedLanguageIcon) {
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
    
    const navigate = useNavigate()

    function handelPages(PagePath) {
        navigate(PagePath);
    }

    return (
        <div className="header-container-admin">
            <div className="section-one-admin">
                <img src={HeaderImage} alt="Logo Image" className='logo-img' onClick={() => handelPages('/admin')}/>
                <ul className='nav-ul'>
                    <li className='nav-li' onClick={() => {
                        handelPages('/admin');
                    }}
                        >Home
                    </li>
                    <li className='nav-li about' onClick={() => handelPages('/about')}>About</li>
                </ul>
            </div>

            <div className="section-two-admin">
                
                <div className="language-and-admin-btn-container">
                    <div className='language-container language-container-admin'>
                        <FontAwesomeIcon icon={faGlobe} className='icon icon-hover language-icon-hover' onClick={() => displayLanguageContainer('language-btn-container')}/>
                        <div className="language-btn-container" id='language-btn-container'>
                            <button className='language-btn arabic' onClick={() => switchLanguage('ar')}>{t('arabic')}</button>
                            <button className='language-btn english' onClick={() => switchLanguage('en')}>{t('english')}</button>
                        </div>
                    </div>

                    <button className='admin-button admin-button-desktop' onClick={() => handelPages('/admin-dashboard')}>
                        {t('Admin')}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default AdminDashboardHeader;