import React, { useEffect, useState } from 'react';
import './css/dashboard.scss';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFlag } from "@fortawesome/free-solid-svg-icons";
import WhildColt from './assets/whild colt.jpeg';
import { useTranslation } from 'react-i18next';
import './i18n.jsx';

function Dashboard() {
    const { t } = useTranslation();
    const [metrics, setMetrics] = useState({
        userCount: 0,
        countryCount: 0,
        totalProfit: 0,
        completedOrdersCount: 0,
        topBrand: 'N/A',
        topCountries: [],
    });

    useEffect(() => {
        fetchMetrics();
    }, []);

    const fetchMetrics = async () => {
        try {
            const response = await fetch('http://localhost:8081/api/dashboard-metrics');
            if (!response.ok) throw new Error('Failed to fetch metrics');
            const data = await response.json();
            setMetrics({
                userCount: data.userCount || 0,
                countryCount: data.countryCount || 0,
                totalProfit: data.totalProfit || 0,
                completedOrdersCount: data.completedOrdersCount || 0,
                topBrand: data.topBrand || 'N/A',
                topCountries: data.topCountries || [],
            });
        } catch (error) {
            console.error('Error fetching metrics:', error);
        }
    };

    const handleDownload = async () => {
        try {
            const response = await fetch('http://localhost:8081/download-report');
            if (!response.ok) throw new Error(t('downloadError'));
            
            const contentDisposition = response.headers.get('Content-Disposition');
            let filename = 'report.pdf';
            if (contentDisposition) {
                const filenameMatch = contentDisposition.match(/filename="?(.+)"?/);
                if (filenameMatch.length > 1) filename = filenameMatch[1];
            }

            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = filename;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.error('Download error:', error);
            alert(t('downloadError'));
        }
    };

    return (
        <div className="dashboard-container">
            <div className="dashboard-label">{t('DASHBOARD')}</div>
            <div className="dashboard-path">{t('home')} &gt; {t('DASHBOARD')}</div>

            <div className="dashboard-statistics">
                <div className="statistics-cards">
                    <div className="stati-card">
                        <div className="card-label">{t('TotalProfit')}</div>
                        <div className="card-statistics-value">
                            {metrics.totalProfit.toLocaleString()} {t('OMR')}
                        </div>
                    </div>

                    <div className="stati-card">
                        <div className="card-label">{t('NumberUsers')}</div>
                        <div className="card-statistics-value">{metrics.userCount}</div>
                    </div>

                    <div className="stati-card">
                        <div className="card-label">{t('CompletedOrders')}</div>
                        <div className="card-statistics-value">{metrics.completedOrdersCount}</div>
                    </div>
                </div>

                <div className="most-countries-and-best-sellers-container">
                    <div className="most-countries-card">
                        <div className="card-label custom-card-label">{t('MostCountries')}</div>
                        <div className="card-values">
                            {metrics.topCountries.map((country, index) => (
                                <div className="value" key={index}>
                                    <div className='custom-img-and-name-contaoner'>
                                        <div className="product-img">
                                            <img src={WhildColt} alt="" className='product-img-style'/>
                                        </div>
                                        <div className="product-name">{country}</div>
                                    </div>
                                    <div className="value-content custom-value-content">
                                        <div className="total">
                                            <div className="total-value">{t('Sales')}</div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="best-sellers-card">
                        <div className="card-label custom-card-label">{t('BestSellers')}</div>
                        <div className="card-values custom-card-values">
                            <div className="value">
                                <div className="product-img">
                                    <img src={WhildColt} alt="" className='product-img-style'/>
                                </div>
                                <div className="value-content">
                                    <div className="product-name">{metrics.topBrand}</div>
                                    <div className="total">
                                        <div className="total-value">{t('TopSeller')}</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="download-card">
                <div className="card-label custom-card-label">{t('DownloadTheReport')}</div>
                <button className="download-btn" onClick={handleDownload}>
                    {t('Download')}
                </button>
            </div>
        </div>
    );
}

export default Dashboard;