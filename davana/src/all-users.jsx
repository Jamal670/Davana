import './css/all-users.scss';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleLeft, faAngleRight, faMagnifyingGlass, faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from 'react-router-dom';
import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import i18n from 'i18next';

function AllUsers() {
    const [users, setUsers] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [isEditUserProfileModalOpen, setIsEditUserProfileModalOpen] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const [selectedUser, setSelectedUser] = useState(null);
    const [updatedUserData, setUpdatedUserData] = useState({
        name: '',
        email: '',
        phone: '',
        address: '',
        password: '',
    });
    const [isLoading, setIsLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false); // State for password visibility

    const usersPerPage = 4;
    const navigate = useNavigate();
    const { t } = useTranslation();
    const isArabic = i18n.language === 'ar';

    useEffect(() => {
        document.body.dir = isArabic ? 'rtl' : 'ltr';
    }, [isArabic]);

    // Fetch all users on component mount
    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        setIsLoading(true);
        try {
            const response = await fetch('http://localhost:8081/api/users');
            if (!response.ok) {
                throw new Error('Failed to fetch users');
            }
            const data = await response.json();
            setUsers(data);
        } catch (error) {
            console.error('Error fetching users:', error);
        } finally {
            setIsLoading(false);
        }
    };

    // Handle search functionality
    const handleSearch = async () => {
        const searchTerm = searchQuery.trim();
        setIsLoading(true);

        if (!searchTerm) {
            fetchUsers();
            return;
        }

        try {
            const response = await fetch(`http://localhost:8081/search-users?query=${searchTerm}`);
            if (!response.ok) {
                throw new Error('Failed to search users');
            }
            const data = await response.json();
            setUsers(data);
            setCurrentPage(1);
        } catch (error) {
            console.error('Search error:', error);
            setUsers([]);
        } finally {
            setIsLoading(false);
        }
    };

    // Handle user selection for editing
    const openModal = (user) => {
        setSelectedUser(user);
        setUpdatedUserData({
            name: user.Name,
            email: user.Email, // Email is the primary key
            phone: user.Phone,
            address: user.Address,
            password: user.Password,
        });
        console.log(user)
        setIsEditUserProfileModalOpen(true);
    };

    const closeModal = () => {
        setIsEditUserProfileModalOpen(false);
    };

    // Handle input changes in the modal form
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setUpdatedUserData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    // Handle user update submission
    const handleUpdate = async (e) => {
        e.preventDefault();

        const updatedUser = {
            Name: updatedUserData.name,
            Email: updatedUserData.email, 
            Phone: updatedUserData.phone,
            Address: updatedUserData.address,
            Password: updatedUserData.password,
        };

        try {
            const response = await fetch(`http://localhost:8081/api/users/${selectedUser.ID}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(updatedUser),
            });
            if (!response.ok) {
                throw new Error('Failed to update user');
            }
            fetchUsers(); // Refresh the user list
            closeModal(); // Close the modal
        } catch (error) {
            console.error('Error updating user:', error);
        }
    };

    // Handle user deletion
    const deleteUserAccount = async (id) => {
        try {
            const response = await fetch(`http://localhost:8081/api/users/${id}`, {
                method: 'DELETE',
            });
            if (!response.ok) {
                throw new Error('Failed to delete user');
            }
            fetchUsers(); // Refresh the user list
            closeModal(); // Close the modal
        } catch (error) {
            console.error('Error deleting account:', error);
        }
    };

    // Pagination logic
    const indexOfLastUser = currentPage * usersPerPage;
    const indexOfFirstUser = indexOfLastUser - usersPerPage;
    const currentUsers = users.slice(indexOfFirstUser, indexOfLastUser);

    const handlePageChange = (pageNumber) => {
        setCurrentPage(pageNumber);
    };

    return (
        <div className="all-users-container">
            <div className="all-users-label">{t('ALLUSERS2')}</div>
            <div className="all-users-path">{t('home')} &gt; {t('ALLUSERS2')}</div>

            <div className="search-bar-div">
                <input
                    type="search"
                    className="search-bar"
                    placeholder={t('SearchByUserName')}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                />
                <button className="icon" onClick={handleSearch}>
                    <FontAwesomeIcon icon={faMagnifyingGlass} />
                </button>
            </div>

            <div className="all-users-table-container">
                <table className='all-users-table'>
                    <thead>
                        <tr className="header-row">
                            <th className="header-item">{t('iD')}</th>
                            <th className="header-item">{t('CustomerName')}</th>
                            <th className="header-item">{t('Email')}</th>
                            <th className="header-item">{t('mobile_number')}</th>
                            <th className="header-item">{t('address3')}</th>
                        </tr>
                    </thead>
                    <tbody>
                        {isLoading ? (
                            <tr>
                                <td colSpan="5">{t('Loading...')}</td>
                            </tr>
                        ) : currentUsers.length === 0 ? (
                            <tr>
                                <td colSpan="5">{t('NoUsersFound')}</td>
                            </tr>
                        ) : (
                            currentUsers.map((user) => (
                                <tr key={user.ID} className="body-row" onClick={() => openModal(user)}>
                                    <td className='table-values-item'>{user.ID}</td>
                                    <td className='table-values-item'>{user.Name}</td>
                                    <td className='table-values-item icon-td'>{user.Email}</td>
                                    <td className='table-values-item icon-td'>{user.Phone}</td>
                                    <td className='table-values-item'>{user.Address}</td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            <div className="all-users-nav">
                <div className="nav-btns">
                    <button
                        className='nav-btn'
                        onClick={() => handlePageChange(currentPage - 1)}
                        disabled={currentPage === 1}
                    >
                        <FontAwesomeIcon icon={isArabic ? faAngleRight : faAngleLeft} className='nav-arrow-icon' />
                    </button>
                    {Array.from({ length: Math.ceil(users.length / usersPerPage) }, (_, index) => (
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
                        disabled={currentPage === Math.ceil(users.length / usersPerPage)}
                    >
                        <FontAwesomeIcon icon={isArabic ? faAngleLeft : faAngleRight} className='nav-arrow-icon' />
                    </button>
                </div>
            </div>

            {isEditUserProfileModalOpen && (
                <div className="modal-overlay">
                    <div className="modal">
                        <form onSubmit={handleUpdate}>
                            <div className="input-div">
                                <label>{t('username')}</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={updatedUserData.name}
                                    onChange={handleInputChange}
                                />
                            </div>
                            <div className="input-div">
                                <label>{t('email')}</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={updatedUserData.email}
                                    onChange={handleInputChange}
                                    readOnly // Email is the primary key and should not be editable
                                />
                            </div>
                            <div className="input-div">
                                <label>{t('mobile_number')}:</label>
                                <input
                                    type="tel"
                                    name="phone"
                                    value={updatedUserData.phone}
                                    onChange={handleInputChange}
                                />
                            </div>
                            <div className="input-div">
                                <label>{t('address')}</label>
                                <input
                                    type="text"
                                    name="address"
                                    value={updatedUserData.address}
                                    onChange={handleInputChange}
                                />
                            </div>
                            <div className="input-div">
                                <label>{t('password')}</label>
                                <div className="password-input-container">
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        name="password"
                                        value={updatedUserData.password}
                                        onChange={handleInputChange}
                                    />
                                    <button
                                        type="button"
                                        className="password-toggle-btn"
                                        onClick={() => setShowPassword(!showPassword)}
                                    >
                                        <FontAwesomeIcon icon={showPassword ? faEyeSlash : faEye} />
                                    </button>
                                </div>
                            </div>
                            <div className="modal-buttons">
                                <div className="btns-section-one">
                                    <button type="submit" className="button save-btn-all-users">{t('save_btn')}</button>
                                    <button type="button" className="button cancel-btn-all-users" onClick={closeModal}>{t('cancel_btn')}</button>
                                </div>
                                <button type="button" className="button delete-btn-all-users" onClick={() => deleteUserAccount(selectedUser.ID)}>{t('delete_btn')}</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

export default AllUsers;