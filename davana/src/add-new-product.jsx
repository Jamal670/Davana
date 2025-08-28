import './css/add-new-product.scss';
import AdminHeader from './adminHeader';
import Footer from './footer';
import { useState, useEffect } from 'react';
import axios from 'axios';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrash, faImage } from "@fortawesome/free-solid-svg-icons";
import { useTranslation } from 'react-i18next';
import './i18n.jsx';

function AddNewProduct() {
    const { t } = useTranslation();
    const [formData, setFormData] = useState({
        productNameEn: '',
        productNameAr: '',
        descriptionEn: '',
        descriptionAr: '',
        brandNameEn: '',
        brandNameAr: '',
        price: '',
        stockQuantity: '',
        noteEn: '',
        noteAr: '',
        image: null
    });
    const [brands, setBrands] = useState([]); // State to store brands
    const [message, setMessage] = useState(null);

    // Fetch brands from the backend
    useEffect(() => {
        axios.get('http://localhost:8081/brands')
            .then(response => {
                setBrands(response.data);
            })
            .catch(error => {
                console.error("Error fetching brands:", error);
            });
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleFileChange = (e) => {
        setFormData({ ...formData, image: e.target.files[0] });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const formDataToSend = new FormData();

        Object.keys(formData).forEach((key) => {
            formDataToSend.append(key, formData[key]);
        });

        try {
            // First, send the English product
            const responseEn = await axios.post('http://localhost:8081/add-product-en', formDataToSend, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });

            const { productId } = responseEn.data;

            // Now, send the Arabic product with the productId from the English product
            const formDataAr = new FormData();
            formDataAr.append('productId', productId);
            formDataAr.append('productNameAr', formData.productNameAr);
            formDataAr.append('descriptionAr', formData.descriptionAr);
            formDataAr.append('brandNameAr', formData.brandNameAr);
            formDataAr.append('price', formData.price);
            formDataAr.append('stockQuantity', formData.stockQuantity);
            formDataAr.append('noteAr', formData.noteAr);
            formDataAr.append('image', formData.image);

            await axios.post('http://localhost:8081/add-product-ar', formDataAr, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });

            setMessage({ type: 'success', text: 'Product added successfully!' });

            // Reset form after successful submission
            setFormData({
                productNameEn: '',
                productNameAr: '',
                descriptionEn: '',
                descriptionAr: '',
                brandNameEn: '',
                brandNameAr: '',
                price: '',
                stockQuantity: '',
                noteEn: '',
                noteAr: '',
                image: null
            });
        } catch (error) {
            setMessage({ type: 'error', text: error.response?.data?.message || 'Failed to add product. Please try again.' });
        }
    };

    return (
        <>
            <AdminHeader />
            <div className='add-new-product-container'>
                <div className="container">
                    <h2>{t('AddProduct')}</h2>
                    {message && <p className={`message ${message.type}`}>{message.text}</p>}

                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label>{t('product_name')}</label>
                            <div className="product-inputs-continer">
                                <input type="text" name="productNameEn" value={formData.productNameEn} onChange={handleChange} placeholder="Enter product name in English" required />
                                <input type="text" name="productNameAr" value={formData.productNameAr} onChange={handleChange} placeholder="أدخل اسم المنتج بالعربي" required />
                            </div>
                        </div>

                        <div className="form-group">
                            <label>{t('Description')}</label>
                            <div className="product-inputs-continer">
                                <textarea name="descriptionEn" value={formData.descriptionEn} onChange={handleChange} placeholder="Enter product description in English" required></textarea>
                                <textarea name="descriptionAr" value={formData.descriptionAr} onChange={handleChange} placeholder="أدخل وصف المنتج بالعربي" required></textarea>
                            </div>
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label>{t('BrandName')}</label>
                                <div className="product-inputs-continer">
                                    {/* Dropdown for English Brand Name */}
                                    <select name="brandNameEn" value={formData.brandNameEn} onChange={handleChange} required>
                                        <option value="">Select Brand (English)</option>
                                        {brands.map((brand) => (
                                            <option key={brand.brandName} value={brand.brandName}>
                                                {brand.brandName}
                                            </option>
                                        ))}
                                    </select>

                                    {/* Dropdown for Arabic Brand Name */}
                                    <select name="brandNameAr" value={formData.brandNameAr} onChange={handleChange} required>
                                        <option value="">اختر العلامة التجارية (العربية)</option>
                                        {brands.map((brand) => (
                                            <option key={brand.brandNameArabic} value={brand.brandNameArabic}>
                                                {brand.brandNameArabic}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div className="form-group">
                                <label>{t('StockQuantity')}</label>
                                <div className="product-inputs-continer">
                                    <input type="number" name="stockQuantity" value={formData.stockQuantity} onChange={handleChange} placeholder="Enter stock quantity" required />
                                </div>
                            </div>
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label>{t('Price')}</label>
                                <div className="product-inputs-continer">
                                    <input type="number" name="price" value={formData.price} onChange={handleChange} placeholder="Enter product price" required />
                                </div>
                            </div>
                            <div className="form-group">
                                <label>{t('Note')}</label>
                                <div className="product-inputs-continer">
                                    <input type="text" name="noteEn" value={formData.noteEn} onChange={handleChange} placeholder="Enter note in English" />
                                    <input type="text" name="noteAr" value={formData.noteAr} onChange={handleChange} placeholder="الملاحظات بالعربي" />
                                </div>
                            </div>
                        </div>

                        <h2>{t('ProductGallery')}</h2>
                        <div className="upload-box">
                            <input type="file" accept=".jpeg, .jpg, .png" onChange={handleFileChange} required />
                            <div className="icon"><FontAwesomeIcon icon={faImage} /></div>
                            <p>{t('ProductText')}</p>
                            <p className="allowed">({t('Allowed')})</p>
                        </div>

                        <div className="button-group">
                            <button type="submit" className="save-btn">{t('save_btn')}</button>
                        </div>
                    </form>
                </div>
            </div>
            <Footer />
        </>
    );
}

export default AddNewProduct;