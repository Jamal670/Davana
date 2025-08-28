import './css/order-list.scss';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircle, faAngleLeft, faAngleRight, faMagnifyingGlass, faCreditCard } from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from 'react-router-dom';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import i18n from 'i18next';

function OrderList() {
    const navigate = useNavigate();
    const { t } = useTranslation();
    const isArabic = i18n.language === 'ar';
    const [orders, setOrders] = useState([]);
    const [filter, setFilter] = useState('All'); // 'All' or 'Today'
    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1); // Track current page
    const [itemsPerPage] = useState(4); // Number of items per page

    useEffect(() => {
        document.body.dir = isArabic ? 'rtl' : 'ltr';
        fetchOrders();
    }, [isArabic]);

    const fetchOrders = async () => {
        try {
            const response = await fetch('http://localhost:8081/api/orders');
            if (!response.ok) throw new Error('Failed to fetch orders');
            const data = await response.json();
            setOrders(data); // Update state with orders including customer_name
        } catch (error) {
            console.error('Error fetching orders:', error);
        }
    };

    const handleOrderClick = (orderId) => {
        navigate(`/order-details-admin/${orderId}`);
    };

    const handleFilterChange = (newFilter) => {
        setFilter(newFilter);
        setCurrentPage(1); // Reset to the first page when filter changes
    };

    const handleSearchChange = (event) => {
        setSearchTerm(event.target.value);
        setCurrentPage(1); // Reset to the first page when search term changes
    };

    const handlePageChange = (newPage) => {
        setCurrentPage(newPage);
    };

    const filteredOrders = orders.filter(order => {
        const matchesFilter = filter === 'All' || new Date(order.created_at).toDateString() === new Date().toDateString();
        const matchesSearch = order.customer_name && order.customer_name.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesFilter && matchesSearch;
    });

    // Pagination logic
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentOrders = filteredOrders.slice(indexOfFirstItem, indexOfLastItem);

    const totalPages = Math.ceil(filteredOrders.length / itemsPerPage);

    return (
        <div className="order-list-container">
            <div className="order-list-label">{t('ORDERLIST')}</div>
            <div className="order-list-path">{t('home')} &gt; {t('ORDERLIST')}</div>

            <div className="btns-container">
                <div className="order-type">
                    <button className={`order-type-btn ${filter === 'All' ? 'active' : ''}`} onClick={() => handleFilterChange('All')}>{t('All')}</button>
                    <button className={`order-type-btn ${filter === 'Today' ? 'active' : ''}`} onClick={() => handleFilterChange('Today')}>{t('Today')}</button>
                </div>

                <div className="search-bar-container">
                    <button className="icon"><FontAwesomeIcon icon={faMagnifyingGlass} /></button>
                    <input 
                        type="search" 
                        className='search-bar' 
                        placeholder={t('SearchByCustomerName')} 
                        value={searchTerm} 
                        onChange={handleSearchChange} 
                    />
                </div>
            </div>

            <div className="order-list-table-container">
                <table className='order-list-table'>
                    <thead>
                        <tr className="header-row">
                            <th className="header-item">{t('order_id')}</th>
                            <th className="header-item">{t('CustomerName')}</th>
                            <th className="header-item">{t('date')}</th>
                            <th className="header-item">{t('amount')}</th>
                        </tr>
                    </thead>
                    <tbody>
                        {currentOrders.map(order => (
                            <tr key={order.id} className="body-row" onClick={() => handleOrderClick(order.id)}>
                                <td className='table-values-item'>#{order.id}</td>
                                <td className='table-values-item'>{order.customer_name || 'N/A'}</td>
                                <td className='table-values-item'>{new Date(order.created_at).toLocaleDateString()}</td>
                                <td className='table-values-item'>{order.total_amount} OMR</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="order-list-nav">
                <div className="nav-btns">
                    <button 
                        className='nav-btn' 
                        onClick={() => handlePageChange(currentPage - 1)} 
                        disabled={currentPage === 1}
                    >
                        <FontAwesomeIcon icon={isArabic ? faAngleRight : faAngleLeft} className='nav-arrow-icon' />
                    </button>
                    {Array.from({ length: totalPages }, (_, index) => (
                        <button
                            key={index + 1}
                            className={`nav-btn ${currentPage === index + 1 ? 'active' : ''}`}
                            onClick={() => handlePageChange(index + 1)}
                        >
                            {index + 1}
                        </button>
                    ))}
                    <button 
                        className='nav-btn' 
                        onClick={() => handlePageChange(currentPage + 1)} 
                        disabled={currentPage === totalPages}
                    >
                        <FontAwesomeIcon icon={isArabic ? faAngleLeft : faAngleRight} className='nav-arrow-icon' />
                    </button>
                </div>
            </div>
        </div>
    );
}

export default OrderList;