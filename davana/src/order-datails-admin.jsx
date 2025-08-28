import './css/_order-datails-admin.scss'; // Use the admin-specific styles
import AdminHeader from './adminHeader.jsx'; // Use the admin header
import Footer from './footer.jsx';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCalendar, faCreditCard } from "@fortawesome/free-solid-svg-icons";
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import i18n from 'i18next';
import { useParams } from 'react-router-dom';

function AdminOrderDetails() {
    const { t } = useTranslation();
    const { orderId } = useParams(); // Get orderId from URL
    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        document.body.dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
        fetchOrderDetails();
    }, [orderId]);

    const fetchOrderDetails = async () => {
        try {
            const response = await fetch(`http://localhost:8081/api/orders/${orderId}`);
            if (!response.ok) throw new Error('Failed to fetch order details');
            const data = await response.json();
            setOrder(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleUpdateStatus = async () => {
        try {
            const newStatus = order.order.status === 'pending' ? 'completed' : 'pending';
    
            const response = await fetch(`http://localhost:8081/api/orders/${orderId}/update-status`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ status: newStatus }),
            });
    
            if (!response.ok) throw new Error('Failed to update order status');
    
            // Refresh order data after update
            const updatedResponse = await fetch(`http://localhost:8081/api/orders/${orderId}`);
            const updatedData = await updatedResponse.json();
            setOrder(updatedData);
    
        } catch (err) {
            setError(err.message);
        }
    };

    if (loading) return <div className="loading">{t('loading')}...</div>;
    if (error) return <div className="error">{error}</div>;
    if (!order) return <div className="error">{t('order_not_found')}</div>;

    // Calculate totals
    const deliveryFee = 2.0; // Example delivery fee
    const totalAmount = parseFloat(order.order.total_amount) + deliveryFee;

    // Mask card number for display
    const maskCardNumber = (cardNumber) => {
        if (!cardNumber) return '**** **** **** ****';
        const lastFourDigits = cardNumber.slice(-4);
        return `**** **** **** ${lastFourDigits}`;
    };

    return (
        <>
            <AdminHeader />
            <div className="main-order-details-container">
                <div className="order-details-container">
                    <div className="section-one-history">
                        <div className="order-id-and-date-countainer">
                            <div className="id-container">
                                <div className="order-id">
                                    <div className="id">{t('order_id')}: #{order.order.order_id}</div>
                                    {/* Add button to update status */}
                                    <button 
    className={`stats-btn ${order.order.status.toLowerCase().replace(' ', '-')}`}
    onClick={handleUpdateStatus}
    style={{
        backgroundColor: order.order.status === 'completed' ? 'green' : 'blue',
        color: 'white',
        cursor: order.order.status === 'completed' ? 'not-allowed' : 'pointer',
        opacity: order.order.status === 'completed' ? 0.7 : 1,
        position: 'absolute',
        right: '100px', // Adjust the distance from the right
        padding: '10px 15px',
        border: 'none',
        borderRadius: '5px',
    }}
    disabled={order.order.status === 'completed'}
>
    {t(order.order.status)}
</button>

                                                            </div>
                            </div>
                            <div className="date-container">
                                <FontAwesomeIcon icon={faCalendar} className='Calendar-icon' />
                                {new Date(order.order.created_at).toLocaleDateString()}
                            </div>
                        </div>

                        <div className="order-info-container">
                            {/* Payment Info Card */}
                            <div className="order-info-card">
                                <div className="info-card-label">{t('payment_details')}</div>
                                <div className="info-card-used-card">
                                    <div className="card-icon">
                                        <FontAwesomeIcon icon={faCreditCard} />
                                    </div>
                                    <div className="bank-name">  {order.order.card?.name_on_card || 'N/A'}</div>
                                    <div className="last-number">
                                        {maskCardNumber(order.order.card?.card_number)}
                                    </div>
                                </div>
                            </div>

                            {/* Order Info Card */}
                            <div className="order-info-card">
                                <div className="keep-card-shape">
                                    <div className="info-card-label">{t('order_info')}</div>
                                    <div className="info-card-payment-method">
                                        {t('payment_method')}: {order.order.card?.name_on_card || 'N/A'}
                                    </div>
                                </div>
                            </div>

                            {/* Delivery Address Card */}
                            <div className="order-info-card">
                                <div className="keep-card-shape">
                                    <div className="info-card-label">{t('deliver_to')}</div>
                                    <div className="info-card-address">
                                        {t('address')}: {order.order.address}, {order.order.city}, {order.order.country}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="section-two-history">
                        <div className="order-products-container-popup">
                            <div className="order-history-container-popup">
                                <div className="order-history-label-popup">{t('products')}</div>
                                <div className="order-history-table-popup">
                                    <table className='history-table-popup'>
                                        <thead className='history-thead'>
                                            <tr className="history-header-row">
                                                <th>{t('product_name')}</th>
                                                <th>{t('quantity')}</th>
                                                <th>{t('price')}</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {order.items.map((item, index) => (
                                                <tr key={index} className="body-row-popup">
                                                    <td>{item.product_name}</td>  {/* Display product name */}
                                                    <td>{item.quantity}</td>
                                                    <td>{item.price} {t('OMR')}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>

                        <div className="total-container">
                            <div className="total-info">
                                <div className="subtotal">
                                    <span>{t('subtotal_label')}:</span>
                                    <span>{order.order.total_amount} {t('OMR')}</span>
                                </div>
                                <div className="delivery-fee">
                                    <span>{t('delivery_fee_label')}:</span>
                                    <span>{deliveryFee.toFixed(3)} {t('OMR')}</span>
                                </div>
                                <div className="total">
                                    <span>{t('total_amount_label')}:</span>
                                    <span>{totalAmount.toFixed(3)} {t('OMR')}</span>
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

export default AdminOrderDetails;