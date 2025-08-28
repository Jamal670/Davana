import express from 'express';
import mysql from 'mysql';
import cors from 'cors';
import multer from 'multer';
import path from 'path';
import nodemailer from 'nodemailer';
import bcrypt  from "bcryptjs";


import PDFDocument from 'pdfkit';
import fs from 'fs';


const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('public'))

// Multer configuration for file uploads
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const dir = file.fieldname === 'brandLogo' ? 'public/brand-logos' : 'public/images'; // Differentiating between brand and product logos
        cb(null, dir);
    },
    filename: (req, file, cb) => {
        cb(null, file.fieldname + "_" + Date.now() + path.extname(file.originalname)); // Generate unique filename
    },
});

const upload = multer({ storage: storage });
// Database connection
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'davana',
});

// Add English product
app.post('/add-product-en', upload.single('image'), (req, res) => {
    const { productNameEn, descriptionEn, brandNameEn, price, stockQuantity, noteEn } = req.body;
    const image = req.file ? req.file.filename : null;

    if (!productNameEn || !descriptionEn || !brandNameEn || !price || !stockQuantity) {
        return res.status(400).json({ message: "All English fields are required" });
    }

    const sqlEn = `INSERT INTO products_en (Name, Description, Brand, Price, Stock, Note, Image) 
                 VALUES (?, ?, ?, ?, ?, ?, ?)`;

    db.query(sqlEn, [productNameEn, descriptionEn, brandNameEn, price, stockQuantity, noteEn, image], 
    (err, resultEn) => {
        if (err) {
            console.error("Error inserting English product:", err);
            return res.status(500).json({ message: "Error inserting English product." });
        }
        res.status(200).json({ message: "English product added successfully!" });
    });
});

// Add Arabic product
app.post('/add-product-ar', upload.single('image'), (req, res) => {
    const { productNameAr, descriptionAr, brandNameAr, price, stockQuantity, noteAr } = req.body;
    const image = req.file ? req.file.filename : null;

    if (!productNameAr || !descriptionAr || !brandNameAr || !price || !stockQuantity) {
        return res.status(400).json({ message: "All Arabic fields are required." });
    }

    const sqlAr = `INSERT INTO products_ar (Name, Description, Brand, Price, Stock, Note, Image) 
                 VALUES (?, ?, ?, ?, ?, ?, ?)`;

    db.query(sqlAr, [productNameAr, descriptionAr, brandNameAr, price, stockQuantity, noteAr, image], 
    (err) => {
        if (err) {
            console.error("Error inserting Arabic product:", err);
            return res.status(500).json({ message: "Error inserting Arabic product." });
        }
        res.status(200).json({ message: "Arabic product added successfully!" });
    });
});

// Get all English products
app.get('/products-en', (req, res) => {
    const sqlEn = "SELECT * FROM products_en";
    db.query(sqlEn, (err, resultEn) => {
        if (err) {
            console.error("Error fetching English products:", err);
            return res.status(500).json({ message: "Error fetching English products." });
        }
        res.status(200).json(resultEn);
    });
});

// Get all Arabic products
app.get('/products-ar', (req, res) => {
    const sqlAr = "SELECT * FROM products_ar";
    db.query(sqlAr, (err, resultAr) => {
        if (err) {
            console.error("Error fetching Arabic products:", err);
            return res.status(500).json({ message: "Error fetching Arabic products." });
        }
        res.status(200).json(resultAr);
    });
});

// Search English products
app.get('/search-products-en', (req, res) => {
    const { query } = req.query;
    const sql = `SELECT * FROM products_en WHERE Name LIKE ?`;
    db.query(sql, [`%${query}%`], (err, results) => {
        if (err) {
            console.error("Error searching English products:", err);
            return res.status(500).json({ message: "Error searching English products." });
        }
        res.status(200).json(results);
    });
});

// Search Arabic products
app.get('/search-products-ar', (req, res) => {
    const { query } = req.query;
    const sql = `SELECT * FROM products_ar WHERE Name LIKE ?`;
    db.query(sql, [`%${query}%`], (err, results) => {
        if (err) {
            console.error("Error searching Arabic products:", err);
            return res.status(500).json({ message: "Error searching Arabic products." });
        }
        res.status(200).json(results);
    });
});




// Display all users endpoint
app.get('/all-users', (req, res) => {
    // Query to get all users
    const sqlUsers = 'SELECT ID, Name, Email, Phone, Role, CreatedAt FROM users';

    db.query(sqlUsers, (err, usersResult) => {
        if (err) {
            console.error('Error fetching users:', err); // Log the error
            return res.status(500).json({ message: 'Error fetching users' });
        }

        // If no users exist, return a message
        if (usersResult.length === 0) {
            return res.status(404).json({ message: 'No users found' });
        }

        // For each user, get their associated address
        const usersWithAddresses = [];

        let usersProcessed = 0; // Counter for processed users
        const totalUsers = usersResult.length;

        usersResult.forEach((user, index) => {
            // Query to get the address for the user
            const sqlAddress = 'SELECT Address, City, Country FROM address WHERE email = ?';

            db.query(sqlAddress, [user.ID], (err, addressResult) => {
                if (err) {
                    console.error('Error fetching address for user ID ' + user.ID + ':', err);
                    usersWithAddresses.push({ ...user, address: null });
                } else {
                    // Add user and their address to the result
                    usersWithAddresses.push({
                        ...user,
                        address: addressResult.length > 0 ? addressResult[0] : null
                    });
                }

                usersProcessed++;

                // When all users are processed, send the response
                if (usersProcessed === totalUsers) {
                    res.status(200).json(usersWithAddresses);
                }
            });
        });
    });
});


//favorite 

