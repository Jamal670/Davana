import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

i18n.use(initReactI18next).init({
  resources: {
    en: {
      translation: {
        // Use This For The Currence 
        OMR : 'OMR',

        // header
        home: "Home",
        about: "About",
        searchPlaceholder: "Search for Products",
        arabic: "Arabic",
        english: "English",
        login: "Log in",
        createAccount: "Create Account",
        myAccount: "MY ACCOUNT",
        orderHistory: "ORDER HISTORY",
        shopByBrands: "SHOP BY BRANDS",
        products: "PRODUCTS",
        cart: "Cart",
        Admin : 'Admin',

        // product info
        quantity: "Quantity",
        stock_status: "5 left in stock",
        add_to_cart: "Add to Cart",
        product_details : "Product Details",
        top_note : "Top Note: Mandarin",
        heart : "Heart: Violet, Patchouli, Iris",
        base: "Base: GAAC Rules Base",
        usage: "Usage: Daily and Evening",
        seasons: "Seasons: Suitable for All Seasons",
        gender : "Gender: Neutral",
        size: "Size: 200 ml",

        // products
        bestSales: "BEST SALES",
        viewAll: "VIEW ALL",

        // items
        wildColt:"WILD COLT",
        wildColtPrice: "12.000 OMR",

        aroqueteCometeSet: "AROQUETE COMETE SET",
        aroqueteCometeSetPrice: "20.000 OMR",

        LadorBakhur: "LADOR BAKHUR",
        LadorBakhurPrice: "17.500 OMR",

        roshn: "ROSHN PERFUME",
        roshnPrice: "12.500 OMR",

        // favorite
        favorite: "My Favorite",
        continue_shopping: "Continue Shopping",

        // cart
        cart_label: "ORDER SUMMARY",
        subtotal_label: "Subtotal",
        subtotal_amount: "44.000 OMR",
        delivery_fee_label: "Delivery Fee",
        delivery_fee_amount: "2.000 OMR",
        delivery_days_label: "Delivery:",
        delivery_days: "3-6 days",
        total_amount_label: "Total Amount",
        total_amount: "46.000 OMR",
        checkout_now: "Checkout Now",

        // Profile
        profile: "Profile",
        username: "Username:", 
        email: "Email:",
        mobile_number: "Mobile Number",
        addressPayment: "Address:",
        password: "Password:",
        password2 : 'Password',
        edit_btn: "EDIT",
        delete_btn: "DELETE ACCOUNT",
        payment: "Payment",
        add_new_card: "+ Add new card",

        edit_profile: "Edit Profile",
        save_btn: "Save",
        cancel_btn: "Cancel",

        edit_card_details: "Edit Card Details",
        card_number: "Card Number:",
        expire_date: "Expire Date : MM/YY",
        cvv: "CVV:",
        name_on_card: "Name On Card:",
        add_new_card_label: "Add New Card",
        delete_lable: "Delete Account",
        delete_text: "Are you sure you want to delete your account?  You will permanently lose your profile.",

        // order history
        order_history_label: "Order History",
        order_id: "Order ID",
        date: "Date",
        amount: "Amount",

        order_id_value: "#25426",
        date_value: "Nov 8th,2023",
        amount_value: "47.500 OMR",

        date_container: "Feb 16,2022 - Feb 20,2022",
        info_card_label: "Payment Info",
        business_name: "Business Name:",
        phone: "Phone:",
        order_info: "Order Info",
        payment_method: "Payment Method:",
        deliver_to: "Deliver to",
        address: "Address: ",
        products: "Products",
        product_name: "Product Name",
        quantity: "Quantity",
        product_name_value: "Lorem Ipsum",

        id: "#6743",

        // Footer 
        footer_text: '2024 DAVANA PERFUME, All Rights Reserved.',
        privacy_policy : 'Privacy Policy',
        terms_conditions : 'Terms & Conditions',


        brands : 'Brands',

        Language : 'Language',
        FavoriteMenu : 'Favorite',
        Account : 'Account',

        Logout : 'Logout',

        FirstName : 'First Name',
        LastName : 'Last Name',
        City : 'City',
        Email : 'Email',
        Country : 'Country',
        countryText : 'Delivery includes: Gulf countries and Yemen only',
        PhoneNumber : 'Phone Number',
        Note : 'Any note for billing',
        Note2 : 'Note: Ensure your email is correct, and check your spam or junk folder if you don’t see the code in your inbox.',
        paymentDetails : 'Save details for next purchases',


        OrUseYourCard : 'Or use your card',
        ContinuePayment : 'Continue Payment',

        VerificationCode : 'Verification Code',
        VerificationText : 'A verification code has been sent to your email. Please enter the code below to continue.',
        VerificationInput  : 'Enter Verification Code',

        Cancel : 'Cancel',
        Submit : 'Submit',
        NotReceive : 'Didn’t receive the code?',
        Resend2 : 'Resend',
        Resend : 'Resend in',
        seconds : 'seconds',

        YourCart : 'Your Cart (2 items)',

        DASHBOARD : 'DASHBOARD',
        ALLPRODUCTS : 'ALL PRODUCTS',
        ORDERLIST : 'ORDER LIST',
        ALLUSERS : 'ALL USERS',
        ALLUSERS2 : 'All Users',

        Weekly : 'Weekly',
        Monthly :' Monthly',
        Yearly : 'Yearly',

        TotalProfit : 'Total Profit', 
        CompletedOrders : 'Completed Orders',
        NumberUsers : 'Number of Users',
        MostCountries : 'Most Countries',
        BestSellers : 'Best Sellers',
        sales : 'sales',

        DownloadTheReport : 'Download The Report',
        Download : 'Download',

        AddProduct : 'Add New Product',
        RemainingProducts : 'Remaining Products',
        SearchByProductName : 'Search By Product Name',

        Description : 'Description',
        BrandName : 'Brand Name',
        StockQuantity : 'Stock Quantity',
        Price : 'Price',

        Note : 'Note',
        ProductGallery : 'Product Gallery',
        ProductText : 'Drop your image here, or browse',
        Allowed : 'jpeg, png are allowed',

        All : 'All',
        Today : 'Today',
        CustomerName : 'Customer Name',

        SearchByOrderId : 'Search By Order Id',

        CustomerInfo : 'Customer Info',

        FullName : 'Full Name',

        TypeSomeNots : 'Type Some Nots',

        OrderReceived : 'Order Received',
        OrderCompleted : 'Order Completed',
        SearchByUserName : 'Search By User Name',

        iD : 'ID',
        address3 : 'Address',

        // About Us Page 
        ABOUTUS : 'ABOUT US',
        AboutUsText1 : 'Welcome to',
        AboutUsText2 : 'the brand that blends elegance and luxury in the world of perfumes. Davana was established to be a symbol of sophistication, bringing together the best perfume manufacturers to cater to all tastes, from distinguished fragrances to elegant designs.',
        Davana : 'DAVANA',

        OurVision : 'Our Vision',
        OurVisionText : 'At Davana, we aim to be the first choice in the world of perfumes by offering a unique sensory experience that makes fragrance a part of each individual&rsquo;s identity. We seek to strengthen the connection between perfume and special moments, making each fragrance a story to be told.',

        OurValues : 'Our Values', 
        OurValuesText : "At Davana, we are committed to providing exceptional quality and excellence in every product, constantly striving to exceed our customers' expectations. We ensure each perfume bottle reflects creativity and authenticity, with a dedication to details that touch the heart and linger in memory.",
        
        ContactUs : 'Contact Us',
        ContactUsText : 'We always look forward to hearing your opinions and feedback, as you are part of our success story. You can reach us via:',

        SocialMedia : 'Social Media',
        SocialMediaLable : 'Follow Us on Social Media',
        SocialMediaText : 'Stay updated with our latest releases and exclusive offers on our official accounts:',
        Instagram : 'Instagram',
        WhatsApp : 'WhatsApp',

        status : 'Status',

        terms_conditions_label: "Terms & Conditions",

        terms_conditions_text: "By accessing or purchasing from our store, you agree to our Terms & Conditions.",

        general: "General",
        general_text: "- These terms apply to all users of the website, including customers and visitors.",

        products_orders: "Products & Orders",
        products_orders_text: "- All product descriptions, images, and prices are subject to change without notice.",

        pricing_payments: "Pricing & Payments",
        pricing_payments_text: "- All prices are quoted in Omani Riyals (OMR) and include applicable taxes unless otherwise stated.",

        shipping_delivery: "Shipping & Delivery",
        shipping_delivery_text: "- Shipping times and costs are outlined on our Shipping Policy page.",

        returns_refunds: "Returns & Refunds",
        returns_refunds_text: "- Items must be returned unused and in their original packaging within 10 Days.",

        intellectual_property: "Intellectual Property",
        intellectual_property_text: "- All content on this website is our property or used with permission.",

        limitation_liability: "Limitation of Liability",
        limitation_liability_text: "- We are not liable for indirect or consequential damages from the use of our website.",

        privacy_policy: "Privacy Policy",
        privacy_policy_text: "- Your use of our website is also governed by our Privacy Policy.",


        privacy_policy_label: "Privacy Policy",
        privacy_policy_text: "At our perfume store, we value your privacy and are committed to protecting your personal data. This privacy policy outlines the types of personal information we collect, how it is used, and how we protect it.",
        information_collection_label: "1. Information Collection",
        information_collection_text: "We collect personal information such as name, email address, and payment details when you make a purchase or create an account.",
        use_of_information_label: "2. Use of Information",
        use_of_information_text: "The personal information we collect is used to process your orders, improve customer service, and provide you with updates about our products and promotions.",
        data_protection_label: "3. Data Protection",
        data_protection_text: "We take the necessary security measures to protect your personal data from unauthorized access, alteration, or disclosure.",
        cookies_label: "4. Cookies",
        cookies_text: "We use cookies to enhance your browsing experience and to personalize your preferences on our website.",
        third_party_disclosure_label: "5. Third-Party Disclosure",
        third_party_disclosure_text: "We do not share your personal data with third parties, except as necessary to process your orders or comply with legal obligations.",
        your_rights_label: "6. Your Rights",
        your_rights_text: "You have the right to access, correct, or delete your personal data at any time by contacting us.",
        changes_to_privacy_policy_label: "7. Changes to Privacy Policy",
        changes_to_privacy_policy_text: "We may update our privacy policy from time to time. Any changes will be posted on this page with an updated date.",



        Signup : 'Sign up',
        YourName : 'Your Name',
        CONTINUE : 'CONTINUE',
        AlreadyAccount : 'Already have an account?',
        EnterEmail : 'Enter your Email',
        PrivacyNotice : 'By continuing, you agree to Conditions of Use and Privacy Notice.',
        DAVANAPerfumes : 'New in DAVANA Perfumes ?',
        CreateAccount : 'Create your account',
      },
    },
    ar: {
      translation: {
        // Use This For The Currence 
        OMR : "ر.ع",

        // header
        home: "الصفحة الرئيسية",
        about: "نبذة عنا",
        searchPlaceholder: "ابحث عن المنتجات",
        arabic: "العربية",
        english: "الإنجليزية",
        login: "تسجيل الدخول",
        createAccount: "إنشاء حساب",
        myAccount: "حسابي",
        orderHistory: "تاريخ الطلبات",
        shopByBrands: "تسوق حسب العلامات التجارية",
        products: "المنتجات",
        cart: "سلة التسوق",
        Admin : 'المدير',

        // profuct info 
        quantity: "الكمية",
        stock_status: "5 متبقية في المخزون",
        add_to_cart: "أضف الى السلة",
        product_details : "بيانات المنتج",
        top_note : "الافتتاحية: الماندرين",
        heart : "القلب: البنفسج، الباتشولي، السوسن",
        base: "القاعدة: خشب الغاياك",
        usage: "وقت الاستخدام : يومي مسائي",
        seasons: "فصول الإستخدام : مناسب لكل الفصول",
        gender : "جنس العطر : محايد",
        size: "حجم العطر : 200 مل",

        // products
        bestSales: "الأكثر مبيعًا",
        viewAll: "عرض الكل",

        // items
        wildColt:"وايلد كولت",
        wildColtPrice: " 12.000 ر.ع",

        aroqueteCometeSet: "مجموعة أورقيت كوميت",
        aroqueteCometeSetPrice: "20.000 ر.ع",

        LadorBakhur: "لادور بخور كلاسيك",
        LadorBakhurPrice: "17.500 ر.ع",

        roshn: "عطر روشن",
        roshnPrice: "12.500 ر.ع",

        // favorite
        favorite: "المفضلة",
        continue_shopping: "مواصلة التسوق",

        // cart
        cart_label: "ملخص الطلب",
        subtotal_label: "المجموع",
        subtotal_amount: "44.000 ر.ع",
        delivery_fee_label: "رسوم التوصيل",
        delivery_fee_amount: "2.000 ر.ع",
        delivery_days_label: "التسليم: ",
        delivery_days: "3-6 أيام",
        total_amount_label: "المبلغ الإجمالي",
        total_amount: "46.000 ر.ع",
        checkout_now: "الدفع الآن",

        // Profile
        profile: "الحساب",
        username: "اسم المستخدم:", 
        email: "البريد الإلكتروني:",
        mobile_number: "رقم الهاتف النقال",
        addressPayment: "العنوان:",
        password: "كلمة المرور:",
        password2 : 'كلمة المرور',
        edit_btn: "تعديل",
        delete_btn: "حذف الحساب",
        payment: "الدفع",
        add_new_card: "+ إضافة بطاقة جديدة",

        edit_profile: "تعديل الحساب",
        save_btn: "حفظ",
        cancel_btn: "إلغاء",

        edit_card_details: "تعديل بيانات البطاقة",
        card_number: "رقم البطاقة:",
        expire_date: "تاريخ الإنتهاء:",
        cvv: "CVV:",
        name_on_card: "حامل البطاقة:",
        delete_lable: "حذف الحساب",
        delete_text: "هل أنت متأكد أنك تريد حذف حسابك؟  سوف تفقد ملف التعريف الخاص بك إلى الأبد.",
        add_new_card_label: "اضف بطاقة جديدة",

        // order history
        order_history_label: "تاريخ الطلب",
        order_id: "رقم الطلب",
        date: "التاريخ",
        amount: "مجموع المبلغ",

        order_id_value: "#25426",
        date_value: "8 نوفمبر 2023",
        amount_value: "47.500 ر.ع",

        date_container: "16 فبراير 2022 - 20 فبراير 2022",
        info_card_label: "بيانات الدفع",
        business_name: "اسم المستخدم:",
        phone: "الهاتف:",
        order_info: "بيانات الطلب",
        payment_method: "طريقة الدفع :",
        deliver_to: "التسليم الى",
        address: "العنوان:",
        products: "المنتجات",
        product_name: "اسم المنتج",
        quantity: "الكمية",
        product_name_value: "Lorem Ipsum",

        id: "6743#",

        // Footer 
        footer_text: '2024 دافانا للعطور، جميع الحقوق محفوظة.',
        privacy_policy : 'سياسة الخصوصية',
        terms_conditions : 'الشروط والأحكام',

        brands : 'العلامات التجارية',

        Language : 'اللغة',
        FavoriteMenu : 'المفضلة',
        Account : 'الحساب الشخصي',

        Logout : 'تسجيل خروج',


        FirstName : 'الإسم الأول',
        LastName : 'الإسم الأخير',
        City : 'المدينة',
        Email : 'البريد الإلكتروني',
        Country : 'الدولة',
        countryText : 'التوصيل يشمل : دول الخليج و اليمن فقط' ,
        PhoneNumber : 'رقم الهاتف',
        Note : 'الملاحضات',
        Note2 : 'ملاحظة: تأكد من صحة بريدك الإلكتروني، وتحقق من مجلد البريد العشوائي أو البريد غير المرغوب فيه إذا كنت لا ترى الرمز في صندوق الوارد الخاص بك.',

        paymentDetails : 'حفظ التفاصيل لعمليات الشراء القادمة',

        OrUseYourCard : ' او استخدم احدى بطاقاتك',
        ContinuePayment : 'اكمل الدفع',

        VerificationCode : 'كود التحقق',
        VerificationText : 'تم إرسال رمز التحقق إلى بريدك الإلكتروني. الرجاء إدخال الرمز أدناه للمتابعة.',
        VerificationInput : 'أدخل رمز التحقق',
        Cancel: 'إلغاء',
        Submit : 'إرسال',

        NotReceive : 'لم تتلق الرمز؟',
        Resend : 'إعادة الإرسال في',
        Resend2 : 'إعادة الإرسال',
        seconds : 'ثانية',

        YourCart : 'سلة التسوق الخاصة بك (2 العناصر)',

        DASHBOARD : 'لوحة التحكم',
        ALLPRODUCTS :'جميع المنتجات',
        ORDERLIST : 'قائمة الطلبات',
        ALLUSERS : 'جميع المستخدمين',

        Weekly : 'اسبوعي',
        Monthly : 'شهري',
        Yearly : 'سنوي',

        TotalProfit : 'إجمالي الربح',
        CompletedOrders : 'الطلبات المكتملة',
        NumberUsers : 'عدد المستخدمين',
        MostCountries : 'الدول الأكثر طلبا',
        BestSellers : 'الأكثر مبيعا',

        sales : 'المبيعات',
        DownloadTheReport : 'تحميل التقرير',
        Download : 'تحميل',

        AddProduct : 'اضافة منتج جديد',

        RemainingProducts : 'المنتجات المتبقية',

        SearchByProductName : 'اسم المنتج',

        Description : 'وصف المنتج',
        BrandName : 'اسم العلامة التجارية',
        StockQuantity : 'الكمية', 
        Price : 'السعر',

        Note : 'ملاحظات',
        ProductGallery : 'معرض الصور',
        ProductText : 'أسقط صورتك هنا، أو تصفح',
        Allowed : 'مسموح بـ jpeg وpng',

        All : 'الكل',
        Today : 'اليوم',
        CustomerName : 'اسم العميل',

        SearchByOrderId : 'البحث برقم المنتج',
        CustomerInfo : 'العميل',
        FullName : 'الاسم الكامل',

        TypeSomeNots : 'اكتب بعض الملاحظات',

        OrderReceived : 'تم إستلام الطلب',
        OrderCompleted : 'مكتمل',

        SearchByUserName : 'ابحث باسم المستخدم',
        address3 : 'العنوان',

        ALLUSERS2 : 'جميع المستخدمين',

        ABOUTUS : 'نبذة عنا',
        AboutUsText1 : 'مرحباً بكم في',
        AboutUsText2 : ' العلامة التجارية التي تجمع بين الأناقة والفخامة في عالم العطور. تأسست دافانا لتكون عنوانًا للرقي، حيث نجمع بين افضل الشركات المصنعة للعطور لتلبي جميع الاذواق، بدءًا من الروائح المتميزة وحتى التصاميم الأنيقة',
        Davana : 'دافانا',
        OurVision : 'رؤيتنا',
        OurVisionText : 'نسعى في دافانا لنكون الخيار الأول في عالم العطور، بتقديم تجربة حسية استثنائية تجعل من العطر جزءاً من هوية كل فرد. نهدف إلى تعزيز الترابط بين العطر واللحظات الخاصة، ليصبح كل عطر قصة تُروى.',
        OurValues : 'قيمنا',
        OurValuesText : 'نلتزم في دافانا بتقديم الجودة الفائقة والتميز في كل منتج، حيث نسعى دائماً لتجاوز توقعات عملائنا. نسعى لأن تكون كل زجاجة عطر تعكس الإبداع والأصالة، وتلتزم بالتفاصيل التي تلامس القلوب وتبقى في الذاكرة.',

        ContactUs : 'تواصل معنا',
        ContactUsText : 'نتطلع دوماً لسماع آرائكم وملاحظاتكم، فأنتم جزء من قصة نجاحنا. يمكنكم التواصل معنا عبر:',

        SocialMedia : 'مواقع التواصل',
        SocialMediaLable : 'تابعونا على وسائل التواصل الاجتماعي',
        SocialMediaText : 'ابقوا على اطلاع بآخر إصداراتنا وعروضنا الحصرية عبر حساباتنا الرسمية:',
        Instagram : 'الانستقرام',
        WhatsApp :'الواتساب',


        status : 'الحالة',

        terms_conditions_label: "الشروط والأحكام",

        terms_conditions_text: "من خلال الوصول إلى متجرنا أو الشراء منه، فإنك توافق على شروطنا وأحكامنا.",

        general: "عام",
        general_text: "- تنطبق هذه الشروط على جميع مستخدمي الموقع، بما في ذلك العملاء والزوار.",

        products_orders: "المنتجات والطلبات",
        products_orders_text: "- جميع أوصاف المنتجات والصور والأسعار عرضة للتغيير دون إشعار.",

        pricing_payments: "التسعير والدفع",
        pricing_payments_text: "- جميع الأسعار بالريال العماني (OMR) وتشمل الضرائب المطبقة ما لم يُذكر خلاف ذلك.",

        shipping_delivery: "الشحن والتوصيل",
        shipping_delivery_text: "- أوقات وأسعار الشحن موضحة في صفحة سياسة الشحن لدينا.",

        returns_refunds: "الإرجاع والاسترداد",
        returns_refunds_text: "- يجب إعادة المنتجات غير مستخدمة وفي عبوتها الأصلية خلال 10 أيام.",

        intellectual_property: "الملكية الفكرية",
        intellectual_property_text: "- جميع المحتويات على هذا الموقع هي ملك لنا أو تُستخدم بإذن.",

        limitation_liability: "تحديد المسؤولية",
        limitation_liability_text: "- نحن غير مسؤولين عن أي أضرار غير مباشرة أو تبعية ناتجة عن استخدام موقعنا.",

        privacy_policy: "سياسة الخصوصية",
        privacy_policy_text: "- يخضع استخدامك لموقعنا أيضًا لسياسة الخصوصية الخاصة بنا.",


        privacy_policy_label: "سياسة الخصوصية",
        privacy_policy_text: "في متجر العطور لدينا، نولي أهمية لخصوصيتك وملتزمون بحماية بياناتك الشخصية. توضح سياسة الخصوصية هذه أنواع المعلومات الشخصية التي نجمعها، وكيفية استخدامها، وكيف نحميها.",
        information_collection_label: "1. جمع المعلومات",
        information_collection_text: "نجمع معلومات شخصية مثل الاسم، عنوان البريد الإلكتروني، وبيانات الدفع عند إجراء عملية شراء أو إنشاء حساب.",
        use_of_information_label: "2. استخدام المعلومات",
        use_of_information_text: "المعلومات الشخصية التي نجمعها تُستخدم لمعالجة طلباتك، تحسين خدمة العملاء، وتزويدك بتحديثات حول منتجاتنا وعروضنا.",
        data_protection_label: "3. حماية البيانات",
        data_protection_text: "نتخذ التدابير الأمنية اللازمة لحماية بياناتك الشخصية من الوصول غير المصرح به أو التغيير أو الإفشاء.",
        cookies_label: "4. الكوكيز",
        cookies_text: "نستخدم الكوكيز لتحسين تجربتك أثناء التصفح ولتخصيص تفضيلاتك على موقعنا.",
        third_party_disclosure_label: "5. الإفصاح لطرف ثالث",
        third_party_disclosure_text: "نحن لا نشارك بياناتك الشخصية مع أطراف ثالثة إلا إذا كان ذلك ضروريًا لمعالجة طلباتك أو للامتثال للالتزامات القانونية.",
        your_rights_label: "6. حقوقك",
        your_rights_text: "لك الحق في الوصول إلى بياناتك الشخصية أو تصحيحها أو حذفها في أي وقت من خلال الاتصال بنا.",
        changes_to_privacy_policy_label: "7. التغييرات في سياسة الخصوصية",
        changes_to_privacy_policy_text: "قد نقوم بتحديث سياسة الخصوصية من وقت لآخر. سيتم نشر أي تغييرات على هذه الصفحة مع تاريخ محدث.",


        Signup : 'إنشاء حساب',
        YourName : 'اسمك',
        CONTINUE : 'استمرار',
        AlreadyAccount : 'هل لديك حساب بالفعل؟',
        EnterEmail : 'أدخل بريدك الإلكتروني',
        PrivacyNotice : 'بالاستمرار، أنت توافق على شروط الاستخدام وإشعار الخصوصية.',
        DAVANAPerfumes : 'جديد في عطور دافانا؟',
        CreateAccount : 'أنشئ حسابك',

      },
      
    },
  },
  lng: "en", // اللغة الافتراضية
  fallbackLng: "en",
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
