import React, { useState, useEffect } from 'react';
import './css/payment.scss';
import Header from './header.jsx';
import Footer from './footer.jsx';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCreditCard, faX } from "@fortawesome/free-solid-svg-icons";
import { useTranslation } from 'react-i18next';
import i18n from 'i18next';
import axios from 'axios';

function Payment() {
    const { t } = useTranslation();
    const [cartItems, setCartItems] = useState([]);
    const [products, setProducts] = useState([]);
    const [cards, setCards] = useState([]);
    const [selectedCard, setSelectedCard] = useState(null);
    const [message, setMessage] = useState({ text: '', type: '' });
    const [address, setAddress] = useState({
        name: '',
        city: '',
        country: '',
        phone_number: '',
        notes: ''
    });
    const [newCard, setNewCard] = useState({
        card_number: '',
        expire_date: '',
        cvv: '',
        name_on_card: '' // Updated field name
    });
    const email = localStorage.getItem('email');

    // Fetch cart items
    useEffect(() => {
        if (email) {
            axios.get(`http://localhost:8081/cart2?email=${email}`)
                .then(response => setCartItems(response.data))
                .catch(error => console.error("Error fetching cart items:", error));
        }
    }, [email]);

    // Fetch products
    useEffect(() => {
        const apiEndpoint = i18n.language === 'ar' ? 'products-ar' : 'products-en';
        axios.get(`http://localhost:8081/${apiEndpoint}`)
            .then(response => setProducts(response.data))
            .catch(error => console.error("Error fetching products:", error));
    }, [i18n.language]);

    // Fetch saved cards
    useEffect(() => {
        if (email) {
            axios.post('http://localhost:8081/user-cards', { email })
                .then(response => setCards(response.data))
                .catch(error => console.error("Error fetching cards:", error));
        }
    }, [email]);

    // Handle address change
    const handleAddressChange = (e) => {
        const { name, value } = e.target;
        setAddress(prev => ({ ...prev, [name]: value }));
    };

    // Handle new card input change
    const handleNewCardChange = (e) => {
        const { name, value } = e.target;
        setNewCard(prev => ({ ...prev, [name]: value }));
    };

    // Handle pay button click
    const handlePayClick = async () => {
        // Validate address fields
        if (!address.name || !address.city || !address.country || !address.phone_number) {
            setMessage({ text: t('fill_all_fields'), type: 'error' });
            return;
        }

        let cardId = selectedCard ? selectedCard.id : null;

        // If no card is selected, check if new card details are provided
        if (!cardId) {
            if (!newCard.card_number || !newCard.expire_date || !newCard.cvv || !newCard.name_on_card) {
                setMessage({ text: t('select_card_or_add_new'), type: 'error' });
                return;
            }

            // Add new card
            try {
                const addCardResponse = await axios.post('http://localhost:8081/cards', {
                    email,
                    card_number: newCard.card_number,
                    expire_date: newCard.expire_date,
                    cvv: newCard.cvv,
                    name_on_card: newCard.name_on_card
                });
                cardId = addCardResponse.data.cardId;
            } catch (error) {
                console.error("Error adding card:", error);
                setMessage({ text: t('card_add_failed'), type: 'error' });
                return;
            }
        }

        try {
            // Save address
            await axios.post('http://localhost:8081/addresses2', {
                email,
                ...address
            });

            // Prepare order data
            const orderData = {
                email,
                cardId,
                items: cartItems.map(item => ({
                    productId: item.ProductID,
                    quantity: item.Quantity,
                    price: products.find(p => p.ID === item.ProductID)?.Price || 0
                }))
            };
            console.log('sucess')
            // Save order
            await axios.post('http://localhost:8081/orders2', orderData);
            setMessage({ text: t('order_success'), type: 'success' });
            setCartItems([]); // Clear cart
        } catch (error) {
            console.error("Error saving order:", error);
            setMessage({ text: t('order_failed'), type: 'error' });
        }
    };

    // Remove item from cart
    const handleRemoveCartItem = (productId) => {
        axios.delete(`http://localhost:8081/remove-from-cart?email=${email}&productId=${productId}`)
            .then(() => setCartItems(cartItems.filter(item => item.ProductID !== productId)))
            .catch(error => console.error("Error removing cart item:", error));
    };

    // Update quantity
    const handleQuantityChange = (productId, newQuantity) => {
        const product = products.find(p => p.ID === productId);
        if (newQuantity < 1 || newQuantity > product.Stock) {
            setMessage({ text: t('quantity_exceeds_stock'), type: 'error' });
            return;
        }
        axios.put(`http://localhost:8081/update-cart`, { email, productId, quantity: newQuantity })
            .then(() => {
                const updatedCart = cartItems.map(item =>
                    item.ProductID === productId ? { ...item, Quantity: newQuantity } : item
                );
                setCartItems(updatedCart);
            })
            .catch(error => console.error("Error updating quantity:", error));
    };

    // Calculate total
    const calculateTotal = () => {
        return cartItems.reduce((total, item) => {
            const product = products.find(p => p.ID === item.ProductID);
            return product ? total + (product.Price * item.Quantity) : total;
        }, 0);
    };

    // Set language direction
    useEffect(() => {
        document.body.dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
    }, [i18n.language]);

    return (
        <>
            <Header />
            <div className="payment-container">
                <div className="section payment-section-one">
                    <div className="client-info">
                        <label className='address-label'>{t('addressPayment')}</label>
                        <form>
                            <div className='inputs-flex'>
                                <div>
                                    <input type="text" name="name" placeholder={t('YourName')} value={address.name} onChange={handleAddressChange} required />
                                    <input type="text" name="city" placeholder={t('City')} value={address.city} onChange={handleAddressChange} required />
                                    <input type="email" name="email" placeholder={t('Email')} value={email} readOnly required />
                                </div>
                                <div>
                                    <input type="text" name="country" placeholder={t('Country')} value={address.country} onChange={handleAddressChange} required />
                                    <p className='country-text'>{t('countryText')}</p>
                                    <input type="tel" name="phone_number" placeholder={t('PhoneNumber')} value={address.phone_number} onChange={handleAddressChange} required />
                                </div>
                            </div>
                            <textarea name="notes" className='textarea' placeholder={t('Note')} value={address.notes} onChange={handleAddressChange}></textarea>
                        </form>
                    </div>

                    <div className="payment-form">
                        <div className="form">
                            <label className='address-label'>{t('payment')}</label>
                            <form>
                                <input
                                    type="text"
                                    name="card_number"
                                    placeholder={t('card_number')}
                                    value={newCard.card_number}
                                    onChange={handleNewCardChange}
                                    required
                                />
                                <input
                                    type="text"
                                    name="name_on_card"
                                    placeholder={t('name_on_card')}
                                    value={newCard.name_on_card}
                                    onChange={handleNewCardChange}
                                    required
                                />
                                <div className='div-gap'>
                                    <input
                                        type="month"
                                        name="expire_date"
                                        placeholder={t('expire_date')}
                                        value={newCard.expire_date}
                                        onChange={handleNewCardChange}
                                        required
                                    />
                                    <input
                                        type="text"
                                        name="cvv"
                                        placeholder={t('cvv')}
                                        value={newCard.cvv}
                                        onChange={handleNewCardChange}
                                        required
                                    />
                                </div>
                            </form>
                        </div>

                        <div className="your-cards">
                            <label className='your-cards-label'>{t('OrUseYourCard')}</label>
                            <div className='cards-container' style={{ display: 'flex', flexDirection: 'column' }}>
                                {cards.map(card => (
                                    <div key={card.id} className='card' style={{ display: 'flex', alignItems: 'center', width: '95%' }}>
                                        <input
                                            type="radio"
                                            name="selected-card"
                                            checked={selectedCard?.id === card.id}
                                            onChange={() => setSelectedCard(card)}
                                        />
                                        <form>
                                            <div className="your-card-section-one">
                                                <div className="card-icon-bank-name">
                                                    <FontAwesomeIcon icon={faCreditCard} />
                                                    <div className="bank-name">{card.name_on_card}</div>
                                                </div>
                                            </div>
                                            <div className="your-card-section-two">
                                                <div className="last-number">****{card.card_number.slice(-4)}</div>
                                            </div>
                                        </form>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="continue-btn">
                            <button onClick={handlePayClick}>{t('ContinuePayment')}</button>
                        </div>
                    </div>
                </div>

                {/* Order Summary */}
                <div className="order-summary-container">
                    <div className="section-two-container">
                        <div className="summary-items">
                            <div className='cart-label-container'><div>{t('YourCart')}</div></div>
                            <div className="items-container">
                                {cartItems.length > 0 ? cartItems.map(item => {
                                    const product = products.find(p => p.ID === item.ProductID);
                                    return product && (
                                        <div className="cart-item" key={product.ID}>
                                            <div className="item-img">
                                                <img src={`http://localhost:8081/images/${product.Image}`} alt={product.Name} />
                                            </div>
                                            <div className="item-details">
                                                <span id="item-name">{product.Name}</span>
                                                <span id="item-price">${product.Price.toFixed(2)}</span>
                                                <span id="item-quantity">
                                                    {t('quantity')}:
                                                    <input
                                                        type="number"
                                                        value={item.Quantity}
                                                        min="1"
                                                        max={product.Stock}
                                                        onChange={(e) => handleQuantityChange(item.ProductID, parseInt(e.target.value))}
                                                    />
                                                </span>
                                            </div>
                                            <div className="x-icon" onClick={() => handleRemoveCartItem(item.ProductID)}>
                                                <FontAwesomeIcon icon={faX} className='icon' />
                                            </div>
                                        </div>
                                    );
                                }) : <p>{t('no_cart_items')}</p>}
                            </div>
                        </div>

                        <div className="order-summary">
                            <div className="order-summary-content-container">
                                <div className="cart-label">{t('cart_label')}</div>
                                <div className="summary-sections-one">
                                    <div className="sub-containers">
                                        <div className="sub-label">{t('subtotal_label')}</div>
                                        <div>${calculateTotal().toFixed(2)}</div>
                                    </div>
                                    <div className="sub-containers">
                                        <div className="sub-label">{t('delivery_fee_label')}</div>
                                        <div>$5.00</div>
                                    </div>
                                </div>

                                <div className="summary-sections-two">
                                    <div className="sub-containers">
                                        <div className="sub-label">{t('delivery_days_label')}</div>
                                        <div>3-5 {t('days')}</div>
                                    </div>
                                    <div className="sub-containers">
                                        <div className="sub-label"><strong>{t('total_amount_label')}</strong></div>
                                        <div>${(calculateTotal() + 5.00).toFixed(2)}</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </>
    );
}

export default Payment;