app.post('/add-to-favorite', (req, res) => {
    const { productId, quantity,email } = req.body;
   

    // Validate input
    if (!email || !productId || !quantity || quantity <= 0) {
        return res.status(400).json({ message: 'Invalid or missing required fields.' });
    }

    // Check if the product exists in the cart for the same user
    const checkQuery = `SELECT * FROM cart WHERE Email = ? AND ProductID = ?`;

    db.query(checkQuery, [email, productId], (err, results) => {
        if (err) {
            console.error('Database error:', err);
            return res.status(500).json({ message: 'Internal server error.' });
        }

        if (results.length > 0) {
            // If product exists, update the quantity
            const updateQuery = `UPDATE cart SET Quantity = Quantity + ? WHERE Email = ? AND ProductID = ?`;

            db.query(updateQuery, [quantity, email, productId], (err, result) => {
                if (err) {
                    console.error('Error updating cart:', err);
                    return res.status(500).json({ message: 'Error updating cart.' });
                }
                return res.status(200).json({ message: 'Cart updated successfully!' });
            });
        } else {
            // If product doesn't exist, insert a new record
            const insertQuery = `INSERT INTO cart (Email, ProductID, Quantity) VALUES (?, ?, ?)`;

            db.query(insertQuery, [email, productId, quantity], (err, result) => {
                if (err) {
                    console.error('Error inserting into cart:', err);
                    return res.status(500).json({ message: 'Internal server error.' });
                }
                return res.status(200).json({ message: 'Product added to cart successfully!' });
            });
        }
    });
});


app.get('/favorites', (req, res) => {
    const { email } = req.query;
    if (!email) {
        return res.status(400).json({ message: 'Email is required' });
    }

    const sql = 'SELECT * FROM cart WHERE Email = ?';
    db.query(sql, [email], (err, results) => {
        if (err) {
            console.error("Error fetching favorite items:", err);
            return res.status(500).json({ message: "Error fetching favorite items" });
        }
        res.status(200).json(results);
    });
});


app.delete('/favorites', (req, res) => {
    const { email, productId } = req.query;
    if (!email || !productId) {
        return res.status(400).json({ message: 'Email and productId are required' });
    }

    const sql = 'DELETE FROM cart WHERE Email = ? AND ProductID = ?';
    db.query(sql, [email, productId], (err, results) => {
        if (err) {
            console.error("Error deleting favorite item:", err);
            return res.status(500).json({ message: "Error deleting favorite item" });
        }
        if (results.affectedRows === 0) {
            return res.status(404).json({ message: "Favorite item not found" });
        }
        res.status(200).json({ message: "Favorite item deleted successfully" });
    });
});

// ---------------------------------------------------------------------
// Add brand route (handles brand name, Arabic name, and logo upload)
// ---------------------------------------------------------------------

// Add brand route
app.post('/add-brand', upload.single('brandLogo'), (req, res) => {
    if (!req.file) {
        console.error('No file uploaded');
        return res.status(400).json({ message: 'No file uploaded' });
    }
    console.log('File uploaded:', req.file);

    const { brandName, brandNameArabic } = req.body;

    // Validate required fields
    if (!brandName || !brandNameArabic) {
        return res.status(400).json({ message: 'Brand name and Arabic brand name are required' });
    }

    // Use the uploaded file's filename for brandLogo
    const brandLogo = req.file.filename;

    // Insert brand details into the database
    const sql = `INSERT INTO brands (brandName, brandNameArabic, brandLogo) 
                 VALUES (?, ?, ?)`;

    db.query(sql, [brandName, brandNameArabic, brandLogo], (err, result) => {
        if (err) {
            console.error('Error inserting brand:', err);
            return res.status(500).json({ message: 'Error adding brand.' });
        }
        res.status(200).json({ message: 'Brand added successfully!' });
    });
});

// ---------------------------------------------------------------------
// GET route to display all brands
// ---------------------------------------------------------------------
app.get('/brands', (req, res) => {
    const sql = 'SELECT * FROM brands';
    db.query(sql, (err, results) => {
        if (err) {
            console.error("Error fetching brands:", err);
            return res.status(500).json({ message: "Error fetching brands." });
        }
        res.status(200).json(results);
    });
});






// Fetch user profile
app.get('/user-profile/:email', (req, res) => {
    const userEmail = req.params.email;
    const query = 'SELECT Name, Email, Phone, Address, Password FROM users WHERE Email = ?';
    db.query(query, [userEmail], (err, results) => {
        if (err) {
            console.error('Database error:', err);
            return res.status(500).json({ message: 'Error fetching user details' });
        }
        if (results.length === 0) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.status(200).json(results[0]);
    });
});

