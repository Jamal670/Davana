-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Feb 19, 2025 at 07:46 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `davana`
--

-- --------------------------------------------------------

--
-- Table structure for table `about`
--

CREATE TABLE `about` (
  `id` int(11) NOT NULL,
  `about_us` text DEFAULT NULL,
  `our_vision` text DEFAULT NULL,
  `our_values` text DEFAULT NULL,
  `contact_us` text DEFAULT NULL,
  `social_media` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `about`
--

INSERT INTO `about` (`id`, `about_us`, `our_vision`, `our_values`, `contact_us`, `social_media`) VALUES
(1, 'Welcome to DAVANA, the brand that blends elegance and luxury in the world of perfumes. Davana was established to be a symbol of sophistication, bringing together the best perfume manufacturers to cater to all tastes, from distinguished fragrances to elegant designs.', 'At Davana, we aim to be the first choice in the world of perfumes by offering a unique sensory experience that makes fragrance a part of each individual&rsquo;s identity. We seek to strengthen the connection between perfume and special moments, making each fragrance a story to be told.', 'At Davana, we are committed to providing exceptional quality and excellence in every product, constantly striving to exceed our customers\' expectations. We ensure each perfume bottle reflects creativity and authenticity, with a dedication to details that touch the heart and linger in memory.', 'We always look forward to hearing your opinions and feedback, as you are part of our success story. You can reach us via:\nEmail: DAVANA.OM@outlook.com\nPhone: 77416766', 'Stay updated with our latest ');

-- --------------------------------------------------------

--
-- Table structure for table `about_ar`
--

CREATE TABLE `about_ar` (
  `id` int(11) NOT NULL,
  `about_us` text DEFAULT NULL,
  `our_vision` text DEFAULT NULL,
  `our_values` text DEFAULT NULL,
  `contact_us` text DEFAULT NULL,
  `social_media` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `about_ar`
--

INSERT INTO `about_ar` (`id`, `about_us`, `our_vision`, `our_values`, `contact_us`, `social_media`) VALUES
(1, 'مرحبًا بكم في دافانا، العلامة التجارية التي تجمع بين الأناقة والفخامة في عالم العطور. تم تأسيس دافانا لتكون رمزًا للأناقة، حيث تجمع أفضل مصنعي العطور لتلبية جميع الأذواق، من العطور المميزة إلى التصاميم الأنيقة.', 'في دافانا، نهدف إلى أن نكون الخيار الأول في عالم العطور من خلال تقديم تجربة حسية فريدة تجعل العطر جزءًا من هوية كل فرد. نسعى لتعزيز العلاقة بين العطر واللحظات الخاصة، مما يجعل كل عطر قصة تروى.', 'في دافانا، نلتزم بتقديم جودة استثنائية وتميز في كل منتج، مع السعي الدائم لتجاوز توقعات عملائنا. نضمن أن تعكس كل زجاجة عطر الإبداع والأصالة، مع الاهتمام بالتفاصيل التي تلامس القلب وتبقى في الذاكرة.', 'نحن نتطلع دائمًا لسماع آرائكم وملاحظاتكم، حيث أنكم جزء من قصة نجاحنا. يمكنكم التواصل معنا عبر: البريد الإلكتروني: DAVANA.OM@outlook.com الهاتف: 77416766', 'تابعوا آخر أخبارنا');

-- --------------------------------------------------------

--
-- Table structure for table `about_en`
--

CREATE TABLE `about_en` (
  `id` int(11) NOT NULL,
  `about_us` text DEFAULT NULL,
  `our_vision` text DEFAULT NULL,
  `our_values` text DEFAULT NULL,
  `contact_us` text DEFAULT NULL,
  `social_media` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `about_en`
--

INSERT INTO `about_en` (`id`, `about_us`, `our_vision`, `our_values`, `contact_us`, `social_media`) VALUES
(1, 'Welcome to DAVANA, the brand that blends elegance and luxury in the world of perfumes. Davana was established to be a symbol of sophistication, bringing together the best perfume manufacturers to cater to all tastes, from distinguished fragrances to elegant designs.', 'At Davana, we aim to be the first choice in the world of perfumes by offering a unique sensory experience that makes fragrance a part of each individual’s identity. We seek to strengthen the connection between perfume and special moments, making each fragrance a story to be told.', 'At Davana, we are committed to providing exceptional quality and excellence in every product, constantly striving to exceed our customers\' expectations. We ensure each perfume bottle reflects creativity and authenticity, with a dedication to details that touch the heart and linger in memory.', 'We always look forward to hearing your opinions and feedback, as you are part of our success story. You can reach us via: Email: DAVANA.OM@outlook.com Phone: 77416766', 'Stay updated with our latest');

-- --------------------------------------------------------

--
-- Table structure for table `address`
--

CREATE TABLE `address` (
  `id` int(11) NOT NULL,
  `email` varchar(255) NOT NULL,
  `address` varchar(255) NOT NULL,
  `city` varchar(100) NOT NULL,
  `country` varchar(100) NOT NULL,
  `phone` varchar(20) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `addresses`
--

CREATE TABLE `addresses` (
  `id` int(11) NOT NULL,
  `email` varchar(255) NOT NULL,
  `name` varchar(255) DEFAULT NULL,
  `city` varchar(255) DEFAULT NULL,
  `country` varchar(255) DEFAULT NULL,
  `phone_number` varchar(50) DEFAULT NULL,
  `notes` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `brands`
--

CREATE TABLE `brands` (
  `id` int(11) NOT NULL,
  `brandName` varchar(255) NOT NULL,
  `brandNameArabic` varchar(255) NOT NULL,
  `brandLogo` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `brands`
--

INSERT INTO `brands` (`id`, `brandName`, `brandNameArabic`, `brandLogo`) VALUES
(3, 'Asaf', 'Asaf', 'brandLogo_1739732856558.png'),
(5, 'thnyan', 'thnyan', 'brandLogo_1739752707072.png'),
(6, 'laverne', 'laverne', 'brandLogo_1739774873015.png');

-- --------------------------------------------------------

--
-- Table structure for table `card`
--

CREATE TABLE `card` (
  `id` int(11) NOT NULL,
  `email` varchar(255) NOT NULL,
  `card_number` varchar(20) NOT NULL,
  `card_name` varchar(255) NOT NULL,
  `exp_date` varchar(7) NOT NULL,
  `cvv` varchar(4) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `card`
--

INSERT INTO `card` (`id`, `email`, `card_number`, `card_name`, `exp_date`, `cvv`) VALUES
(1, 'waqarfarooq@gmail.com', '', '', '', ''),
(2, 'waqarfarooq899@gmail.com', '123454', 'Waqar', '2025-08', '1234'),
(3, 'waqarfarooq899@gmail.com', '123454123445', 'Waqar', '2025-08', '1234'),
(4, 'waqarfarooq899@gmail.com', '123454123445', 'Waqar', '2025-08', '1234');

-- --------------------------------------------------------

--
-- Table structure for table `cards`
--

CREATE TABLE `cards` (
  `id` int(11) NOT NULL,
  `email` varchar(255) NOT NULL,
  `card_number` varchar(16) NOT NULL,
  `expire_date` date NOT NULL,
  `cvv` varchar(3) NOT NULL,
  `name_on_card` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `cards`
--

INSERT INTO `cards` (`id`, `email`, `card_number`, `expire_date`, `cvv`, `name_on_card`) VALUES
(3, 'waqarfarooq899@gmail.com', '1245664283477545', '2025-02-26', '123', 'Bank Islami'),
(4, 'waqarfarooq899@gmail.com', '1234567890123456', '2025-02-26', '123', 'MCB'),
(5, 'bfast343@gmail.com', '1234567890123123', '2025-02-20', '123', 'Bank');

-- --------------------------------------------------------

--
-- Table structure for table `cart`
--

CREATE TABLE `cart` (
  `ID` int(11) NOT NULL,
  `Email` varchar(255) NOT NULL,
  `ProductID` int(11) NOT NULL,
  `Quantity` int(11) NOT NULL,
  `CreatedAt` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `cart`
--

INSERT INTO `cart` (`ID`, `Email`, `ProductID`, `Quantity`, `CreatedAt`) VALUES
(23, 'waqarfarooq899@gmail.com', 18, 1, '2025-02-17 01:47:01');

-- --------------------------------------------------------

--
-- Table structure for table `cart2`
--

CREATE TABLE `cart2` (
  `id` int(11) NOT NULL,
  `Email` varchar(255) NOT NULL,
  `ProductID` int(11) NOT NULL,
  `Quantity` int(11) DEFAULT 1,
  `AddedAt` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `cart2`
--

INSERT INTO `cart2` (`id`, `Email`, `ProductID`, `Quantity`, `AddedAt`) VALUES
(12, 'waqarfarooq899@gmail.com', 18, 9, '2025-02-17 01:22:08');

-- --------------------------------------------------------

--
-- Table structure for table `categories`
--

CREATE TABLE `categories` (
  `ID` int(11) NOT NULL,
  `Name` varchar(100) NOT NULL,
  `Image` varchar(255) DEFAULT NULL,
  `Image2` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `categories`
--

INSERT INTO `categories` (`ID`, `Name`, `Image`, `Image2`) VALUES
(15, 'asaf', 'image_1737140387220.png', 'images_1737275751697.png'),
(21, 'laverna', 'logos_1737276589850.png', 'images_1737276589855.png'),
(22, 'thnyan', 'logos_1737276652897.png', 'images_1737276652902.png');

-- --------------------------------------------------------

--
-- Table structure for table `favorites`
--

CREATE TABLE `favorites` (
  `ID` int(11) NOT NULL,
  `UserId` int(11) NOT NULL,
  `ProductID` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `invoices`
--

CREATE TABLE `invoices` (
  `ID` int(11) NOT NULL,
  `OrderID` int(11) NOT NULL,
  `ClientData` text DEFAULT NULL,
  `TotalPrice` decimal(10,2) DEFAULT NULL,
  `InvoiceDate` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `order2`
--

CREATE TABLE `order2` (
  `order_id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `address` text NOT NULL,
  `city` varchar(255) NOT NULL,
  `country` varchar(255) NOT NULL,
  `phone` varchar(20) NOT NULL,
  `total_amount` decimal(10,2) NOT NULL,
  `status` varchar(50) NOT NULL,
  `delivery_status` varchar(50) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `order2`
--

INSERT INTO `order2` (`order_id`, `name`, `email`, `address`, `city`, `country`, `phone`, `total_amount`, `status`, `delivery_status`, `created_at`) VALUES
(1, 'Waqar', 'waqarfarooq150@gmail.com', 'Wow', 'GRW', 'Pak', '03180068121', 245.00, 'Paid', 'To Be Delivered', '2025-02-13 14:17:05'),
(2, 'Waqar Farooq', 'waqar@gmail.com', 'wahta shoot', 'gujranwal', 'pakistan', '31800681', 1325.00, 'Paid', 'To Be Delivered', '2025-02-13 17:38:31'),
(3, '', 'waqarfarooq@gmail.com', '', '', '', '', 125.00, 'Paid', 'To Be Delivered', '2025-02-14 06:56:57'),
(4, '', 'waqarfarooq@gmail.com', '', '', '', '', 125.00, 'Paid', 'To Be Delivered', '2025-02-14 07:28:50'),
(5, '', 'waqarfarooq@gmail.com', '', '', '', '', 125.00, 'Paid', 'To Be Delivered', '2025-02-14 07:32:40'),
(6, '', 'waqarfarooq@gmail.com', '', '', '', '', 125.00, 'Paid', 'To Be Delivered', '2025-02-14 08:09:50'),
(7, '', 'waqarfarooq@gmail.com', '', '', '', '', 125.00, 'Paid', 'Delivered Successfully', '2025-02-14 08:13:34'),
(8, '', 'waqarfarooq@gmail.com', '', '', '', '', 125.00, 'Paid', 'Delivered Successfully', '2025-02-14 08:17:32'),
(9, '', 'waqarfarooq@gmail.com', '', '', '', '', 125.00, 'Paid', 'Delivered Successfully', '2025-02-14 08:24:34'),
(10, '', 'waqarfarooq@gmail.com', '', '', '', '', 125.00, 'Paid', 'Delivered Successfully', '2025-02-14 08:24:52');

-- --------------------------------------------------------

--
-- Table structure for table `orders`
--

CREATE TABLE `orders` (
  `ID` int(11) NOT NULL,
  `UserID` int(11) NOT NULL,
  `Date` timestamp NOT NULL DEFAULT current_timestamp(),
  `Status` enum('Pending','Completed','Cancelled') DEFAULT 'Pending',
  `TotalPrice` decimal(10,2) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `order_details`
--

CREATE TABLE `order_details` (
  `ID` int(11) NOT NULL,
  `OrderID` int(11) NOT NULL,
  `ProductID` int(11) NOT NULL,
  `Quantity` int(11) NOT NULL,
  `UnitPrice` decimal(10,2) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `order_items`
--

CREATE TABLE `order_items` (
  `order_item_id` int(11) NOT NULL,
  `order_id` int(11) DEFAULT NULL,
  `product_id` int(11) DEFAULT NULL,
  `quantity` int(11) DEFAULT NULL,
  `price` decimal(10,2) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `order_items`
--

INSERT INTO `order_items` (`order_item_id`, `order_id`, `product_id`, `quantity`, `price`) VALUES
(1, 1, 12, 2, 120.00),
(2, 2, 12, 11, 120.00),
(3, 3, 12, 1, 120.00),
(4, 4, 12, 1, 120.00),
(5, 5, 12, 1, 120.00),
(6, 6, 12, 1, 120.00),
(7, 7, 12, 1, 120.00),
(8, 8, 12, 1, 120.00),
(9, 9, 12, 1, 120.00),
(10, 10, 12, 1, 120.00);

-- --------------------------------------------------------

--
-- Table structure for table `payment_methods`
--

CREATE TABLE `payment_methods` (
  `ID` int(11) NOT NULL,
  `CardName` varchar(50) NOT NULL,
  `UserID` int(11) NOT NULL,
  `CardNumber` varchar(16) NOT NULL,
  `ExpiryDate` date NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `products`
--

CREATE TABLE `products` (
  `ID` int(11) NOT NULL,
  `Name` varchar(100) NOT NULL,
  `Description` text DEFAULT NULL,
  `Price` decimal(10,2) NOT NULL,
  `Stock` int(11) NOT NULL,
  `CategoryID` int(11) DEFAULT NULL,
  `Image` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `products`
--

INSERT INTO `products` (`ID`, `Name`, `Description`, `Price`, `Stock`, `CategoryID`, `Image`) VALUES
(7, 'WILD COLT', 'fragrance: Long-lasting\r\nElegant scent: offering a lasting impression\r\nSubtle: memorable essence', 12.00, 70, 15, 'image_1737140873915.jpeg'),
(8, 'AROQUETE COMSETE SET', 'fragrance: Long-lasting\r\nElegant scent: offering a lasting impression\r\nSubtle: memorable essence', 20.00, 50, NULL, 'image_1737140958756.jpeg');

-- --------------------------------------------------------

--
-- Table structure for table `products_ar`
--

CREATE TABLE `products_ar` (
  `ID` int(11) NOT NULL,
  `Name` varchar(255) NOT NULL,
  `Description` text NOT NULL,
  `Brand` varchar(255) NOT NULL,
  `Price` decimal(10,2) NOT NULL,
  `Stock` int(11) NOT NULL,
  `Note` text DEFAULT NULL,
  `Image` varchar(255) DEFAULT NULL,
  `sale` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `products_ar`
--

INSERT INTO `products_ar` (`ID`, `Name`, `Description`, `Brand`, `Price`, `Stock`, `Note`, `Image`, `sale`) VALUES
(19, 'Wild Colt', 'ايلد كولت هو عطر يجسد روح البراري المتوحشة. بجرأة وقوة، يبدأ العطر بانفجار من البرغموت الطازج والهيل الحار، مما يثير إحساسًا يشبه عدواً جامحًا.', 'Asaf', 2000.00, 10, '', 'image_1739752971585.jpeg', ''),
(20, 'aroquete comete set', ' في قلب العطر، يجتمع الجلد المدخن والمريمية العطرية لخلق جو قوي ورجولي، بينما تترك قاعدة العنبر الدافئ والفيتيفر الأرضي انطباعًا دائمًا من القوة والحرية', 'Asaf', 500.00, 10, '', 'image_1739753083419.jpeg', ''),
(22, 'Roshn Perfume', ' .بلمسة من عود العنبر والصندل، يخلق هذا البخور أجواءً ساحرة من الرقي والهدوء', 'thnyan', 399.00, 6, '', 'image_1739753420327.jpeg', ''),
(23, 'lador bakhur', '\r\nادور بخور هو مزيج فاخر من الراتنجات العطرية والتوابل الغريبة، مصمم ليملأ فضائك بالدفء والأناقة.', 'laverne', 100.00, 5, 'wow', 'image_1739774960002.jpeg', '');

-- --------------------------------------------------------

--
-- Table structure for table `products_en`
--

CREATE TABLE `products_en` (
  `ID` int(11) NOT NULL,
  `Name` varchar(255) NOT NULL,
  `Description` text NOT NULL,
  `Brand` varchar(255) NOT NULL,
  `Price` decimal(10,2) NOT NULL,
  `Stock` int(11) NOT NULL,
  `Note` text DEFAULT NULL,
  `Image` varchar(255) DEFAULT NULL,
  `sale` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `products_en`
--

INSERT INTO `products_en` (`ID`, `Name`, `Description`, `Brand`, `Price`, `Stock`, `Note`, `Image`, `sale`) VALUES
(18, 'Wild Colt', 'Wild Colt is a fragrance that captures the untamed spirit of the open plains. Bold and daring, it opens with a burst of fresh bergamot and spicy cardamom, evoking the thrill of a galloping stallion.', 'Asaf', 2000.00, 10, '', 'image_1739752971565.jpeg', ''),
(19, 'aroquete comete set', 'At its heart, smoky leather and aromatic sage create a rugged, masculine aura, while the base of warm amber and earthy vetiver leaves a lasting impression of strength and freedom.', 'Asaf', 500.00, 10, '', 'image_1739753083387.jpeg', ''),
(21, 'Roshn Perfume', 'Infused with the rich essence of oud, amber, and sandalwood, this bakhur creates a mesmerizing aura of sophistication and tranquility.', 'thnyan', 399.00, 6, '', 'image_1739753420262.jpeg', ''),
(22, 'lador bakhur', 'Lador Bakhur is a luxurious blend of aromatic resins and exotic spices, crafted to fill your space with warmth and elegance.', 'laverne', 100.00, 5, 'Wow', 'image_1739774959965.jpeg', '');

-- --------------------------------------------------------

--
-- Table structure for table `site_info`
--

CREATE TABLE `site_info` (
  `ID` int(11) NOT NULL,
  `AboutText` text DEFAULT NULL,
  `SocialLinks` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `statistics`
--

CREATE TABLE `statistics` (
  `ID` int(11) NOT NULL,
  `Date` date NOT NULL,
  `OrdersCount` int(11) DEFAULT NULL,
  `Revenue` decimal(10,2) DEFAULT NULL,
  `TopProduct` varchar(100) DEFAULT NULL,
  `TopCountry` varchar(50) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `ID` int(11) NOT NULL,
  `Name` varchar(100) NOT NULL,
  `Email` varchar(100) NOT NULL,
  `Phone` varchar(15) DEFAULT NULL,
  `otp` varchar(6) DEFAULT NULL,
  `Password` varchar(255) NOT NULL,
  `Role` enum('Client','Admin') NOT NULL DEFAULT 'Client',
  `Country` varchar(50) DEFAULT NULL,
  `CreatedAt` timestamp NOT NULL DEFAULT current_timestamp(),
  `Address` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`ID`, `Name`, `Email`, `Phone`, `otp`, `Password`, `Role`, `Country`, `CreatedAt`, `Address`) VALUES
(1, 'Admin', 'admin123@gmail.com', '12345', '', 'password', 'Admin', NULL, '2025-02-16 23:18:14', 'OMAN'),
(99, 'Ali Al-Balushi', 'ali.balushi@example.com', '+96890123456', '123456', 'password123', '', 'Oman', '2025-02-17 05:00:00', 'Muscat, Oman'),
(100, 'Fatima Al-Lawati', 'fatima.lawati@example.com', '+96890234567', '654321', 'securepass', 'Admin', 'Oman', '2025-02-17 05:05:00', 'Seeb, Oman'),
(101, 'Hassan Al-Harthy', 'hassan.harthy@example.com', '+96890345678', '789012', 'hassan@123', '', 'Oman', '2025-02-17 05:10:00', 'Salalah, Oman'),
(102, 'Layla Al-Habsi', 'layla.habsi@example.com', '+96890456789', '890123', 'layla@secure', '', 'Oman', '2025-02-17 05:15:00', 'Sohar, Oman'),
(103, 'Ahmed Al-Kindi', 'ahmed.kindi@example.com', '+96890567890', '901234', 'ahmedpass', '', 'Oman', '2025-02-17 05:20:00', 'Nizwa, Oman'),
(104, 'Noura Al-Raisi', 'noura.raisi@example.com', '+96890678901', '567890', 'noura@1234', '', 'Oman', '2025-02-17 05:25:00', 'Sur, Oman'),
(105, 'Salim Al-Busaidi', 'salim.busaidi@example.com', '+96890789012', '456789', 'salimpass', 'Admin', 'Oman', '2025-02-17 05:30:00', 'Ibri, Oman'),
(106, 'Aisha Al-Mandhari', 'aisha.mandhari@example.com', '+96890890123', '345678', 'aishapass', '', 'Oman', '2025-02-17 05:35:00', 'Rustaq, Oman'),
(107, 'Mohammed Al-Shukri', 'mohammed.shukri@example.com', '+96890901234', '234567', 'mohammed@secure', '', 'Oman', '2025-02-17 05:40:00', 'Barka, Oman');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `about`
--
ALTER TABLE `about`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `about_ar`
--
ALTER TABLE `about_ar`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `about_en`
--
ALTER TABLE `about_en`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `address`
--
ALTER TABLE `address`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `addresses`
--
ALTER TABLE `addresses`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `brands`
--
ALTER TABLE `brands`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `card`
--
ALTER TABLE `card`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `cards`
--
ALTER TABLE `cards`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `cart`
--
ALTER TABLE `cart`
  ADD PRIMARY KEY (`ID`);

--
-- Indexes for table `cart2`
--
ALTER TABLE `cart2`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `categories`
--
ALTER TABLE `categories`
  ADD PRIMARY KEY (`ID`);

--
-- Indexes for table `favorites`
--
ALTER TABLE `favorites`
  ADD PRIMARY KEY (`ID`),
  ADD KEY `UserId` (`UserId`),
  ADD KEY `ProductID` (`ProductID`);

--
-- Indexes for table `invoices`
--
ALTER TABLE `invoices`
  ADD PRIMARY KEY (`ID`),
  ADD KEY `OrderID` (`OrderID`);

--
-- Indexes for table `order2`
--
ALTER TABLE `order2`
  ADD PRIMARY KEY (`order_id`);

--
-- Indexes for table `orders`
--
ALTER TABLE `orders`
  ADD PRIMARY KEY (`ID`),
  ADD KEY `UserID` (`UserID`);

--
-- Indexes for table `order_details`
--
ALTER TABLE `order_details`
  ADD PRIMARY KEY (`ID`),
  ADD KEY `OrderID` (`OrderID`),
  ADD KEY `ProductID` (`ProductID`);

--
-- Indexes for table `order_items`
--
ALTER TABLE `order_items`
  ADD PRIMARY KEY (`order_item_id`);

--
-- Indexes for table `payment_methods`
--
ALTER TABLE `payment_methods`
  ADD PRIMARY KEY (`ID`),
  ADD KEY `UserID` (`UserID`);

--
-- Indexes for table `products`
--
ALTER TABLE `products`
  ADD PRIMARY KEY (`ID`),
  ADD KEY `CategoryID` (`CategoryID`);

--
-- Indexes for table `products_ar`
--
ALTER TABLE `products_ar`
  ADD PRIMARY KEY (`ID`);

--
-- Indexes for table `products_en`
--
ALTER TABLE `products_en`
  ADD PRIMARY KEY (`ID`);

--
-- Indexes for table `site_info`
--
ALTER TABLE `site_info`
  ADD PRIMARY KEY (`ID`);

--
-- Indexes for table `statistics`
--
ALTER TABLE `statistics`
  ADD PRIMARY KEY (`ID`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`ID`),
  ADD UNIQUE KEY `Email` (`Email`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `about`
--
ALTER TABLE `about`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `about_ar`
--
ALTER TABLE `about_ar`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `about_en`
--
ALTER TABLE `about_en`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `address`
--
ALTER TABLE `address`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `addresses`
--
ALTER TABLE `addresses`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `brands`
--
ALTER TABLE `brands`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT for table `card`
--
ALTER TABLE `card`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `cards`
--
ALTER TABLE `cards`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `cart`
--
ALTER TABLE `cart`
  MODIFY `ID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=25;

--
-- AUTO_INCREMENT for table `cart2`
--
ALTER TABLE `cart2`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=14;

--
-- AUTO_INCREMENT for table `categories`
--
ALTER TABLE `categories`
  MODIFY `ID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=23;

--
-- AUTO_INCREMENT for table `favorites`
--
ALTER TABLE `favorites`
  MODIFY `ID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=36;

--
-- AUTO_INCREMENT for table `invoices`
--
ALTER TABLE `invoices`
  MODIFY `ID` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `order2`
--
ALTER TABLE `order2`
  MODIFY `order_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT for table `orders`
--
ALTER TABLE `orders`
  MODIFY `ID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=35;

--
-- AUTO_INCREMENT for table `order_details`
--
ALTER TABLE `order_details`
  MODIFY `ID` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `order_items`
--
ALTER TABLE `order_items`
  MODIFY `order_item_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT for table `payment_methods`
--
ALTER TABLE `payment_methods`
  MODIFY `ID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `products`
--
ALTER TABLE `products`
  MODIFY `ID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT for table `products_ar`
--
ALTER TABLE `products_ar`
  MODIFY `ID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=24;

--
-- AUTO_INCREMENT for table `products_en`
--
ALTER TABLE `products_en`
  MODIFY `ID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=23;

--
-- AUTO_INCREMENT for table `site_info`
--
ALTER TABLE `site_info`
  MODIFY `ID` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `statistics`
--
ALTER TABLE `statistics`
  MODIFY `ID` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `ID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=109;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `favorites`
--
ALTER TABLE `favorites`
  ADD CONSTRAINT `favorites_ibfk_1` FOREIGN KEY (`UserId`) REFERENCES `users` (`ID`) ON DELETE CASCADE,
  ADD CONSTRAINT `favorites_ibfk_2` FOREIGN KEY (`ProductID`) REFERENCES `products` (`ID`) ON DELETE CASCADE;

--
-- Constraints for table `invoices`
--
ALTER TABLE `invoices`
  ADD CONSTRAINT `invoices_ibfk_1` FOREIGN KEY (`OrderID`) REFERENCES `orders` (`ID`) ON DELETE CASCADE;

--
-- Constraints for table `orders`
--
ALTER TABLE `orders`
  ADD CONSTRAINT `orders_ibfk_1` FOREIGN KEY (`UserID`) REFERENCES `users` (`ID`) ON DELETE CASCADE;

--
-- Constraints for table `order_details`
--
ALTER TABLE `order_details`
  ADD CONSTRAINT `order_details_ibfk_1` FOREIGN KEY (`OrderID`) REFERENCES `orders` (`ID`) ON DELETE CASCADE,
  ADD CONSTRAINT `order_details_ibfk_2` FOREIGN KEY (`ProductID`) REFERENCES `products` (`ID`) ON DELETE CASCADE;

--
-- Constraints for table `payment_methods`
--
ALTER TABLE `payment_methods`
  ADD CONSTRAINT `payment_methods_ibfk_1` FOREIGN KEY (`UserID`) REFERENCES `users` (`ID`) ON DELETE CASCADE;

--
-- Constraints for table `products`
--
ALTER TABLE `products`
  ADD CONSTRAINT `products_ibfk_1` FOREIGN KEY (`CategoryID`) REFERENCES `categories` (`ID`) ON DELETE SET NULL;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
