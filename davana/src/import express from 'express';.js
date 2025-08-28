import express from 'express';
import mysql from 'mysql';
import nodemailer from 'nodemailer';
import cors from 'cors';
import multer from 'multer'
import path from 'path'
import { log } from 'console';

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('public'))

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'public/images')
    },
    filename: (req, file, cb) => {
        cb(null, file.fieldname + "_" + Date.now() + path.extname(file.originalname))
    }
})

const upload = multer({
    storage: storage
})

// Database connection
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'davana',
});

// Create a Nodemailer transporter
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: 'bfast343@gmail.com',  // Your email
        pass: 'p@k00144',        // App password you shared
    },
});

// Signup endpoint
app.post('/signup', (req, res) => {
    const { name, email, phoneNumber, password } = req.body;
    const otp = Math.floor(100000 + Math.random() * 900000); // 6-digit random number

    // Check if user already exists by name or email
    const checkSQL = 'SELECT * FROM users WHERE Email = ?';
    db.query(checkSQL, [email], (err, result) => {
        if (err) {
            console.error('Database query error:', err); // Log the error
            return res.status(500).json({ message: 'Error checking for duplicates' });
        }

        // If user already exists, return a response
        if (result.length > 0) {
            return res.status(400).json({ message: 'User already exists' });
        }

        // Insert new user into the database
        const sql = 'INSERT INTO users (`Name`, `Email`, `Phone`, `otp`, `Password`, `Role`, `CreatedAt`) VALUES (?, ?, ?, ?, ?, ?, NOW())';
        const values = [name, email, phoneNumber, otp, password, 'client'];

        db.query(sql, values, (err, result) => {
            if (err) {
                console.error('Error inserting user:', err); // Log the error
                return res.status(500).json({ message: 'Error inserting User' });
            }

            // Successfully inserted user
            res.status(201).json({ message: 'User created successfully' });
        });
    });
});


// Verification endpoint
app.post('/verify-email', (req, res) => {
    const { email, code } = req.body;

    console.log(`Received verification request for email: ${email} with code: ${code}`); // Log email and code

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

        console.log(`OTP verified successfully for email: ${email}`); // Log success message

        // Update user to mark email as verified and reset OTP (you can also add an `isVerified` column)
        const updateQuery = "UPDATE users SET otp = '' where email = ?";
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

//login
app.put('/login', (req, res) => {
    const { email } = req.body; // Get email and password from request body
    const otp = Math.floor(100000 + Math.random() * 900000); // 6-digit random number
    console.log(email, otp,);

    const checkSQL = "UPDATE `users` SET otp = ? WHERE email = ?";
    db.query(checkSQL, [otp, email], (err, result) => {
        if (err) {
            console.error('Database query error:', err); // Log the error
            return res.status(500).json({ message: 'Error updating OTP' });
        }

        // If no rows were updated, user doesn't exist
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'User not found' });
        }

        // Send OTP email
        const mailOptions = {
            from: 'bfast343@gmail.com',
            to: email,
            subject: 'Your Email Verification Code',
            text: `Your verification code is ${otp}. Please enter this code to verify your email.`,
        };

        transporter.sendMail(mailOptions, (emailErr, info) => {
            if (emailErr) {
                console.error('Error sending email:', emailErr);
                return res.status(500).json({ message: 'Error sending email' });
            }
            console.log('Email sent:', info.response);
            res.status(200).json({ message: 'Verification email sent!' });
        });
    });
});




// API endpoint to fetch orders
app.get('/admin-dashboard', (req, res) => {
    const query = `SELECT ID, UserID, Date, Status, TotalPrice FROM orders`;
    db.query(query, (err, results) => {
        if (err) {
            console.error('Error fetching orders:', err);
            return res.status(500).json({ message: 'Server error' });
        }
        res.status(200).json(results);
    });
});