app.put('/update-profile/:email', async (req, res) => {
    const userEmail = req.params.email;
    const { username, phoneNumber, address, password } = req.body;

    try {
        // Check if user exists
        const checkUserSQL = 'SELECT * FROM users WHERE Email = ?';
        db.query(checkUserSQL, [userEmail], async (err, results) => {
            if (err) {
                console.error('❌ Database error:', err);
                return res.status(500).json({ message: 'Error checking user' });
            }
            if (results.length === 0) {
                return res.status(404).json({ message: 'User not found' });
            }

            
            const updateQuery = `
                UPDATE users 
                SET Name = ?, Phone = ?, Address = ?, Password = ? 
                WHERE Email = ?
            `;

            db.query(updateQuery, [username, phoneNumber, address, password, userEmail], (updateErr, updateResults) => {
                if (updateErr) {
                    console.error('❌ Error updating profile:', updateErr);
                    return res.status(500).json({ message: 'Error updating profile' });
                }
                if (updateResults.affectedRows === 0) {
                    return res.status(404).json({ message: 'No changes made or user not found' });
                }
                console.log('✅ Profile updated successfully');
                res.status(200).json({ message: 'Profile updated successfully' });
            });
        });
    } catch (error) {
        console.error('❌ Unexpected error:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
});
app.delete('/delete-profile/:email', (req, res) => {
    const userEmail = req.params.email;

    // Check if user exists
    const checkUserSQL = 'SELECT * FROM users WHERE Email = ?';
    db.query(checkUserSQL, [userEmail], (err, results) => {
        if (err) {
            console.error('❌ Database error:', err);
            return res.status(500).json({ message: 'Database error' });
        }
        if (results.length === 0) {
            return res.status(404).json({ message: 'User not found' });
        }

        // Delete user
        const deleteQuery = 'DELETE FROM users WHERE Email = ?';
        db.query(deleteQuery, [userEmail], (deleteErr, result) => {
            if (deleteErr) {
                console.error('❌ Error deleting user:', deleteErr);
                return res.status(500).json({ message: 'Error deleting user' });
            }
            console.log('✅ User deleted successfully');
            res.status(200).json({ message: 'User deleted successfully' });
        });
    });
});


// Endpoint to get addresses by email
app.get('/addresses', (req, res) => {
    const email = req.query.email;

    const query = 'SELECT * FROM addresses WHERE email = ?';
    db.query(query, [email], (err, results) => {
        if (err) {
            console.error('Error fetching addresses:', err);
            res.status(500).send('Error fetching addresses');
            return;
        }
        res.json(results);
    });
});



// Endpoint to get cards by email
app.get('/card2', (req, res) => {
    const email = req.query.email;

    const query = 'SELECT * FROM cards WHERE email = ?';
    db.query(query, [email], (err, results) => {
        if (err) {
            console.error('Error fetching cards:', err);
            res.status(500).send('Error fetching cards');
            return;
        }
        res.json(results);
    });
});




// API endpoint for searching users
app.get('/search-users', (req, res) => {
    const { query } = req.query; // Get search query from the request

    if (!query) {
        return res.status(400).json({ message: 'Search query is required' });
    }

    // MySQL query to search users by name or email (case-insensitive)
    const sql = `
        SELECT ID, Name, Email, Phone, Address
        FROM users
        WHERE Name LIKE ? OR Email LIKE ?`;

    // Using prepared statements to prevent SQL injection
    db.query(sql, [`%${query}%`, `%${query}%`], (err, result) => {
        if (err) {
            console.error('Error fetching users:', err);
            return res.status(500).json({ message: 'Error fetching users' });
        }

        if (result.length === 0) {
            return res.status(404).json({ message: 'No users found' });
        }

        // Return the found users
        res.status(200).json(result);
    });
});

app.post('/add-cards', async (req, res) => {
    const { email, card_number, expire_date, cvv, card_name } = req.body;

    try {
        const addCardSQL = `
            INSERT INTO cards (email, card_number, expire_date, cvv, card_name)
            VALUES (?, ?, ?, ?, ?)
        `;
        db.query(addCardSQL, [email, card_number, expire_date, cvv, card_name], (err, result) => {
            if (err) {
                console.error('❌ Error adding card:', err);
                return res.status(500).json({ message: 'Error adding card' });
            }
            console.log('✅ Card added successfully');
            // Return the cardId of the newly added card
            res.status(200).json({ message: 'Card added successfully', cardId: result.insertId });
        });
    } catch (error) {
        console.error('❌ Unexpected error:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
});

//Authentication

app.put('/resend-otp', (req, res) => {
    const { email } = req.body;

    if (!email) {
        return res.status(400).json({ message: 'Email is required' });
    }

    const otp = Math.floor(100000 + Math.random() * 900000); 

    const updateOTPQuery = "UPDATE users SET otp = ? WHERE email = ?";
    db.query(updateOTPQuery, [otp, email], (updateErr) => {
        if (updateErr) {
            console.error('Error updating OTP:', updateErr);
            return res.status(500).json({ message: 'Error updating OTP' });
        }

        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: 'Davana.oman@gmail.com',
                pass: 'rusustnzbcrninaa',
            },
        });

        const mailOptions = {
            from: 'Davana.oman@gmail.com',
            to: email,
            subject: 'Your New Verification Code',
            text: `Your new OTP is ${otp}. Please use this code to verify your account.`,
        };

        transporter.sendMail(mailOptions, (emailErr) => {
            if (emailErr) {
                console.error('Error sending email:', emailErr);
                return res.status(500).json({ message: 'Failed to resend OTP. Please try again.' });
            }

            res.status(200).json({ message: 'New OTP sent successfully!' });
        });
    });
});

app.post('/verify-email', (req, res) => {
    const { email, code } = req.body;
    console.log(`Received verification request for email: ${email} with code: ${code}`);

    const checkOTPQuery = 'SELECT * FROM users WHERE email = ? AND otp = ?';
    db.query(checkOTPQuery, [email, code], (err, result) => {
        if (err) {
            console.error("Database error:", err);
            return res.status(500).json({ message: 'Error checking OTP' });
        }

        if (result.length === 0) {
            console.log(`OTP for email ${email} is incorrect or expired.`);
            return res.status(400).json({ message: 'Invalid OTP' });
        }

        console.log(`OTP verified successfully for email: ${email}`);

        const updateQuery = "UPDATE users SET otp = '' WHERE email = ?";
        db.query(updateQuery, [email], (err, result) => {
            if (err) {
                console.error('Error updating user verification:', err);
                return res.status(500).json({ message: 'Error updating user verification' });
            }

            console.log(`Email verified successfully for: ${email}`);
            res.status(200).json({ message: 'Email verified successfully' });
        });
    });
});

app.post("/signup", async (req, res) => {
    const { name, email, phoneNumber, password } = req.body;
    const otp = Math.floor(100000 + Math.random() * 900000);

    try {
        // Check if the user already exists
        const checkSQL = "SELECT * FROM users WHERE Email = ?";
        db.query(checkSQL, [email], async (err, result) => {
            if (err) {
                return res.status(500).json({ message: "Database error" });
            }

            if (result.length > 0) {
                return res.status(400).json({ message: "User already exists" });
            }

            // Hash the password
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(password, salt);
            console.log("Salt:", salt);
    console.log("Hashed Password:", hashedPassword);

            // Insert the new user with the hashed password
            const sql = "INSERT INTO users (`Name`, `Email`, `Phone`, `otp`, `Password`, `Role`, `CreatedAt`) VALUES (?, ?, ?, ?, ?, ?, NOW())";
            const values = [name, email, phoneNumber, otp, hashedPassword, "client"];

            db.query(sql, values, (err, result) => {
                if (err) {
                    return res.status(500).json({ message: "Error inserting user" });
                }
                res.status(201).json({ message: "Signup successful!" });
            });
        });
    } catch (error) {
        res.status(500).json({ message: "Internal server error" });
    }
});

app.put('/login', (req, res) => {
    let { email } = req.body;

    if (!email) {
        return res.status(400).json({ message: 'Email is required' });
    }

    email = email.toLowerCase();

    const checkUserSQL = "SELECT * FROM users WHERE Email = ?";
    db.query(checkUserSQL, [email], (err, result) => {
        if (err) {
            return res.status(500).json({ message: 'Database error' });
        }

        if (result.length === 0) {
            return res.status(404).json({ message: 'User not found' });
        }

        const user = result[0];
        const userRole = user.Role;
        const otp = Math.floor(100000 + Math.random() * 900000);

        const updateOTPQuery = "UPDATE users SET otp = ? WHERE Email = ?";
        db.query(updateOTPQuery, [otp, email], (updateErr) => {
            if (updateErr) {
                return res.status(500).json({ message: 'Error updating OTP' });
            }

            const transporter = nodemailer.createTransport({
                service: 'gmail',
                auth: {
                    user: 'Davana.oman@gmail.com',
                    pass: 'rusustnzbcrninaa',
                },
            });

            const recipientEmail = userRole === 'Admin' ? 'Davana.oman@gmail.com' : email;

            const mailOptions = {
                from: 'Davana.oman@gmail.com',
                to: recipientEmail,
                subject: 'Your Verification Code',
                text: `Your OTP is ${otp}. Please use this code to verify your account.`,
            };

            transporter.sendMail(mailOptions, (emailErr) => {
                if (emailErr) {
                    const resetOTPQuery = "UPDATE users SET otp = '' WHERE Email = ?";
                    db.query(resetOTPQuery, [email], (resetErr) => {
                        if (resetErr) console.error("OTP Reset Error:", resetErr);
                        return res.status(500).json({ message: "Failed to send OTP. Please try again." });
                    });
                } else {
                    return res.status(200).json({ message: "OTP sent successfully!", role: userRole });
                }
            });
        });
    });
});
//End Authentication


// add to cart

app.delete('/remove-from-cart', (req, res) => {
    const { email, productId } = req.query;

    if (!email || !productId) {
        return res.status(400).json({ message: 'Email and productId are required.' });
    }

    const deleteQuery = `DELETE FROM cart2 WHERE Email = ? AND ProductID = ?`;

    db.query(deleteQuery, [email, productId], (err, result) => {
        if (err) {
            console.error('Error deleting from favorites:', err);
            return res.status(500).json({ message: 'Internal server error.' });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Favorite product not found.' });
        }

        return res.status(200).json({ message: 'Product removed from favorites successfully!' });
    });
});

app.put('/update-cart', (req, res) => {
    const { productId, quantity, email } = req.body;

    if (!email || !productId || !quantity || quantity <= 0) {
        return res.status(400).json({ message: 'Invalid or missing required fields.' });
    }

    const updateQuery = `UPDATE cart2 SET Quantity = ? WHERE Email = ? AND ProductID = ?`;
    db.query(updateQuery, [quantity, email, productId], (err, result) => {
        if (err) {
            console.error('Error updating favorites:', err);
            return res.status(500).json({ message: 'Error updating favorites.' });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Favorite product not found.' });
        }

        return res.status(200).json({ message: 'Favorite product updated successfully!' });
    });
});

app.get('/cart2', (req, res) => {
    const { email } = req.query;
    if (!email) {
        return res.status(400).json({ message: 'Email is required.' });
    }

    const sql = 'SELECT * FROM cart2 WHERE Email = ?';
    db.query(sql, [email], (err, results) => {
        if (err) {
            console.error('Error fetching favorites:', err);
            return res.status(500).json({ message: 'Internal server error.' });
        }
        return res.status(200).json(results);
    });
});

app.post('/add-to-cart', (req, res) => {
    const { productId, quantity, email } = req.body;

    if (!email || !productId || !quantity || quantity <= 0) {
        return res.status(400).json({ message: 'Invalid or missing required fields.' });
    }


        
            const insertQuery = `INSERT INTO cart2 (Email, ProductID, Quantity) VALUES (?, ?, ?)`;

            db.query(insertQuery, [email, productId, quantity], (err, result) => {
                if (err) {
                    console.error('Error inserting into favorites:', err);
                    return res.status(500).json({ message: 'Internal server error.' });
                }
                return res.status(200).json({ message: 'Product added to favorites successfully!' });
            });
        

});

//end of cart




// Start cards

// Add a new card
app.post('/cards', (req, res) => {
    const { email, card_number, expire_date, cvv, name_on_card } = req.body;

    if (!email || !card_number || !expire_date || !cvv || !name_on_card) {
        return res.status(400).json({ error: 'All fields are required' });
    }

    const query = `
        INSERT INTO cards (email, card_number, expire_date, cvv, name_on_card)
        VALUES (?, ?, ?, ?, ?)
    `;

    db.query(query, [email, card_number, expire_date, cvv, name_on_card], (err, result) => {
        if (err) {
            console.error('Error adding card:', err);
            return res.status(500).json({ error: 'Failed to add card' });
        }
        res.status(201).json({ message: 'Card added successfully', cardId: result.insertId });
    });
});

// Fetch cards for a user
app.post('/user-cards', (req, res) => {
    const { email } = req.body;

    if (!email) {
        return res.status(400).json({ error: 'Email is required' });
    }

    const query = `SELECT * FROM cards WHERE email = ?`;

    db.query(query, [email], (err, results) => {
        if (err) {
            console.error('Error fetching cards:', err);
            return res.status(500).json({ error: 'Failed to fetch cards' });
        }
        res.status(200).json(results);
    });
});

// Update a card
app.put('/edit-card/:id', (req, res) => {
    const cardId = req.params.id;
    const { card_number, expire_date, cvv, name_on_card } = req.body;

    if (!card_number || !expire_date || !cvv || !name_on_card) {
        return res.status(400).json({ error: 'All fields are required' });
    }

    const query = `
        UPDATE cards
        SET card_number = ?, expire_date = ?, cvv = ?, name_on_card = ?
        WHERE id = ?
    `;

    db.query(query, [card_number, expire_date, cvv, name_on_card, cardId], (err, result) => {
        if (err) {
            console.error('Error updating card:', err);
            return res.status(500).json({ error: 'Failed to update card' });
        }
        res.status(200).json({ message: 'Card updated successfully' });
    });
});

// Delete a card
app.delete('/delete-card/:id', (req, res) => {
    const cardId = req.params.id;

    const query = `DELETE FROM cards WHERE id = ?`;

    db.query(query, [cardId], (err, result) => {
        if (err) {
            console.error('Error deleting card:', err);
            return res.status(500).json({ error: 'Failed to delete card' });
        }
        res.status(200).json({ message: 'Card deleted successfully' });
    });
});


//all user
// Fetch all users
app.get('/api/users', (req, res) => {
    db.query('SELECT * FROM users', (error, results) => {
        if (error) {
            console.error('Error fetching users:', error);
            return res.status(500).json({ error: 'Failed to fetch users' });
        }
        res.json(results);
    });
});

// Update user
app.put('/api/users/:id', (req, res) => {
    const id = req.params.id;
    const { Name, Email, Phone, Address } = req.body;

    db.query(
        'UPDATE users SET Name = ?, Email = ?, Phone = ?, Address = ? WHERE ID = ?',
        [Name, Email, Phone, Address, id],
        (error, results) => {
            if (error) {
                console.error('Error updating user:', error);
                return res.status(500).json({ error: 'Failed to update user' });
            }
            if (results.affectedRows === 0) {
                return res.status(404).json({ error: 'User not found' });
            }
            res.json({ message: 'User updated successfully' });
        }
    );
});

// Delete user
app.delete('/api/users/:id', (req, res) => {
    const id = req.params.id;

    db.query(
        'DELETE FROM users WHERE ID = ?',
        [id],
        (error, results) => {
            if (error) {
                console.error('Error deleting user:', error);
                return res.status(500).json({ error: 'Failed to delete user' });
            }
            if (results.affectedRows === 0) {
                return res.status(404).json({ error: 'User not found' });
            }
            res.json({ message: 'User deleted successfully' });
        }
    );
});
//about
app.get('/api/about', (req, res) => {
    const { lang } = req.query; // Get the language from the query parameter
    const table = lang === 'ar' ? 'about_ar' : 'about_en'; // Choose the table based on language
  
    const sql = `SELECT * FROM ${table} WHERE id = 1`;
    db.query(sql, (err, result) => {
      if (err) {
        console.error('Error fetching about data:', err);
        res.status(500).send('Error fetching about data');
        return;
      }
      res.json(result[0]);
    });
  });


  app.put('/api/about', (req, res) => {
    const { lang, about_us, our_vision, our_values, contact_us, social_media } = req.body;
    const table = lang === 'ar' ? 'about_ar' : 'about_en'; // Choose the table based on language
  
    const sql = `
      UPDATE ${table}
      SET about_us = ?, our_vision = ?, our_values = ?, contact_us = ?, social_media = ?
      WHERE id = 1
    `;
    db.query(
      sql,
      [about_us, our_vision, our_values, contact_us, social_media],
      (err, result) => {
        if (err) {
          console.error('Error updating about data:', err);
          res.status(500).send('Error updating about data');
          return;
        }
        res.send('About data updated successfully');
      }
    );
  });

//end about


// Endpoint to update address

app.post('/addresses2', (req, res) => {
    const { email, name, city, country, phone_number, notes } = req.body;

    // Check if the address already exists for the user
    const checkQuery = 'SELECT * FROM addresses WHERE email = ?';
    db.query(checkQuery, [email], (err, results) => {
        if (err) {
            console.error('Error checking address:', err);
            res.status(500).send('Error checking address');
            return;
        }

        if (results.length > 0) {
            // If address exists, update it
            const updateQuery = 'UPDATE addresses SET name = ?, city = ?, country = ?, phone_number = ?, notes = ? WHERE email = ?';
            db.query(updateQuery, [name, city, country, phone_number, notes, email], (err, result) => {
                if (err) {
                    console.error('Error updating address:', err);
                    res.status(500).send('Error updating address');
                    return;
                }
                res.json({ message: 'Address updated successfully' });
            });
        } else {
            // If address does not exist, insert a new one
            const insertQuery = 'INSERT INTO addresses (email, name, city, country, phone_number, notes) VALUES (?, ?, ?, ?, ?, ?)';
            db.query(insertQuery, [email, name, city, country, phone_number, notes], (err, result) => {
                if (err) {
                    console.error('Error adding address:', err);
                    res.status(500).send('Error adding address');
                    return;
                }
                res.json({ message: 'Address added successfully' });
            });
        }
    });
});




// Calculate total amount
const calculateTotal = (items) => {
    return items.reduce((total, item) => total + (item.price * item.quantity), 0);
};

// Get product price
const getProductPrice = (productId) => {
    // Fetch product price from the database
    return new Promise((resolve, reject) => {
        db.query('SELECT Price FROM products_en WHERE ID = ?', [productId], (err, result) => {
            if (err) return reject(err);
            resolve(result[0]?.Price || 0);
        });
    });
};



app.get('/api/orders/user/:email', async (req, res) => {
    const { email } = req.params;

    try {
        // Fetch orders for the given email
        const orderQuery = `
            SELECT 
    o.id AS order_id,
    o.email,
    o.total_amount,
    o.status,
    o.created_at,
    a.name AS address_name,
    a.city,
    a.country,
    GROUP_CONCAT(oi.product_id) AS product_ids,
    GROUP_CONCAT(oi.quantity) AS quantities,
    GROUP_CONCAT(oi.price) AS prices
FROM orders2 o
JOIN addresses a ON o.address_id = a.id
JOIN order_items oi ON o.id = oi.order_id
WHERE o.email = 'waqarfarooq899@gmail.com'
GROUP BY o.id
LIMIT 0, 25;
        `;

        db.query(orderQuery, [email], (err, results) => {
            if (err) {
                console.error('Error fetching orders:', err);
                return res.status(500).json({ error: 'Internal Server Error', details: err.message });
            }

            // Transform the results into the desired format
            const orders = results.map(row => ({
                id: row.order_id,
                email: row.email,
                total_amount: row.total_amount,
                status: row.status,
                created_at: row.created_at,
                address_name: row.address_name,
                city: row.city,
                country: row.country,
                items: row.product_ids.split(',').map((productId, index) => ({
                    product_id: parseInt(productId),
                    quantity: parseInt(row.quantities.split(',')[index]),
                    price: parseFloat(row.prices.split(',')[index])
                }))
            }));

            res.json(orders);
        });
    } catch (error) {
        console.error('Error processing request:', error);
        res.status(500).json({ error: 'Internal Server Error', details: error.message });
    }
});



app.get('/api/orders/:orderId', async (req, res) => {
    const { orderId } = req.params;

    try {
        const orderQuery = `
            SELECT 
                o.id AS order_id,
                o.total_amount,
                o.status,
                o.created_at,
                a.name AS address,
                a.city,
                a.country,
                c.card_number,
                c.expire_date,
                c.cvv,
                c.name_on_card,
                oi.product_id,
                p.Name AS product_name,  -- Fetch product name from products_en
                oi.quantity,
                oi.price
            FROM orders2 o
            JOIN addresses a ON o.address_id = a.id
            JOIN order_items oi ON o.id = oi.order_id
            LEFT JOIN cards c ON o.card_id = c.id
            LEFT JOIN products_en p ON oi.product_id = p.ID  -- Join products_en table
            WHERE o.id = ?
        `;

        db.query(orderQuery, [orderId], (err, results) => {
            if (err) {
                console.error('Error fetching order details:', err);
                return res.status(500).json({ error: 'Internal Server Error', details: err.message });
            }

            if (results.length === 0) {
                return res.status(404).json({ error: 'Order not found' });
            }

            const order = {
                order_id: results[0].order_id,
                total_amount: results[0].total_amount,
                status: results[0].status,
                created_at: results[0].created_at,
                address: results[0].address,
                city: results[0].city,
                country: results[0].country,
                card: {
                    card_number: results[0].card_number,
                    expire_date: results[0].expire_date,
                    cvv: results[0].cvv,
                    name_on_card: results[0].name_on_card
                }
            };

            const items = results.map(row => ({
                product_id: row.product_id,
                product_name: row.product_name,  // Include product name
                quantity: row.quantity,
                price: row.price
            }));

            res.json({ order, items });
        });
    } catch (error) {
        console.error('Error processing request:', error);
        res.status(500).json({ error: 'Internal Server Error', details: error.message });
    }
});
app.get('/api/orders', async (req, res) => {
    try {
        // Fetch all orders from the orders2 table with customer name
        const orderQuery = `
            SELECT 
                o.id AS order_id,
                o.email,
                o.total_amount,
                o.status,
                o.created_at,
                a.name AS address_name,
                a.city,
                a.country,
                u.Name AS customer_name,  -- Add customer name from users table
                GROUP_CONCAT(oi.product_id) AS product_ids,
                GROUP_CONCAT(oi.quantity) AS quantities,
                GROUP_CONCAT(oi.price) AS prices
            FROM orders2 o
            JOIN addresses a ON o.address_id = a.id
            JOIN order_items oi ON o.id = oi.order_id
            JOIN users u ON o.email = u.Email  -- Join with users table to get customer name
            GROUP BY o.id
            LIMIT 0, 25;
        `;

        db.query(orderQuery, (err, results) => {
            if (err) {
                console.error('Error fetching orders:', err);
                return res.status(500).json({ error: 'Internal Server Error', details: err.message });
            }

            // Transform the results into the desired format
            const orders = results.map(row => ({
                id: row.order_id,
                email: row.email,
                total_amount: row.total_amount,
                status: row.status,
                created_at: row.created_at,
                address_name: row.address_name,
                city: row.city,
                country: row.country,
                customer_name: row.customer_name,  // Include customer name in the response
                items: row.product_ids.split(',').map((productId, index) => ({
                    product_id: parseInt(productId),
                    quantity: parseInt(row.quantities.split(',')[index]),
                    price: parseFloat(row.prices.split(',')[index])
                }))
            }));

            res.json(orders);
        });
    } catch (error) {
        console.error('Error processing request:', error);
        res.status(500).json({ error: 'Internal Server Error', details: error.message });
    }
});
// Update Order Status Endpoint
app.put('/api/orders/:orderId/update-status', async (req, res) => {
    const { orderId } = req.params;
    const { status } = req.body;

    try {
        // Convert orderId to number and validate
        const id = parseInt(orderId);
        if (isNaN(id)) return res.status(400).json({ error: 'Invalid order ID' });

        const updateQuery = 'UPDATE orders2 SET status = ? WHERE id = ?';
        
        db.query(updateQuery, [status, id], (err, results) => {
            if (err) {
                console.error('Database error:', err);
                return res.status(500).json({ 
                    error: 'Database operation failed',
                    details: err.message
                });
            }

            if (results.affectedRows === 0) {
                return res.status(404).json({ error: 'Order not found' });
            }

            res.json({ 
                success: true, 
                message: 'Status updated successfully',
                newStatus: status
            });
        });
    } catch (error) {
        console.error('Server error:', error);
        res.status(500).json({ 
            error: 'Internal server error',
            details: error.message
        });
    }
});


app.get('/api/user-orders/:userId', async (req, res) => {
    const { userId } = req.params;

    try {
        // Query to fetch user details and their associated orders
        const userQuery = `
            SELECT 
                u.id AS user_id,
                u.Name AS user_name,
                u.Email AS user_email,
                u.Phone AS user_phone,
                u.Address AS user_address,
                o.id AS order_id,
                o.total_amount,
                o.status,
                o.created_at,
                a.name AS address,
                a.city,
                a.country,
                c.card_number,
                c.expire_date,
                c.cvv,
                c.name_on_card,
                oi.product_id,
                p.Name AS product_name,  -- Fetch product name from products_en
                oi.quantity,
                oi.price
            FROM users u
            LEFT JOIN orders2 o ON u.Email = o.email
            LEFT JOIN addresses a ON o.address_id = a.id
            LEFT JOIN order_items oi ON o.id = oi.order_id
            LEFT JOIN cards c ON o.card_id = c.id
            LEFT JOIN products_en p ON oi.product_id = p.ID  -- Join products_en table
            WHERE u.id = ?
        `;

        db.query(userQuery, [userId], (err, results) => {
            if (err) {
                console.error('Error fetching user details:', err);
                return res.status(500).json({ error: 'Internal Server Error', details: err.message });
            }

            if (results.length === 0) {
                return res.status(404).json({ error: 'User not found' });
            }

            // Extract user details
            const user = {
                user_id: results[0].user_id,
                user_name: results[0].user_name,
                user_email: results[0].user_email,
                user_phone: results[0].user_phone,
                user_address: results[0].user_address,
                orders: []
            };

            // Group orders and their items
            const orderMap = new Map();
            results.forEach(row => {
                if (row.order_id && !orderMap.has(row.order_id)) {
                    const order = {
                        order_id: row.order_id,
                        total_amount: row.total_amount,
                        status: row.status,
                        created_at: row.created_at,
                        address: row.address,
                        city: row.city,
                        country: row.country,
                        card: {
                            card_number: row.card_number,
                            expire_date: row.expire_date,
                            cvv: row.cvv,
                            name_on_card: row.name_on_card
                        },
                        items: []
                    };
                    orderMap.set(row.order_id, order);
                    user.orders.push(order);
                }

                if (row.product_id) {
                    const order = orderMap.get(row.order_id);
                    order.items.push({
                        product_id: row.product_id,
                        product_name: row.product_name,
                        quantity: row.quantity,
                        price: row.price
                    });
                }
            });

            res.json(user);
        });
    } catch (error) {
        console.error('Error processing request:', error);
        res.status(500).json({ error: 'Internal Server Error', details: error.message });
    }
});


app.get('/api/dashboard-metrics', (req, res) => {
    let query = `
        WITH 
    userCount AS (SELECT COUNT(*) AS count FROM users),
    countryCount AS (SELECT COUNT(DISTINCT Country) AS count FROM addresses),
    totalProfit AS (SELECT SUM(oi.quantity * oi.price) AS sum FROM order_items oi),
    completedOrders AS (SELECT COUNT(*) AS count FROM orders2 WHERE status = 'completed'),
    topBrand AS (
        SELECT Brand 
        FROM (
            SELECT p.Brand, SUM(oi.quantity * oi.price) AS totalSales
            FROM order_items oi
            JOIN products_en p ON oi.product_id = p.ID
            GROUP BY p.Brand
            ORDER BY totalSales DESC
            LIMIT 1
        ) AS bestSellingBrand
    ),
    topCountries AS (
        SELECT GROUP_CONCAT(Country ORDER BY orderCount DESC SEPARATOR ', ') AS countries 
        FROM (
            SELECT Country, COUNT(*) AS orderCount
            FROM addresses 
            GROUP BY Country 
            ORDER BY orderCount DESC 
            LIMIT 3
        ) AS rankedCountries
    )

    SELECT 
        (SELECT count FROM userCount) AS userCount,
        (SELECT count FROM countryCount) AS countryCount,
        (SELECT sum FROM totalProfit) AS totalProfit,
        (SELECT count FROM completedOrders) AS completedOrdersCount,
        (SELECT Brand FROM topBrand) AS topBrand,
        (SELECT countries FROM topCountries) AS topCountries;
    `;

    db.query(query, (err, result) => {
        if (err) {
            console.error('Database error:', err);
            return res.status(500).json({ error: 'Database query failed' });
        }

        // Ensure topCountries is always an array
        const metrics = result[0] || {};
        metrics.topCountries = metrics.topCountries ? metrics.topCountries.split(', ') : [];

        res.json(metrics);
    });
});


let fetch;

import('node-fetch').then(module => {
    fetch = module.default;
    return import('pdfkit');
}).then(module => {
    PDFDocument = module.default;
}).catch(err => {
    console.error('Error loading modules:', err);
});

app.get('/download-report', async (req, res) => {
    try {
        if (!fetch || !PDFDocument) {
            throw new Error('Modules not loaded');
        }

        // Fetch metrics data from the /api/dashboard-metrics endpoint
        const metricsResponse = await fetch('http://localhost:8081/api/dashboard-metrics');
        if (!metricsResponse.ok) {
            throw new Error('Failed to fetch metrics data');
        }
        const metrics = await metricsResponse.json();

        // Create a new PDF document
        const doc = new PDFDocument();
        const filename = `report-${new Date().toISOString().split('T')[0]}.pdf`;

        // Set response headers
        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);

        // Pipe the PDF content to the response
        doc.pipe(res);

        // Add content to the PDF
        doc.fontSize(25).text('Monthly Sales Report', { align: 'center' });
        doc.moveDown();
        doc.fontSize(16).text(`Report Date: ${new Date().toLocaleDateString()}`);
        doc.moveDown();
        doc.text('Sales Data:');
        doc.text(`• Total Users: ${metrics.userCount}`);
        doc.text(`• Total Countries: ${metrics.countryCount}`);
        doc.text(`• Total Profit: OMR ${metrics.totalProfit.toLocaleString()}`);
        doc.text(`• Completed Orders: ${metrics.completedOrdersCount}`);
        doc.text(`• Top Brand: ${metrics.topBrand}`);
        doc.text(`• Top Countries: ${metrics.topCountries.join(', ')}`);
        doc.end();

    } catch (error) {
        console.error('Error generating report:', error);
        res.status(500).json({ 
            error: 'Failed to generate report',
            details: error.message
        });
    }
});



