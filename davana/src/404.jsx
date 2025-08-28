import './css/general.scss';


import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from "react-i18next";
import i18n from "i18next";

function Page404() {
    const { t } = useTranslation(); // استخدام الترجمة

    useEffect(() => { // تصحيح الدالة هنا
        document.body.dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
    }, [i18n.language]);

    const navigate = useNavigate()
    
    function handelPages(PagePath) {
        navigate(PagePath);
    }
    return (
        <div className="page404-container">
            <div className="page404">
                <h1 className="page404-title">404</h1>
                <p className="page404-message">Oops! The page you're looking for doesn't exist.</p>
                <button className="page404-btn" onClick={() => handelPages('/')}>Go Back to Home</button>
            </div>
        </div>
    );
}

export default Page404;