// API route to fetch users
app.get('/admin-dashboards', (req, res) => {
    const query = "SELECT ID, Name, Email, Phone, Country FROM users WHERE role = 'client'";
    db.query(query, (err, results) => {
        if (err) {
            console.log(err);
            res.status(500).send('Error fetching users');
        } else {
            res.json(results);
        }
    });
});

// Dashboard admin side user delete
app.delete('/admin-dashboards-delete/:id', (req, res) => {
    const userId = req.params.id;  // Use userId to retrieve the ID from the URL params

    console.log(userId);

    // SQL query to delete the user by ID
    const query = 'DELETE FROM users WHERE ID = ?';
    const values = [userId];

    // Correctly use the query with the values array
    db.query(query, values, (err, result) => {
        if (err) {
            return res.status(500).json({ message: "Error deleting user" });
        }
        return res.status(200).json({ message: "User deleted successfully", result });
    });
});

// Route to handle file upload and product addition
app.post('/upload', upload.single('image'), (req, res) => {
    const { productName, description, price, stockQuantity, categoryName } = req.body;
    const image = req.file.filename;
    console.log(productName, description, price, stockQuantity, categoryName, image);


    // Check if category exists
    const categoryQuery = 'SELECT ID FROM categories WHERE Name = ?';
    db.query(categoryQuery, [categoryName], (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).send('Error checking category.');
        }

        if (results.length === 0) {
            return res.status(400).send('No relevant category found.');
        }

        const categoryID = results[0].ID;

        // Insert product into the products table
        const productQuery = `
            INSERT INTO products (Name, Description, Price, Stock, CategoryID, Image)
            VALUES (?, ?, ?, ?, ?, ?)
        `;
        db.query(
            productQuery,
            [productName, description, price, stockQuantity, categoryID, image],
            (err, result) => {
                if (err) {
                    console.error(err);
                    return res.status(500).send('Error inserting product.');
                }

                res.status(200).send({ status: 'Success', productID: result.insertId });
            }
        );
    });
});

app.get('/allproduct', (req, res) => {
    const sql = 'SELECT * FROM `products`'
    db.query(sql, (err, result) => {
        if (err) return res.json({ Message: "Error" })
        return res.json(result)
    })
})

// Upload image and add category
app.post('/add-category', upload.fields([
    { name: 'logos', maxCount: 1 },   // Limit logos to 1 file
    { name: 'images', maxCount: 10 }  // Limit images to 10 files
]), (req, res) => {
    const { categoryName } = req.body;
    const logos = req.files['logos']; // Access logos field
    const images = req.files['images']; // Access images field

    // Check for logo and images
    if (!logos || logos.length === 0 || !images || images.length === 0) {
        return res.status(400).json({ message: 'Please upload both a logo and at least one image.' });
    }

    // Extract filenames
    const logoFileNames = logos.map(file => file.filename).join(',');
    const imageFileNames = images.map(file => file.filename).join(',');

    // Insert category into database
    const sql = 'INSERT INTO categories (`Name`, `Image`, `Image2`) VALUES (?, ?, ?)';
    db.query(sql, [categoryName, logoFileNames, imageFileNames], (err, result) => {
        if (err) {
            console.error('Error inserting category:', err);
            return res.status(500).json({ message: 'Error adding category.' });
        }
        res.status(200).json({ message: 'Category added successfully!' });
    });
});



// Fetch all categories with names and images
app.get('/categories', (req, res) => {
    const sql = 'SELECT * FROM categories';
    db.query(sql, (err, results) => {
        if (err) {
            console.error('Error fetching categories:', err);
            return res.status(500).json({ message: 'Error fetching categories.' });
        }
        res.status(200).json(results);
    });
});

// API endpoint to calculate total profit
app.get('/calPriceTaskComp', (req, res) => {
    const query = `
      SELECT SUM(o.TotalPrice) AS totalProfit
      FROM orders o
      WHERE o.Status = 'Completed';
    `;
    db.query(query, (err, result) => {
        if (err) {
            res.status(500).send('Error fetching total profit');
            return;
        }
        res.json(result[0].totalProfit);
    });
});

