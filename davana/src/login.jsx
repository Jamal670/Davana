import './css/forms.scss';
import FormImage from './assets/form-img.jfif';
import Header from './header.jsx';
import { useNavigate } from 'react-router-dom';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import i18n from 'i18next';
import axios from 'axios';

function LogIn() {
    const navigate = useNavigate();
    const { t } = useTranslation();

    useEffect(() => {
        localStorage.removeItem('email');
        localStorage.removeItem('Semail');
        localStorage.removeItem('role'); 
        document.body.dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
    }, [i18n.language]);

    const [email, setEmail] = useState('');
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setEmail(e.target.value);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(''); // Reset error state before the new request

        try {
            const response = await axios.put('http://localhost:8081/login', { email });

            if (response.status === 200) {
                localStorage.setItem('Semail', email);
                localStorage.setItem('role', response.data.role); // Store the role in local storage

               
                    navigate('/verification-code'); // Redirect to OTP verification page for non-admin users
                
            }
        } catch (error) {
            console.error('Login error:', error); // Log error for debugging
            setError(error.response ? error.response.data.message : 'Login failed. Please try again.');
        }
    };

    return (
        <>
            <Header />
            <div className="forms-container">
                <div className="form-container login-container">
                    <div className="form-img-container">
                        <img src={FormImage} alt="Form Image" className='form-img' />
                    </div>
                    <div className="form">
                        <label className="form-lable">{t('login')}</label>
                        {error && (
                            <div
                                className="error-message"
                                style={{
                                    textAlign: 'center',
                                    color: 'red',
                                    fontWeight: 'bold',
                                    marginTop: '10px',
                                    fontSize: '14px',
                                }}
                            >
                                {error}
                            </div>
                        )}
                        <form onSubmit={handleSubmit}>
                            <input 
                                type="email" 
                                name="email" 
                                placeholder={t('EnterEmail')} 
                                value={email} 
                                onChange={handleChange} 
                                required 
                            />
                            <button type="submit" className='input-btn'>{t('CONTINUE')}</button>
                        </form>
                        <div className="form-text login-text">{t('PrivacyNotice')}</div>
                        <div className="form-text">
                            {t('DAVANAPerfumes')} 
                            <a href="#" onClick={(e) => { e.preventDefault(); navigate('/sign-up'); }}>
                                {t('CreateAccount')}
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default LogIn;