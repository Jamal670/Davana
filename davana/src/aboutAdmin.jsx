import './css/_about-admin.scss';
import AdminHeader from './adminHeader.jsx';
import Footer from './footer.jsx';
import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import i18n from './i18n.jsx';

function AboutAdmin() {
  const [isEditAboutModalOpen, setIsEditAboutModalOpen] = useState(false);
  const [aboutData, setAboutData] = useState({
    about_us: '',
    our_vision: '',
    our_values: '',
    contact_us: '',
    social_media: '',
  });

  const { t } = useTranslation();

  // Fetch About Data on Component Mount and Language Change
  useEffect(() => {
    fetchAboutData();
  }, [i18n.language]);

  const fetchAboutData = () => {
    const lang = i18n.language; // Get the current language
    fetch(`http://localhost:8081/api/about?lang=${lang}`)
      .then((response) => response.json())
      .then((data) => {
        setAboutData(data);
      })
      .catch((error) => console.error('Error fetching about data:', error));
  };

  // Handle Modal Open/Close
  const openModal = () => setIsEditAboutModalOpen(true);
  const closeModal = () => setIsEditAboutModalOpen(false);

  // Handle Form Submission
  const handleSave = (e) => {
    e.preventDefault();

    const updatedData = {
      lang: i18n.language, // Pass the current language
      about_us: e.target.about_us.value,
      our_vision: e.target.our_vision.value,
      our_values: e.target.our_values.value,
      contact_us: e.target.contact_us.value,
      social_media: e.target.social_media.value,
    };

    fetch('http://localhost:8081/api/about', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(updatedData),
    })
      .then((response) => response.text())
      .then((message) => {
        alert(message);
        closeModal();
        fetchAboutData(); // Refresh data after update
      })
      .catch((error) => console.error('Error updating about data:', error));
  };

  return (
    <>
      <AdminHeader />
      <div className="about-container-admin">
        <div className="about">
          <label className="about-label">{t('ABOUTUS')}</label>
          <p className="main-text">{aboutData.about_us}</p>

          <label className="sub-labels">{t('OurVision')}</label>
          <p className="sub-text">{aboutData.our_vision}</p>

          <label className="sub-labels">{t('OurValues')}</label>
          <p className="sub-text">{aboutData.our_values}</p>

          <label className="sub-labels">{t('ContactUs')}</label>
          <p className="sub-text">{aboutData.contact_us}</p>

          <label className="sub-labels">{t('SocialMediaLable')}</label>
          <p className="sub-text">{aboutData.social_media}</p>
        </div>

        <div className="edit-btn-container">
          <button className="about-edit-button" onClick={openModal}>
            {t('edit_btn')}
          </button>
        </div>

        {isEditAboutModalOpen && (
          <div className="modal-overlay">
            <div className="modal">
              <form onSubmit={handleSave}>
                <div className="about-text-edit">
                  <div className="about-input inputs-container">
                    <label className="edit-text-label">{t('ABOUTUS')}</label>
                    <textarea
                      name="about_us"
                      className="edit-textarea"
                      cols="4"
                      rows="5"
                      defaultValue={aboutData.about_us}
                    ></textarea>
                  </div>
                </div>

                <div className="other-text-edit">
                  <div className="ourVisition-contactUs">
                    <div className="ourVisition inputs-container">
                      <label className="edit-text-label">{t('OurVision')}</label>
                      <textarea
                        name="our_vision"
                        className="edit-textarea"
                        cols="4"
                        rows="5"
                        defaultValue={aboutData.our_vision}
                      ></textarea>
                    </div>

                    <div className="contactUs inputs-container">
                      <label className="edit-text-label">{t('ContactUs')}</label>
                      <textarea
                        name="contact_us"
                        className="edit-textarea"
                        cols="4"
                        rows="5"
                        defaultValue={aboutData.contact_us}
                      ></textarea>
                    </div>
                  </div>

                  <div className="ourValues-FollowUsOnSocialMedia">
                    <div className="ourValues inputs-container">
                      <label className="edit-text-label">{t('OurValues')}</label>
                      <textarea
                        name="our_values"
                        className="edit-textarea"
                        cols="4"
                        rows="5"
                        defaultValue={aboutData.our_values}
                      ></textarea>
                    </div>

                    <div className="FollowUsOnSocialMedia inputs-container">
                      <label className="edit-text-label social-media-lable">
                        {t('SocialMediaLable')}
                      </label>
                      <textarea
                        name="social_media"
                        className="edit-textarea"
                        cols="4"
                        rows="5"
                        defaultValue={aboutData.social_media}
                      ></textarea>
                    </div>
                  </div>
                </div>

                <div className="buttons-container">
                  <button type="submit" className="form-btns save-btn">
                    {t('save_btn')}
                  </button>
                  <button
                    type="button"
                    className="form-btns cancel-btn"
                    onClick={closeModal}
                  >
                    {t('cancel_btn')}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
      <Footer />
    </>
  );
}

export default AboutAdmin;