// API endpoint to get completed task count
app.get('/taskCompCount', (req, res) => {
    const query = `
      SELECT COUNT(*) AS completedTasks
      FROM orders
      WHERE Status = 'Completed';
    `;
    db.query(query, (err, result) => {
        if (err) {
            res.status(500).send('Error fetching completed tasks count');
            return;
        }
        res.json(result[0].completedTasks);
    });
});

// API endpoint to get user count
app.get('/countUser', (req, res) => {
    const query = 'SELECT COUNT(*) AS userCount FROM users';
    db.query(query, (err, result) => {
        if (err) {
            res.status(500).send('Error fetching user count');
            return;
        }
        res.json(result[0].userCount);
    });
});

// GET user data
app.get('/users/:userId', (req, res) => {
    const userId = req.params.userId;
    console.log(`Fetching user data for ID: ${userId}`);

    const query = 'SELECT * FROM users WHERE ID = ?';
    db.query(query, [userId], (err, results) => {
        if (err) {
            console.error('Database query failed:', err);
            return res.status(500).json({ error: 'Failed to load user data' });
        }
        if (results.length === 0) {
            return res.status(404).json({ error: 'User not found' });
        }
        return res.status(200).json(results[0]);
    });
});

// PUT update user data
app.put('/users/:userId', (req, res) => {
    const userId = req.params.userId;
    const { username, phoneNumber, email, password } = req.body;

    const query = `
      UPDATE users
      SET Name = ?, Phone = ?, Password = ?
      WHERE ID = ?
    `;

    db.query(query, [username, phoneNumber, password, userId], (err, results) => {
        if (err) {
            return res.status(500).json({ error: 'Failed to update user data' });
        }
        return res.json({ message: 'User data updated successfully' });
    });
});

// DELETE user account
app.delete('/users/:userId', (req, res) => {
    const userId = req.params.userId;

    const query = 'DELETE FROM users WHERE ID = ?';
    db.query(query, [userId], (err, results) => {
        if (err) {
            return res.status(500).json({ error: 'Failed to delete account' });
        }
        return res.json({ message: 'Account deleted successfully' });
    });
});


// Modify existing API to include sales and remaining stock
app.get('/allproduct', (req, res) => {
    const sql = `SELECT p.ID, p.Name, p.Description, p.Price, p.Stock, p.Image,
                 COALESCE(SUM(o.Quantity), 0) AS Sales
                 FROM products p
                 LEFT JOIN orders o ON p.ID = o.ProductID
                 GROUP BY p.ID`;
    
    db.query(sql, (err, result) => {
        if (err) {
            console.error("Error fetching products:", err);
            return res.status(500).json({ message: "Error" });
        }
        return res.json(result);
    });
});

// API for product search
app.get('/search-products', (req, res) => {
    const { query } = req.query;
    if (!query) {
        return res.status(400).json({ message: "Search query is required" });
    }
    
    const sql = `SELECT ID, Name, Description, Price, Stock, Image FROM products WHERE Name LIKE ?`;
    const searchValue = `%${query}%`;
    
    db.query(sql, [searchValue], (err, result) => {
        if (err) {
            console.error("Error searching products:", err);
            return res.status(500).json({ message: "Search failed" });
        }
        return res.json(result);
    });
});


app.get("/product/:id", (req, res) => {
    const productId = req.params.id;

    const query = "SELECT * FROM products WHERE ID = ?";
    db.query(query, [productId], (err, result) => {
        if (err) {
            console.error("Error fetching product:", err);
            res.status(500).json({ message: "Failed to fetch product." });
        } else if (result.length === 0) {
            res.status(404).json({ message: "Product not found." });
        } else {
            res.json(result);
        }
    });
});

