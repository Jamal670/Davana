import '../css/brands.scss';

import React , {useEffect} from 'react';

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faShoppingBasket } from "@fortawesome/free-solid-svg-icons";
import { faHeart } from "@fortawesome/free-regular-svg-icons";

import AroqueteCometeSet from '../assets/aroquete comete set.jpeg';
import WhildColt from '../assets/whild colt.jpeg';

import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next'; // إضافة الترجمة

import i18n from 'i18next';

function AsafItems() {

    const { t } = useTranslation(); // استخدام الترجمة

    const navigate = useNavigate();

    function handelViewAll(ref) {
        navigate(ref);
    }

    useEffect(() => { // تصحيح الدالة هنا
        document.body.dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
    }, [i18n.language]);

    return (
        <div className="items-container">
            <div className="brand-item" onClick={() => handelViewAll('/product-info')}>
                <div className="img-container">
                    <button className='img-btn faHeart'><FontAwesomeIcon icon={faHeart} /></button>
                    <button className='img-btn'><FontAwesomeIcon icon={faShoppingBasket} /></button>
                    <img src={WhildColt} alt={t("shopByBrands")} />
                </div>

                <div className="item-detailes">
                    <div className="item-name">{t('wildColt')}</div>
                    <div className="item-price">{t('wildColtPrice')}</div>
                </div>
            </div>
            
            <div className="brand-item" onClick={() => handelViewAll('/product-info')}>
                <div className="img-container">
                    <button className='img-btn img-but-border faHeart'><FontAwesomeIcon icon={faHeart} /></button>
                    <button className='img-btn img-but-border'><FontAwesomeIcon icon={faShoppingBasket} /></button>
                    <img src={AroqueteCometeSet} alt={t("shopByBrands")} />
                </div>

                <div className="item-detailes" >
                    <div className="item-name">{t('aroqueteCometeSet')}</div>
                    <div className="item-price">{t('aroqueteCometeSetPrice')}</div>
                </div>
            </div>
        </div>
    );
}

export default AsafItems;
