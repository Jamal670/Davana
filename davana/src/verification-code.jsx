import './css/forms.scss';
import FormImage from './assets/form-img.jfif';
import Header from './header.jsx';
import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import i18n from 'i18next';
import axios from 'axios';
import { useLocation, useNavigate } from 'react-router-dom';

function VerificationCode() {
    const { t } = useTranslation();
    const [email, setEmail] = useState('');
    const [otp, setOtp] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [resendDisabled, setResendDisabled] = useState(false);
    const [timer, setTimer] = useState(30);

    const location = useLocation();
    const navigate = useNavigate();
    const emailFromQuery = localStorage.getItem('Semail'); 

    useEffect(() => {
        if (emailFromQuery) {
            setEmail(emailFromQuery); 
        }
        document.body.dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
    }, [i18n.language, emailFromQuery]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setSuccess('');
    
        try {
            const response = await axios.post('http://localhost:8081/verify-email', { email, code: otp });
            setSuccess(response.data.message);
            setError('');  // Ensure error is cleared when success is set
    
            localStorage.setItem('email', email);
            localStorage.removeItem('Semail');
    
            const role = localStorage.getItem('role'); 
            if (role === 'Admin') {
                navigate('/admin-dashboard'); 
            } else {
                navigate('/'); 
            }
        } catch (err) {
            setError(err.response ? err.response.data.message : 'Invalid OTP. Please try again.');
            setSuccess('');  // Ensure success is cleared when error is set
        } finally {
            setLoading(false);
        }
    };
    

    const handleResendOTP = async () => {
        setResendDisabled(true);
        setTimer(30);
        setError('');  // Clear any previous error
        setSuccess('');  // Clear any previous success
    
        try {
            const response = await axios.put('http://localhost:8081/resend-otp', { email });
            setSuccess(response.data.message);
            setError('');  // Ensure error is cleared when success is set
        } catch (err) {
            setError(err.response ? err.response.data.message : 'Failed to resend OTP. Please try again.');
            setSuccess('');  // Ensure success is cleared when error is set
        }
    
        const interval = setInterval(() => {
            setTimer((prev) => {
                if (prev === 1) {
                    clearInterval(interval);
                    setResendDisabled(false);
                }
                return prev - 1;
            });
        }, 1000);
    };
    

    return (
        <>
            <Header />
            <div className="forms-container">
                <div className="form-container">
                    <div className="form-img-container">
                        <img src={FormImage} alt="Form Image" className="form-img" />
                    </div>
                    <div className="form">
                        <label className="verification-lable">{t('VerificationCode')}</label>
                        <div className="form-text verification-text">{t('VerificationText')}</div>
                    {error && <div className="error-message"
                                style={{
                                    textAlign: 'center',       // Centers the text
                                    color: 'red',              // Set the text color to red
                                    fontWeight: 'bold',        // Makes the text bold
                                    marginTop: '10px',         // Adds some space above the error message
                                    fontSize: '14px',          // Adjusts font size
                                }}>{error}</div>}
                    {success && <div className="error-message"
                                style={{
                                    textAlign: 'center',       // Centers the text
                                    color: 'green',              // Set the text color to red
                                    fontWeight: 'bold',        // Makes the text bold
                                    marginTop: '10px',         // Adds some space above the error message
                                    fontSize: '14px',          // Adjusts font size
                                }}>{success}</div>}
                        <form onSubmit={handleSubmit}>
                            <input
                                type="text"
                                name="otp"
                                value={otp}
                                onChange={(e) => setOtp(e.target.value)}
                                placeholder={t('VerificationInput')}
                                required
                            />
                            <input
                                type="submit"
                                value={t('CONTINUE')}
                                className="input-btn"
                                disabled={loading}
                            />
                        </form>
                        {loading && <div>{t('Loading')}</div>}
                        
                        <div className="form-text resend-code">
                            <div><strong>{t('NotReceive')}</strong></div>
                            <div>
                                {resendDisabled ? (
                                    `${t('Resend')} 00:${timer < 10 ? `0${timer}` : timer} ${t('seconds')}`
                                ) : (
                                    <button onClick={handleResendOTP} disabled={resendDisabled}>
                                        {t('Resend')}
                                    </button>
                                )}
                            </div>
                        </div>
                        <div className="form-text">{t('Note2')}</div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default VerificationCode;