// Get cart items route
app.get("/getCartItems", (req, res) => {
    const userId = req.query.userId; // Use query parameters for GET request

    const query = `
        SELECT 
            cart.ID, 
            cart.Quantity, 
            products.Name, 
            products.Price, 
            products.Image 
        FROM cart 
        JOIN products ON cart.ProductID = products.ID 
        WHERE cart.UserID = ?`;

    db.query(query, [userId], (err, result) => {
        if (err) {
            console.error("Error fetching cart items:", err);
            res.status(500).json({ message: "Failed to fetch cart items." });
        } else {
            res.json(result);
        }
    });
});


// Endpoint to fetch user ID based on email
app.post('/get-user-id', (req, res) => {
    const { email } = req.body;

    if (!email) {
        return res.status(400).send({ message: 'Email is required' });
    }

    const query = 'SELECT ID FROM users WHERE Email = ?';
    db.query(query, [email], (err, results) => {
        if (err) {
            console.error('Database error:', err);
            return res.status(500).send({ message: 'Internal server error' });
        }

        if (results.length > 0) {
            res.status(200).send({ ID: results[0].ID }); // Send 'ID' in the response
        } else {
            res.status(404).send({ message: 'User not found' });
        }
    });
});

app.post('/cart', (req, res) => {
    const { ProductID, Quantity, Price, UserId } = req.body;
  
    // Validate all required fields
    if (!ProductID || !Quantity || !Price || !UserId) {
      return res.status(400).json({ message: "Invalid data. Please provide all required fields." });
    }
  
    // Optional: Check if the item already exists in the cart
    const checkQuery = "SELECT * FROM cart WHERE UserId = ? AND ProductID = ?";
    db.query(checkQuery, [UserId, ProductID], (checkErr, checkResult) => {
      if (checkErr) {
        console.error("Error checking cart:", checkErr);
        return res.status(500).json({ message: "An error occurred while checking the cart." });
      }
  
      if (checkResult.length > 0) {
        return res.status(409).json({ message: "Item already exists in the cart." });
      }
  
      // Insert the new item into the cart
      const insertQuery = "INSERT INTO cart (UserId, ProductID, Quantity, Price) VALUES (?, ?, ?, ?)";
      db.query(insertQuery, [UserId, ProductID, Quantity, Price], (insertErr) => {
        if (insertErr) {
          console.error("Error adding to cart:", insertErr);
          return res.status(500).json({ message: "Failed to add to cart." });
        }
        res.status(201).json({ message: "Item added to cart successfully." });
      });
    });
  });
  

app.post('/favorites', (req, res) => {
    const { userId, productId } = req.body;

    if (!userId || !productId) {
        return res.status(400).json({ message: "User ID and Product ID are required." });
    }

    const checkQuery = "SELECT * FROM favorites WHERE UserId = ? AND ProductID = ?";
    db.query(checkQuery, [userId, productId], (checkErr, checkResult) => {
        if (checkErr) {
            console.error("Error checking favorites:", checkErr);
            return res.status(500).json({ message: "An error occurred while checking favorites." });
        }

        if (checkResult.length > 0) {
            return res.status(409).json({ message: "Item already exists in favorites." });
        }

        const insertQuery = "INSERT INTO favorites (UserId, ProductID) VALUES (?, ?)";
        db.query(insertQuery, [userId, productId], (insertErr) => {
            if (insertErr) {
                console.error("Error adding to favorites:", insertErr);
                return res.status(500).json({ message: "Failed to add to favorites." });
            }
            res.status(201).json({ message: "Item added to favorites successfully." });
        });
    });
});



// Add a product to the favorites
app.post('/add', (req, res) => {
    const { userId, productId } = req.body;

    if (!userId || !productId) {
        return res.status(400).json({ message: "Invalid data" });
    }

    const query = "INSERT INTO favorites (UserId, ProductID) VALUES (?, ?)";
    db.query(query, [userId, productId], (err, result) => {
        if (err) {
            console.error("Error adding to favorites:", err);
            return res.status(500).json({ message: "Failed to add to favorites" });
        }
        res.status(200).json({ message: "Item added to favorites successfully" });
    });
});

