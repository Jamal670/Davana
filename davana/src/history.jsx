import './css/history.scss';
import Header from './header.jsx';
import Footer from './footer.jsx';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleLeft, faAngleRight } from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from 'react-router-dom';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import i18n from 'i18next';

function History() {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        document.body.dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            // Get email from localStorage (assuming you store it after login)
            const email = localStorage.getItem('email');
            if (!email) throw new Error('User not authenticated');

            // Fetch orders from the backend API
            const response = await fetch(`http://localhost:8081/api/orders/user/${email}`);
            if (!response.ok) throw new Error('Failed to fetch orders');
            const data = await response.json();

            // Transform the data to match the expected format
            const transformedOrders = data.map(order => ({
                order_id: order.id,
                date: order.created_at,
                status: order.status,
                amount: order.total_amount,
                address: `${order.address_name}, ${order.city}, ${order.country}`,
                items: order.items.map(item => ({
                    product_id: item.product_id,
                    quantity: item.quantity,
                    price: item.price
                }))
            }));

            setOrders(transformedOrders);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleOrderClick = (orderId) => {
        navigate(`/order-details/${orderId}`);
    };

    if (loading) return <div className="loading">{t('loading')}...</div>;
    if (error) return <div className="error">{error}</div>;

    return (
        <>
            <Header />
            <div className="order-history-general-container">
                <div className="order-history-container">
                    <div className="order-history-label">{t('order_history_label')}</div>
                    <div className="order-history-table">
                        <table className='history-table'>
                            <thead>
                                <tr className="header-row">
                                    <th>{t('order_id')}</th>
                                    <th>{t('date')}</th>
                                    <th>{t('status')}</th>
                                    <th>{t('amount')}</th>
                                    <th>{t('address')}</th>
                                </tr>
                            </thead>
                            <tbody>
                                {orders.map(order => (
                                    <tr 
                                        key={order.order_id} 
                                        className="body-row" 
                                        onClick={() => handleOrderClick(order.order_id)}
                                    >
                                        <td>{order.order_id}</td>
                                        <td>{new Date(order.date).toLocaleDateString()}</td>
                                        <td>{t(order.status)}</td>
                                        <td>{order.amount} OMR</td>
                                        <td>{order.address}</td>
                                       
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <div className="order-history-nav">
                        <div className="nav-btns">
                            <button className='nav-btn'>
                                <FontAwesomeIcon icon={i18n.language === 'ar' ? faAngleRight : faAngleLeft} />
                            </button>
                            {/* Pagination buttons */}
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </>
    );
}

export default History;