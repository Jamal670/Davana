import './css/admin.scss'

import AdminHeader from './adminHeader.jsx';
import Products from './products.jsx';
import Footer  from './footer';

import HeaderImage from './assets/header-img.png';



function AdminPage() {
    return(
        <>
            <AdminHeader /> 
            <div className='header-image-container'>
                <img src={HeaderImage} alt="Header Image" className='header-img'/> 
            </div>
            <Products />
            <Footer /> 
            
        </>
    );
}

export default AdminPage;