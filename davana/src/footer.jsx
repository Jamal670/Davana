import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faInstagram, faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { faPhone } from "@fortawesome/free-solid-svg-icons";
import { useTranslation } from "react-i18next";
import { useNavigate } from 'react-router-dom';
import i18n from "i18next";

function Footer() {
    const { t } = useTranslation();

    const navigate = useNavigate()
    
    function handelPages(PagePath) {
        navigate(PagePath);
    }
        
    return(
        <div className="footer">
            <div className="copy-rights">
                <p className="copy-rights-text">
                    &copy; {t("footer_text")}
                </p>
            </div>
            

            <div className="pages">
                <a href="" onClick={() => handelPages('/privacy-policy')} className="link">{t("privacy_policy")}</a> |
                <a href="" onClick={() => handelPages('/terms-conditions')} className="link"> {t("terms_conditions")}</a>
            </div>

            <div className="contact-us">
                <div className="icons">
                    <div className="icon-container"><a href="https://www.instagram.com/davana_om/?hl=ar" target='_blank' className="socail-medai-icons"><FontAwesomeIcon icon={faInstagram} className="icon"/></a> | </div>
                    <div className="icon-container"><a href="https://api.whatsapp.com/send?phone=96877416766"  target='_blank' className="socail-medai-icons"><FontAwesomeIcon icon={faWhatsapp} className="icon"/></a></div>
                </div>
            </div>
        </div>
    );
}
export default Footer