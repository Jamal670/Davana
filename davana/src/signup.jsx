import './css/forms.scss';
import FormImage from './assets/form-img.jfif';
import Header from './header.jsx';
import { useNavigate } from 'react-router-dom';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import i18n from 'i18next';
import axios from 'axios';

function SignUp() {
    const navigate = useNavigate();
    const { t } = useTranslation();

    useEffect(() => {
        localStorage.removeItem('email');
        localStorage.removeItem('role');
        localStorage.removeItem('Semail');
        document.body.dir = i18n.dir();
    }, [i18n.language]);

    const [formData, setFormData] = useState({
        name: '',
        phoneNumber: '',
        email: '',
        password: '',
    });

    const [error, setError] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(''); // Clear previous errors

        try {
            const payload = {
                name: formData.name,
                email: formData.email,
                phoneNumber: formData.phoneNumber,
                password: formData.password,
            };

            const response = await axios.post('http://localhost:8081/signup', payload);
            if (response.status === 201) {
                localStorage.setItem('Semail', formData.email);
                navigate('/log-in');
            }
        } catch (error) {
            if (error.response) {
                setError(error.response.data.message || 'Signup failed. Please try again.');
            } else if (error.request) {
                setError('Network error. Please check your connection and try again.');
            } else {
                setError('An unexpected error occurred. Please try again.');
            }
        }
    };

    return (
        <>
            <Header />
            <div className="forms-container">
                <div className="form-container">
                    <div className="form-img-container">
                        <img src={FormImage} alt="Form" className="form-img" />
                    </div>
                    <div className="form">
                        <label className="form-lable">{t('Signup')}</label>
                        {error && (
                            <div
                                className="error-message"
                                style={{
                                    textAlign: 'center',       // Centers the text
                                    color: 'red',              // Set the text color to red
                                    fontWeight: 'bold',        // Makes the text bold
                                    marginTop: '10px',         // Adds some space above the error message
                                    fontSize: '14px',          // Adjusts font size
                                }}
                            >
                                {error}
                            </div>
                        )}
                        <form onSubmit={handleSubmit}>
                            <input
                                type="text"
                                name="name"
                                placeholder={t('YourName')}
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />
                            <input
                                type="tel"
                                name="phoneNumber"
                                placeholder={t('mobile_number')}
                                value={formData.phoneNumber}
                                onChange={handleChange}
                                required
                                maxLength={11}
                            />
                            <input
                                type="email"
                                name="email"
                                placeholder={t('Email')}
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                            <input
                                type="password"
                                name="password"
                                placeholder={t('password2')}
                                value={formData.password}
                                onChange={handleChange}
                                required
                            />
                            <input
                                type="submit"
                                value={t('CONTINUE')}
                                className="input-btn"
                            />
                        </form>
                        <div className="form-text">
                            {t('AlreadyAccount')}
                            <a
                                href="#"
                                onClick={(e) => {
                                    e.preventDefault();
                                    navigate('/log-in');
                                }}
                            >
                                {t('login')}
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default SignUp;