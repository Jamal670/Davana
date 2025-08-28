import './css/about.scss';
import Header from './header.jsx';
import Footer from './footer.jsx';
import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import i18n from './i18n.jsx';

function About() {
  const { t } = useTranslation();
  const [aboutData, setAboutData] = useState({
    about_us: '',
    our_vision: '',
    our_values: '',
    contact_us: '',
    social_media: '',
  });

  // Fetch About Data on Component Mount and Language Change
  useEffect(() => {
    fetchAboutData();
    document.body.dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
  }, [i18n.language]);

  const fetchAboutData = () => {
    const lang = i18n.language; // Get the current language
    fetch(`http://localhost:8081/api/about?lang=${lang}`) // Include lang in the query
      .then((response) => response.json())
      .then((data) => {
        setAboutData(data);
      })
      .catch((error) => console.error('Error fetching about data:', error));
  };

  return (
    <>
      <Header />
      <div className="about-container">
        <div className="about">
          <label className="about-label">{t('ABOUTUS')}</label>
          <p className="main-text">{aboutData.about_us}</p>

          <label className="sub-labels">{t('OurVision')}</label>
          <p className="sub-text">{aboutData.our_vision}</p>

          <label className="sub-labels">{t('OurValues')}</label>
          <p className="sub-text">{aboutData.our_values}</p>

          <label className="sub-labels">{t('ContactUs')}</label>
          <p className="sub-text">
            {aboutData.contact_us}
            <ul className="contact-us-ul">
              <li>
                {t('email')} <span>DAVANA.OM@outlook.com</span>
              </li>
              <li>
                {t('phone')} <span>77416766</span>
              </li>
            </ul>
          </p>

          <label className="sub-labels">{t('SocialMediaLable')}</label>
          <p className="sub-text">
            {aboutData.social_media}
            <ul>
              <li>
                {t('SocialMedia')} :
                <ul className="socail-media-ul">
                  <li>
                    <a href="https://www.instagram.com/davana_om">
                      {t('Instagram')}
                    </a>
                  </li>
                  <li>
                    <a href="http://Wa.me/96877416766">{t('WhatsApp')}</a>
                  </li>
                </ul>
              </li>
            </ul>
          </p>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default About;