import './css/admin-dashboard.scss';
import AdminHeader from './adminHeader.jsx';
import AdminDashboardHeader from './admin-dashboard-header.jsx';
import Footer from './footer';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGauge, faPlus, faImage, faBoxArchive, faList, faUser } from "@fortawesome/free-solid-svg-icons";
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Dashboard from './dashboard.jsx';
import OrderList from './order-list.jsx';
import AllUsers from './all-users.jsx';
import AllProducts from './all-products.jsx';
import { useTranslation } from 'react-i18next';
import './i18n.jsx';

function AdminDashboard() {
    const { t, i18n } = useTranslation();
    const switchLanguage = (lang) => {
        i18n.changeLanguage(lang);
    };

    const [Content, setContent] = useState('dashboard');
    const [isEditBrandModalOpen, setIsEditBrandModalOpen] = useState(false);
    const [brands, setBrands] = useState([]);
    const [products, setProducts] = useState([]); // Store all products
    const [newBrandName, setNewBrandName] = useState('');
    const [newBrandNameArabic, setNewBrandNameArabic] = useState('');
    const [newBrandLogo, setNewBrandLogo] = useState(null);
    const [brandLogoPreview, setBrandLogoPreview] = useState(null);
    const [screenWidth, setScreenWidth] = useState(window.innerWidth); // Track screen width

    const navigate = useNavigate();

    // Update screen width on resize
    useEffect(() => {
        const handleResize = () => setScreenWidth(window.innerWidth);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    // Fetch brands from the backend API
    const fetchBrands = async () => {
        try {
            const response = await fetch('http://localhost:8081/brands');
            const data = await response.json();
            if (response.ok) {
                setBrands(data);
            } else {
                console.error('Error fetching brands:', data.message);
            }
        } catch (error) {
            console.error('Error fetching brands:', error);
        }
    };

    // Fetch all products from the backend API
    const fetchProducts = async () => {
        try {
            const response = await fetch('http://localhost:8081/products-en');
            const data = await response.json();
            if (response.ok) {
                setProducts(data);
            } else {
                console.error('Error fetching products:', data.message);
            }
        } catch (error) {
            console.error('Error fetching products:', error);
        }
    };

    // Calculate product counts for each brand
    const calculateBrandProductCounts = () => {
        const counts = {};
        products.forEach(product => {
            if (product.Brand) {
                counts[product.Brand] = (counts[product.Brand] || 0) + 1;
            }
        });
        return counts;
    };

    // Add a new brand
    const addBrand = async () => {
        if (!newBrandName || !newBrandNameArabic || !newBrandLogo) {
            alert('Please fill all fields and upload a logo.');
            return;
        }

        const formData = new FormData();
        formData.append('brandName', newBrandName);
        formData.append('brandNameArabic', newBrandNameArabic);
        formData.append('brandLogo', newBrandLogo);

        try {
            const response = await fetch('http://localhost:8081/add-brand', {
                method: 'POST',
                body: formData,
            });

            const data = await response.json();

            if (response.ok) {
                alert(data.message);
                setNewBrandName('');
                setNewBrandNameArabic('');
                setNewBrandLogo(null);
                setBrandLogoPreview(null);
                fetchBrands(); // Fetch updated brand list after adding a new one
                closeModal();
            } else {
                alert('Error adding brand: ' + data.message);
            }
        } catch (error) {
            alert('Error adding brand: ' + error.message);
        }
    };

    // Handle image upload and preview
    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            // Validate file type and size
            if (!file.type.match(/image\/(jpeg|jpg|png)/)) {
                alert('Only JPEG, JPG, and PNG files are allowed.');
                return;
            }
            if (file.size > 2 * 1024 * 1024) { // 2MB limit
                alert('File size must be less than 2MB.');
                return;
            }

            const reader = new FileReader();
            reader.onloadend = () => {
                setBrandLogoPreview(reader.result);
            };
            reader.readAsDataURL(file);
            setNewBrandLogo(file);
        }
    };

    // Open/Close Modal
    const openModal = () => setIsEditBrandModalOpen(true);
    const closeModal = () => {
        setIsEditBrandModalOpen(false);
        setBrandLogoPreview(null);
    };

    // Fetch brands and products on component mount
    useEffect(() => {
        fetchBrands();
        fetchProducts();
    }, []);

    // Calculate product counts for each brand
    const brandProductCounts = calculateBrandProductCounts();

    return (
        <>
            {screenWidth <= 768 ? <AdminDashboardHeader setContent={setContent} /> : <AdminHeader />}

            <div className="admin-dashboard-main-container">
                <div className="sidebar-container">
                    <div className="options-container">
                        <div className="option" onClick={() => setContent('dashboard')}>
                            <FontAwesomeIcon icon={faGauge} className='option-icon' /> {t('DASHBOARD')}
                        </div>
                        <div className="option" onClick={() => setContent('allProducts')}>
                            <FontAwesomeIcon icon={faBoxArchive} className='option-icon' /> {t('ALLPRODUCTS')}
                        </div>
                        <div className="option" onClick={() => setContent('orderList')}>
                            <FontAwesomeIcon icon={faList} className='option-icon' /> {t('ORDERLIST')}
                        </div>
                        <div className="option" onClick={() => setContent('allUsers')}>
                            <FontAwesomeIcon icon={faUser} className='option-icon' /> {t('ALLUSERS')}
                        </div>
                    </div>

                    {/* Brands Sidebar */}
                    <div className="brands-container">
                        {Content === 'allProducts' && (
                            <div className="brands-side-bar">
                                <div className="brands-side-bar-label-container">
                                    <div className="brand-side-bar-label">Brands</div>
                                </div>

                                <div className="brands-side-bar-container">
                                    {brands.map((brand) => (
                                        <div key={brand.id} className="side-bar-brand">
                                            <div className="side-bar-brand-name">{brand.brandName}</div>
                                            <div className="side-bar-brand-total-products">
                                                {brandProductCounts[brand.brandName] || 0}
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <button className="create-new-brand" onClick={openModal}>
                                    <FontAwesomeIcon className='plus-icon' icon={faPlus} /> Add New Brand
                                </button>

                                {isEditBrandModalOpen && (
                                    <div className="modal-overlay">
                                        <div className="modal">
                                            <h2>Brand Name</h2>
                                            <div className="input-group">
                                                <div className="brand-inputs">
                                                    <input
                                                        type="text"
                                                        placeholder="Enter brand name"
                                                        value={newBrandName}
                                                        onChange={(e) => setNewBrandName(e.target.value)}
                                                    />
                                                    <input
                                                        type="text"
                                                        placeholder="أدخل إسم العلامة التجارية"
                                                        value={newBrandNameArabic}
                                                        onChange={(e) => setNewBrandNameArabic(e.target.value)}
                                                    />
                                                </div>
                                            </div>

                                            <div className="preview-box">
                                                {brandLogoPreview ? (
                                                    <img src={brandLogoPreview} alt="Brand Preview" className="brand-preview-image" style={{ height: '100px', width: '150px' }} />
                                                ) : (
                                                    "Image preview will appear here"
                                                )}
                                            </div>

                                            <h2>Brand LOGO</h2>
                                            <div className="upload-box">
                                                <input
                                                    type="file"
                                                    accept=".jpeg, .jpg, .png"
                                                    onChange={handleImageUpload}
                                                />
                                                <div className="icon"><FontAwesomeIcon icon={faImage} /></div>
                                                <p>Drop your image here, or browse</p>
                                                <p className="allowed">(jpeg, png are allowed)</p>
                                            </div>

                                            <div className="button-group">
                                                <button className="cancel-btn" onClick={closeModal}>CANCEL</button>
                                                <button className="save-btn" onClick={addBrand}>SAVE</button>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </div>

                <div className="content-contatiner">
                    {Content === 'dashboard' && <Dashboard />}
                    {Content === 'allProducts' && <AllProducts />}
                    {Content === 'orderList' && <OrderList />}
                    {Content === 'allUsers' && <AllUsers />}
                </div>
            </div>
        </>
    );
}

export default AdminDashboard;