// Get all favorites for a user
app.get('/:userId', (req, res) => {
    const userId = req.params.userId;

    const query = "SELECT p.* FROM products p JOIN favorites f ON p.ID = f.ProductID WHERE f.UserId = ?";
    db.query(query, [userId], (err, result) => {
        if (err) {
            console.error("Error fetching favorites:", err);
            return res.status(500).json({ message: "Failed to fetch favorites" });
        }
        res.status(200).json(result);
    });
});

// Remove a product from favorites
app.delete('/remove', (req, res) => {
    const { userId, productId } = req.body;

    if (!userId || !productId) {
        return res.status(400).json({ message: "Invalid data" });
    }

    const query = "DELETE FROM favorites WHERE UserId = ? AND ProductID = ?";
    db.query(query, [userId, productId], (err, result) => {
        if (err) {
            console.error("Error removing from favorites:", err);
            return res.status(500).json({ message: "Failed to remove from favorites" });
        }
        res.status(200).json({ message: "Item removed from favorites" });
    });
});

app.get('/getfavoritesitem/:userId', (req, res) => {
    const userId = req.params.userId; // Use `req.params` to fetch the userId from the route

    const sql = 'SELECT products.ID, products.Name, products.Description, products.Price, products.Stock, products.Image FROM products JOIN favorites ON products.ID = favorites.ProductID JOIN users ON users.ID = favorites.UserID where favorites.UserId = ?';
    db.query(sql, [userId], (err, result) => {
        if (err) {
            console.error("Error getting items from favorites:", err);
            return res.status(500).json({ message: "Failed to fetch items from favorites" });
        }
        res.status(200).json(result); // Send the result directly as JSON
    });
});

// Remove favorite item route
app.delete('/favorites/remove', (req, res) => {
    const { userId, productId } = req.body;

    if (!userId || !productId) {
        return res.status(400).json({ message: 'User ID and Product ID are required.' });
    }

    const query = 'DELETE FROM favorites WHERE UserId = ? AND ProductID = ?';

    db.query(query, [userId, productId], (err, result) => {
        if (err) {
            console.error('Error removing favorite item:', err);
            return res.status(500).json({ message: 'Failed to remove favorite item.' });
        }

        if (result.affectedRows > 0) {
            res.status(200).json({ message: 'Item removed from favorites successfully.' });
        } else {
            res.status(404).json({ message: 'Favorite item not found.' });
        }
    });
});