// Configure Nodemailer transporter
const transporter = nodemailer.createTransport({
    service: 'gmail', // or another email service
    auth: {
        user: 'Davana.oman@gmail.com', // your email address
        pass: 'rusustnzbcrninaa' // your email password
    }
});

app.post('/orders2', async (req, res) => {
    const { email, cardId, items } = req.body;

    try {
        // Fetch address by email
        const addressQuery = 'SELECT * FROM addresses WHERE email = ?';
        const addressResult = await new Promise((resolve, reject) => {
            db.query(addressQuery, [email], (err, result) => {
                if (err) return reject(err);
                resolve(result[0]);
            });
        });

        if (!addressResult) {
            return res.status(400).json({ error: 'Address not found' });
        }

        const addressId = addressResult.id;

        // Calculate total amount
        const totalAmount = calculateTotal(items);

        // Insert order
        const orderQuery = 'INSERT INTO orders2 (email, address_id, card_id, total_amount) VALUES (?, ?, ?, ?)';
        db.query(orderQuery, [email, addressId, cardId, totalAmount], (err, result) => {
            if (err) {
                console.error('Error creating order:', err);
                return res.status(500).json({ error: 'Error creating order', details: err.message });
            }

            const orderId = result.insertId;

            // Insert order items
            const orderItemsQuery = 'INSERT INTO order_items (order_id, product_id, quantity, price) VALUES ?';
            const orderItemsValues = items.map(item => [orderId, item.productId, item.quantity, item.price]);
            db.query(orderItemsQuery, [orderItemsValues], (err, result) => {
                if (err) {
                    console.error('Error inserting order items:', err);
                    return res.status(500).json({ error: 'Error inserting order items', details: err.message });
                }

                // Update product stock and sales
                items.forEach(item => {
                    const updateProductQuery = 'UPDATE products_en SET Stock = Stock - ?, sale = sale + ? WHERE ID = ?';
                    const updateProductQueryar = 'UPDATE products_ar SET Stock = Stock - ?, sale = sale + ? WHERE ID = ?';
                    db.query(updateProductQuery, [item.quantity, item.quantity, item.productId], (err, result) => {
                        if (err) {
                            console.error('Error updating product stock in EN table:', err);
                            return;
                        }
                    });
                    db.query(updateProductQueryar, [item.quantity, item.quantity, item.productId], (err, result) => {
                        if (err) {
                            console.error('Error updating product stock in Ar table:', err);
                            return;
                        }
                    });
                });

                // Prepare email content with address details
                const addressDetails = `
                    Shipping Address:
                    Name: ${addressResult.name}
                    City: ${addressResult.city}
                    Country: ${addressResult.country}
                    Phone Number: ${addressResult.phone_number}
                    Notes: ${addressResult.notes || 'N/A'}
                `;

                const mailOptions = {
                    from: 'Davana.oman@gmail.com',
                    to: email,
                    subject: 'Your Order Details',
                    text: `
                        Thank you for your order!
                        Your order ID is ${orderId}.
                        Total amount: $${totalAmount}.

                        ${addressDetails}
                    `
                };

                // Send email to user
                transporter.sendMail(mailOptions, function(error, info){
                    if (error) {
                        console.error('Error sending email:', error);
                    } else {
                        console.log('Email sent: ' + info.response);
                    }
                });

                res.json({ message: 'Order created successfully', orderId });
            });
        });
    } catch (error) {
        console.error('Error processing order:', error);
        res.status(500).json({ error: 'Internal Server Error', details: error.message });
    }
});


app.listen(8081, () => {
    console.log('Server is running on http://localhost:8081');
});
