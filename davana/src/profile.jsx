import './css/profile.scss';
import Header from './header.jsx';
import Footer from './footer.jsx';
import axios from 'axios';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCreditCard, faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

function Profile() {
    const { t } = useTranslation();
    const [userProfile, setUserProfile] = useState({});
    const [cards, setCards] = useState([]);
    const [isEditProfileModalOpen, setIsEditProfileModalOpen] = useState(false);
    const [isEditCardModalOpen, setIsEditCardModalOpen] = useState(false);
    const [isDeleteAccountModalOpen, setIsDeleteAccountModalOpen] = useState(false);
    const [isAddCardModalOpen, setIsAddCardModalOpen] = useState(false);
    const [selectedCard, setSelectedCard] = useState(null);
    const [selectedCardId, setSelectedCardId] = useState(null);
    const [deleteMessage, setDeleteMessage] = useState('');
    const [showPassword, setShowPassword] = useState(false); // State for password visibility

    const userEmail = localStorage.getItem('email');

    useEffect(() => {
        if (userEmail) {
            fetchUserProfile(userEmail);
            fetchCards(userEmail);
        }
    }, [userEmail]);

    const fetchCards = async (email) => {
        try {
            const response = await axios.post("http://localhost:8081/user-cards", { email });
            setCards(Array.isArray(response.data) ? response.data : []);
        } catch (error) {
            console.error('Error fetching cards:', error);
            setCards([]);
        }
    };

    const addCard = async (cardDetails) => {
        try {
            await axios.post('http://localhost:8081/cards', { ...cardDetails, email: userEmail });
            fetchCards(userEmail);
        } catch (error) {
            console.error('Error adding card:', error);
        }
    };

    const updateCard = async (cardId, cardDetails) => {
        try {
            await axios.put(`http://localhost:8081/edit-card/${cardId}`, cardDetails);
            fetchCards(userEmail);
        } catch (error) {
            console.error('Error updating card:', error);
        }
    };

    const deleteCard = async (cardId) => {
        try {
            await axios.delete(`http://localhost:8081/delete-card/${cardId}`);
            fetchCards(userEmail);
            setDeleteMessage(t('card_deleted_successfully')); // Set success message
            setTimeout(() => setDeleteMessage(''), 3000); // Clear message after 3 seconds
        } catch (error) {
            console.error('Error deleting card:', error);
            setDeleteMessage(t('error_deleting_card')); // Set error message
            setTimeout(() => setDeleteMessage(''), 3000); // Clear message after 3 seconds
        }
    };

    const fetchUserProfile = async (email) => {
        try {
            const response = await axios.get(`http://localhost:8081/user-profile/${email}`);
            setUserProfile(response.data);
        } catch (error) {
            console.error('Error fetching user profile:', error);
        }
    };

    const updateUserProfile = async (userData) => {
        try {
            await axios.put(`http://localhost:8081/update-profile/${userEmail}`, userData);
            fetchUserProfile(userEmail);
        } catch (error) {
            console.error('Error updating profile:', error);
        }
    };

    const deleteUserAccount = async () => {
        try {
            await axios.delete(`http://localhost:8081/delete-profile/${userEmail}`);
            localStorage.removeItem('email');
            window.location.href = '/login'; // Redirect to login page
        } catch (error) {
            console.error('Error deleting account:', error);
        }
    };

    const openModal = (ref) => {
        switch (ref.toLowerCase()) {
            case 'profile':
                setIsEditProfileModalOpen(true);
                break;
            case 'card':
                setIsEditCardModalOpen(true);
                break;
            case 'delete':
                setIsDeleteAccountModalOpen(true);
                break;
            case 'add-card':
                setIsAddCardModalOpen(true);
                break;
            default:
                break;
        }
    };

    const closeModal = (ref) => {
        switch (ref.toLowerCase()) {
            case 'profile':
                setIsEditProfileModalOpen(false);
                break;
            case 'card':
                setIsEditCardModalOpen(false);
                break;
            case 'delete':
                setIsDeleteAccountModalOpen(false);
                break;
            case 'add-card':
                setIsAddCardModalOpen(false);
                break;
            default:
                break;
        }
    };

    const saveChanges = (e, ref) => {
        e.preventDefault();
        if (ref === 'profile') {
            const updatedProfile = {
                username: e.target.elements.username.value,
                phoneNumber: e.target.elements.phoneNumber.value,
                address: e.target.elements.address.value,
                password: e.target.elements.password.value,
            };
            updateUserProfile(updatedProfile);
        } else if (ref === 'delete') {
            deleteUserAccount();
        }
        closeModal(ref);
    };

    const handleDeleteCard = (cardId) => {
        deleteCard(cardId); // Directly call deleteCard without confirmation
    };

    return (
        <>
            <Header />
            <div className="profile-container">
                <div className="profile-form">
                    <div className="profile-label">
                        <div>{t('profile')}</div>
                    </div>

                    <form>
                        <div className="input-div">
                            <label>{t('username')}</label>
                            <input type="text" value={userProfile.Name || ''} readOnly />
                        </div>

                        <div className='input-div'>
                            <label>{t('email')}</label>
                            <input type="email" value={userProfile.Email || ''} readOnly />
                        </div>

                        <div className="input-div">
                            <label>{t('mobile_number')}:</label>
                            <input type="phone" value={userProfile.Phone || ''} readOnly />
                        </div>

                        <div className="input-div">
                            <label>{t('address')}</label>
                            <input type="text" value={userProfile.Address || ''} readOnly />
                        </div>

                        <div className="input-div">
                            <label>{t('password')}</label>
                            <div className="password-input-container">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    value={userProfile.Password || ''}
                                    readOnly
                                />
                                <button
                                    type="button"
                                    className="toggle-password-btn"
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    <FontAwesomeIcon icon={showPassword ? faEyeSlash : faEye} />
                                </button>
                            </div>
                        </div>
                    </form>

                    <div className="profile-btns">
                        <button className='button edit-btn' onClick={() => openModal('profile')}>{t('edit_btn')}</button>
                        <button className='button delete-btn' onClick={() => openModal('delete')}>{t('delete_btn')}</button>
                    </div>
                </div>

                <div className="profile-payment-cards">
                    <div className="your-cards">
                        <div className='cards-label'>
                            <div className='your-cards-lable'>{t('payment')}</div>
                            <button className='none-border-btn' onClick={() => openModal('add-card')}>{t('add_new_card')}</button>
                        </div>

                        {/* Inline message for delete card */}
                        {deleteMessage && (
                            <div className="delete-message">
                                {deleteMessage}
                            </div>
                        )}

                        <div className='cards-container-1'>
                            {cards.map((card) => (
                                <div className='card-container' key={card.id}>
                                    <div className='card'>
                                        <form onSubmit={(e) => e.preventDefault()}>
                                            <div className="your-card-section-one">
                                                <div className="card-icon-bank-name">
                                                    <div className="card-icon"><FontAwesomeIcon icon={faCreditCard} /></div>
                                                    <div className="bank-name">{card.name_on_card}</div>
                                                </div>
                                            </div>

                                            <div className="your-card-section-two">
                                                <div className="last-number">**** {card.card_number.slice(-4)}</div>
                                            </div>

                                            <div className="your-card-section-three">
                                                <button className="none-border-btn edit-card-btn" onClick={() => {
                                                    setSelectedCardId(card.id);
                                                    setSelectedCard(card);
                                                    openModal('card');
                                                }}>{t('edit_btn')}</button>
                                                <button className="none-border-btn delete-card-btn" onClick={() => handleDeleteCard(card.id)}>{t('delete_btn')}</button>
                                            </div>
                                        </form>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Modals */}
            {isEditProfileModalOpen && (
                <div className="modal-overlay">
                    <div className="modal">
                        <form onSubmit={(e) => saveChanges(e, 'profile')}>
                            <h3>{t('edit_profile')}</h3>
                            <div className="input-div">
                                <label>{t('username')}</label>
                                <input type="text" name="username" defaultValue={userProfile.Name} />
                            </div>
                            <div className="input-div">
                                <label>{t('email')}</label>
                                <input type="email" name="email" defaultValue={userProfile.Email} readOnly />
                            </div>
                            <div className="input-div">
                                <label>{t('mobile_number')}:</label>
                                <input type="tel" name="phoneNumber" defaultValue={userProfile.Phone} />
                            </div>
                            <div className="input-div">
                                <label>{t('address')}</label>
                                <input type="text" name="address" defaultValue={userProfile.Address} />
                            </div>
                            <div className="input-div">
                                <label>{t('password')}</label>
                                <input type="password" name="password" defaultValue={userProfile.Password} />
                            </div>
                            <div className="modal-buttons">
                                <button type="submit" className="button save-btn">{t('save_btn')}</button>
                                <button type="button" className="button cancel-btn" onClick={() => closeModal('profile')}>{t('cancel_btn')}</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {isEditCardModalOpen && (
                <div className="modal-overlay">
                    <div className="modal">
                        <form onSubmit={(e) => {
                            e.preventDefault();
                            const cardDetails = {
                                card_number: e.target.elements.cardNumber.value,
                                expire_date: e.target.elements.expireDate.value,
                                cvv: e.target.elements.cvv.value,
                                name_on_card: e.target.elements.nameOnCard.value,
                            };
                            updateCard(selectedCardId, cardDetails);
                            closeModal('card');
                        }}>
                            <h3>{t('edit_card_details')}</h3>
                            <div className="input-div">
                                <label>{t('card_number')}</label>
                                <input type="text" name="cardNumber" defaultValue={selectedCard?.card_number} required />
                            </div>
                            <div className="input-div">
                                <label>{t('expire_date')}</label>
                                <input type="month" name="expireDate" defaultValue={selectedCard?.expire_date} required />
                            </div>
                            <div className="input-div">
                                <label>{t('cvv')}</label>
                                <input type="text" name="cvv" defaultValue={selectedCard?.cvv} required />
                            </div>
                            <div className="input-div">
                                <label>{t('name_on_card')}</label>
                                <input type="text" name="nameOnCard" defaultValue={selectedCard?.name_on_card} required />
                            </div>
                            <div className="modal-buttons">
                                <button type="submit" className="button save-btn">{t('save_btn')}</button>
                                <button type="button" className="button cancel-btn" onClick={() => closeModal('card')}>{t('cancel_btn')}</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {isAddCardModalOpen && (
                <div className="modal-overlay">
                    <div className="modal">
                        <form onSubmit={(e) => {
                            e.preventDefault();
                            const cardDetails = {
                                card_number: e.target.elements.cardNumber.value,
                                expire_date: e.target.elements.expireDate.value,
                                cvv: e.target.elements.cvv.value,
                                name_on_card: e.target.elements.nameOnCard.value,
                            };
                            addCard(cardDetails);
                            closeModal('add-card');
                        }}>
                            <h3>{t('add_new_card_label')}</h3>
                            <div className="input-div">
                                <label>{t('card_number')}:</label>
                                <input type="text" name="cardNumber" required />
                            </div>
                            <div className="input-div">
                                <label>{t('expire_date')}</label>
                                <input type="month" name="expireDate" placeholder="MM/YY" required />
                            </div>
                            <div className="input-div">
                                <label>{t('cvv')}</label>
                                <input type="text" name="cvv" required />
                            </div>
                            <div className="input-div">
                                <label>{t('name_on_card')}</label>
                                <input type="text" name="nameOnCard" required />
                            </div>
                            <div className="modal-buttons">
                                <button type="submit" className="button save-btn">{t('save_btn')}</button>
                                <button type="button" className="button cancel-btn" onClick={() => closeModal('add-card')}>{t('cancel_btn')}</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {isDeleteAccountModalOpen && (
                <div className="modal-overlay">
                    <div className="modal delete-modal">
                        <form onSubmit={(e) => saveChanges(e, 'delete')} className='delete-form'>
                            <div className="delete-lable">{t('delete_lable')}</div>
                            <div className='delete-text'>{t('delete_text')}</div>
                            <div className="modal-buttons">
                                <button type="button" className="button save-btn delete-buttons" onClick={() => closeModal('delete')}>{t('cancel_btn')}</button>
                                <button type="submit" className="button cancel-btn delete-buttons">{t('delete_btn')}</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
            <Footer />
        </>
    );
}

export default Profile;