app.delete('/CartItems/remove', (req, res) => {
    const { userId, cartId } = req.body;

    if (!userId || !cartId) {
        return res.status(400).json({ message: 'User ID and cart ID are required.' });
    }

    const query = 'DELETE FROM `cart` WHERE ID = ? AND UserID = ?';

    db.query(query, [cartId, userId], (err, result) => {
        if (err) {
            console.error('Error removing cart item:', err);
            return res.status(500).json({ message: 'Failed to remove cart item.' });
        }

        if (result.affectedRows > 0) {
            res.status(200).json({ message: 'Item removed from cart successfully.' });
        } else {
            res.status(404).json({ message: 'Cart item not found.' });
        }
    });
});
// profile edit
app.get('/user-profile/:email', (req, res) => {
    const userEmail = req.params.email;
    const query = 'SELECT Name, Email, Phone, Address FROM users WHERE Email = ?';
    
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

// Update user details
app.put('/update-profile/:email', (req, res) => {
    const userEmail = req.params.email;
    const { username, phoneNumber, address, password } = req.body;
    
    const query = `UPDATE users SET Name = ?, Phone = ?, Address = ?, Password = ? WHERE Email = ?`;
    
    db.query(query, [username, phoneNumber, address, password, userEmail], (err, results) => {
        if (err) {
            return res.status(500).json({ message: 'Error updating profile' });
        }
        res.status(200).json({ message: 'Profile updated successfully' });
    });
});

// Fetch user's saved cards
app.get('/user-cards/:email', (req, res) => {
    const userEmail = req.params.email;
    const query = 'SELECT ID, CardNumber, ExpiryDate, CVV, NameOnCard FROM cards WHERE UserEmail = ?';
    
    db.query(query, [userEmail], (err, results) => {
        if (err) {
            console.error('Database error:', err);
            return res.status(500).json({ message: 'Error fetching cards' });
        }
        res.status(200).json(results);
    });
});

// Add a new card
app.post('/add-card', (req, res) => {
    const {  cardNumber, expiryDate, email,cvv, nameOnCard } = req.body;
    
    const query = 'INSERT INTO `cards` (`card_number`, `date`, `email`, `cvv`, `name`) VALUES (?, ?, ?, ?, ?)';
    
    db.query(query, [ cardNumber, expiryDate, email,cvv, nameOnCard], (err, result) => {
        if (err) {
            console.error('Database error:', err);
            return res.status(500).json({ message: 'Error adding card' });
        }
        res.status(201).json({ message: 'Card added successfully' });
    });
});

// Edit a card
app.put('/edit-card/:id', (req, res) => {
    const cardId = req.params.id;
    const {  cardNumber, expiryDate, email,cvv, nameOnCard } = req.body;
    
    const query = 'UPDATE cards SET card_number=?,date=?,cvv=?,name=? WHERE email=?';
    
    db.query(query, [ cardNumber, expiryDate, email,cvv, nameOnCard], (err, result) => {
        if (err) {
            console.error('Database error:', err);
            return res.status(500).json({ message: 'Error updating card details' });
        }
        res.status(200).json({ message: 'Card updated successfully' });
    });
});

// Delete a card
app.delete('/delete-card/:id', (req, res) => {
    const cardId = req.params.id;
    
    const query = 'DELETE FROM cards WHERE ID = ?';
    
    db.query(query, [cardId], (err, result) => {
        if (err) {
            console.error('Database error:', err);
            return res.status(500).json({ message: 'Error deleting card' });
        }
        res.status(200).json({ message: 'Card deleted successfully' });
    });
});

app.post('/add-product-en', upload.single('image'), (req, res) => {
    const { productNameEn, descriptionEn, brandNameEn, price, stockQuantity, noteEn } = req.body;
    const image = req.file ? req.file.filename : null;

    if (!productNameEn || !descriptionEn || !brandNameEn || !price || !stockQuantity) {
        return res.status(400).json({ message: " English All fields are required" });
    }

    const sqlEn = `INSERT INTO products_en (Name, Description, Brand, Price, Stock, Note, Image) VALUES (?, ?, ?, ?, ?, ?, ?)`;

    db.query(sqlEn, [productNameEn, descriptionEn, brandNameEn, price, stockQuantity, noteEn, image], (err, resultEn) => {
        if (err) {
            console.error("Error inserting English product:", err);
            return res.status(500).json({ message: "Error inserting English product." });
        }

        // Send back the English product ID for use in inserting the Arabic product
        res.status(200).json({ message: "English product added successfully!", productId: resultEn.insertId });
    });
});

//arabic

app.post('/add-product-ar', upload.single('image'), (req, res) => {
    const { productNameAr, descriptionAr, brandNameAr, price, stockQuantity, noteAr } = req.body;
    const image = req.file ? req.file.filename : null;

    if (!productNameAr || !descriptionAr || !brandNameAr || !price || !stockQuantity) {
        return res.status(400).json({ message: "All Arabic fields are required." });
    }

    const sqlAr = `INSERT INTO products_ar (Name, Description, Brand, Price, Stock, Note, Image) VALUES (?, ?, ?, ?, ?, ?, ?)`;

    db.query(sqlAr, [productNameAr, descriptionAr, brandNameAr, price, stockQuantity, noteAr, image], (err) => {
        if (err) {
            console.error("Error inserting Arabic product:", err);
            return res.status(500).json({ message: "Error inserting Arabic product." });
        }

        res.status(200).json({ message: "Arabic product added successfully!" });
    });
});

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


// Start the server
app.listen(8081, () => {
    console.log('Server is running on http://localhost:8081');

});
