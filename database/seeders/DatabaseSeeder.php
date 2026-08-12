<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Category;
use App\Models\Product;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Transaction;
use App\Models\Banner;
use App\Models\Review;
use App\Models\Notification;
use App\Models\Setting;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use App\Models\Role;
use App\Models\Permission;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // 1. Roles and Permissions
        $superAdminRole = Role::firstOrCreate(['name' => 'Super Admin']);
        $managerRole = Role::firstOrCreate(['name' => 'Manager']);
        $customerRole = Role::firstOrCreate(['name' => 'Customer']);

        $permissionNames = [
            'manage products', 'manage categories', 'manage orders', 'manage customers',
            'manage banners', 'manage settings', 'manage reviews', 'manage roles',
            'manage contact messages', 'view analytics',
        ];
        $permissions = collect($permissionNames)->mapWithKeys(function ($name) {
            return [$name => Permission::firstOrCreate(['name' => $name, 'guard_name' => 'web'])];
        });

        $superAdminRole->syncPermissions($permissions->values());
        $managerRole->syncPermissions($permissions->except(['manage roles'])->values());

        // 2. Default Users
        $adminUser = User::firstOrCreate([
            'email' => 'admin@alhakeembookstore.com',
        ], [
            'name' => 'Alhakeem Admin',
            'password' => Hash::make('password'),
            'email_verified_at' => now(),
        ]);
        $adminUser->assignRole($superAdminRole);

        $customerUser = User::firstOrCreate([
            'email' => 'customer@example.com',
        ], [
            'name' => 'Aisha Abubakar',
            'password' => Hash::make('password'),
            'email_verified_at' => now(),
        ]);
        $customerUser->assignRole($customerRole);

        // 3. Seed Store Settings & Social Handles
        $settings = [
            'social_facebook' => 'https://facebook.com/alhakeembooks',
            'social_instagram' => 'https://instagram.com/alhakeembooks',
            'footer_phone' => '0708 450 0216',
            'footer_email' => 'hello@alhakeembookstore.com',
            'footer_address' => 'Bama Road, beside Hadiza and Sadiq Filling Station, Maiduguri, Borno State, Nigeria',
            'footer_about' => 'Discover authentic books, Islamic literature, stationery, and reading accessories that inspire curiosity and lifelong learning.',
            'footer_copyright' => '© 2026 Alhakeem Book Store. All Rights Reserved.',
            'footer_powered_by' => 'Powered by ahmadintech'
        ];

        foreach ($settings as $key => $val) {
            Setting::updateOrCreate(['key' => $key], ['value' => $val]);
        }

        // 4. Run Books & Accessories Seeder
        $this->call(BooksAndStationerySeeder::class);

        // 5. Create sample order & review using seeded books
        $sampleBook = Product::first();
        if ($sampleBook) {
            $order = Order::firstOrCreate(['user_id' => $customerUser->id], [
                'total_amount' => $sampleBook->price,
                'status' => 'Completed'
            ]);

            OrderItem::firstOrCreate(['order_id' => $order->id, 'product_id' => $sampleBook->id], [
                'quantity' => 1,
                'price' => $sampleBook->price
            ]);

            Transaction::firstOrCreate(['order_id' => $order->id], [
                'amount' => $sampleBook->price,
                'payment_method' => 'Debit Card',
                'status' => 'Success'
            ]);

            Review::firstOrCreate(['product_id' => $sampleBook->id, 'user_id' => $customerUser->id], [
                'rating' => 5,
                'comment' => 'Excellent book quality! Fast delivery and authentic publication.',
                'status' => 'Published'
            ]);
        }

        // 6. Seed Hero & Promotional Banners
        $banners = [
            [
                'title' => 'New Releases 2026',
                'image_path' => 'https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=2024&auto=format&fit=crop',
                'position' => 'Hero Main',
                'status' => 'Active',
            ],
            [
                'title' => 'Islamic Literature & Quran',
                'image_path' => 'https://images.unsplash.com/photo-1609599006353-e629aaabfeae?q=80&w=2074&auto=format&fit=crop',
                'position' => 'Hero Main',
                'status' => 'Active',
            ],
            [
                'title' => 'Bestselling African Literature',
                'image_path' => 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=1974&auto=format&fit=crop',
                'position' => 'Hero Side Top',
                'status' => 'Active',
            ],
            [
                'title' => 'Reading Accessories & Rehal',
                'image_path' => 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?q=80&w=2070&auto=format&fit=crop',
                'position' => 'Hero Side Bottom',
                'status' => 'Active',
            ],
            [
                'title' => 'Stationery & School Essentials',
                'image_path' => 'https://images.unsplash.com/photo-1568205612837-017257d2310a?q=80&w=2070&auto=format&fit=crop',
                'position' => 'Shop Aside',
                'status' => 'Active',
            ],
            [
                'title' => 'New Titles Arriving Every Week',
                'image_path' => 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?q=80&w=1600&auto=format&fit=crop',
                'position' => 'Shop Full',
                'status' => 'Active',
            ],
        ];

        foreach ($banners as $banner) {
            Banner::firstOrCreate(['title' => $banner['title']], $banner);
        }

        // 7. Initial Settings
        $defaultSettings = [
            'store_name' => 'Alhakeem Bookstore',
            'store_email' => 'hello@alhakeembookstore.com',
            'store_phone' => '0708 450 0216',
            'store_address' => 'Bama Road, beside Hadiza and Sadiq Filling Station, Maiduguri, Borno State',
            'social_facebook' => 'https://facebook.com/alhakeembooks',
            'social_instagram' => 'https://instagram.com/alhakeembooks',
            'social_twitter' => 'https://twitter.com/alhakeembooks',
            'social_whatsapp' => 'https://wa.me/2347084500216',
            'social_linkedin' => 'https://linkedin.com/company/alhakeembooks',
            'social_youtube' => 'https://youtube.com/@alhakeembooks',
            'cookie_banner_enabled' => 'true',
            'cookie_banner_title' => 'We value your privacy',
            'cookie_banner_message' => 'We use cookies to enhance your browsing experience, deliver personalized book recommendations, and analyze site traffic.',
            'privacy_policy_content' => "At Alhakeem Bookstore, accessible from Maiduguri and online, one of our main priorities is the privacy of our visitors. This Privacy Policy document contains types of information that is collected and recorded by Alhakeem Bookstore and how we use it.\n\n### Information Collection and Use\nFor a better experience while using our Service, we may require you to provide us with certain personally identifiable information, including but not limited to your name, phone number, shipping address, and email address.\n\n### Order Processing & Security\nYour personal data is strictly used to fulfill book orders, process shipping logistics across Nigeria, and communicate order tracking updates. We do not sell or trade your data to third parties.",
            'terms_service_content' => "Welcome to Alhakeem Bookstore! These terms and conditions outline the rules and regulations for the use of Alhakeem Bookstore's Website and Retail Services in Maiduguri, Borno State.\n\n### 1. Product Authenticity\nAll books, Holy Quran editions, Islamic literature, and stationery products sold at Alhakeem Bookstore are guaranteed 100% genuine and sourced directly from verified publishers.\n\n### 2. Purchases & Pricing\nPrices are quoted in Nigerian Naira (NGN). We reserve the right to revise pricing or rectify typographical errors on catalog items.",
            'return_policy_content' => "At Alhakeem Bookstore, customer satisfaction is our top priority. We offer a hassle-free 14-day return and exchange policy for books and stationery.\n\n### Return Eligibility\n- Items must be unused, in original condition with undamaged binding and packaging.\n- Defective, misprinted, or damaged books received upon delivery are eligible for immediate replacement at zero extra cost.\n\n### Refund Process\nOnce inspected, eligible refunds will be issued within 3-5 business days via bank transfer or original payment method.",
            'cookie_policy_content' => "This is the Cookie Policy for Alhakeem Bookstore. Cookies are small text files stored on your device when you visit our website.\n\n### How We Use Cookies\nWe use cookies to keep track of your shopping cart items, preserve your logged-in session, remember wishlist preferences, and collect anonymous traffic statistics to optimize store performance.",

            // About page
            'about_hero_title' => 'Our Story',
            'about_hero_subtitle' => 'Nurturing minds through books, knowledge, and quality stationery.',
            'about_who_we_are_1' => 'Founded with a passion for reading and learning in Maiduguri, Alhakeem Book Store has grown into a leading destination for book lovers, students, and educators. We believe that books have the power to shape minds and change lives.',
            'about_who_we_are_2' => "Our curated collection spans Islamic literature, fiction, non-fiction, children's books, and everyday stationery essentials. Every item we sell is carefully selected for quality and value.",
            'about_values_json' => json_encode([
                ['title' => 'Authenticity', 'description' => 'We guarantee 100% authenticity on every single product we sell. No fakes, ever.'],
                ['title' => 'Quality First', 'description' => 'We handpick our inventory to ensure only premium, top-tier quality reaches our customers.'],
                ['title' => 'Community', 'description' => 'We are more than a store. We are a community of passionate readers and learners.'],
            ]),

            // Contact page
            'contact_hero_title' => "We'd love to hear from you",
            'contact_hero_subtitle' => "Have a question, suggestion, or just want to say hello? We're here to help and would love to hear from you.",

            // FAQ page
            'faq_items' => json_encode([
                ['question' => 'How long does shipping take?', 'answer' => 'Standard shipping typically takes 3-5 business days within the US. Express shipping options are available at checkout for 1-2 day delivery. International shipping takes 7-14 business days depending on the destination.'],
                ['question' => 'What is your return policy?', 'answer' => 'We offer a 30-day return policy for unused items in their original packaging. Simply initiate a return through your account dashboard or contact our support team. Refunds are processed within 3-5 days of receiving the returned item.'],
                ['question' => 'Are your books original editions?', 'answer' => 'Yes! 100% authenticity is guaranteed. Every book and stationery item goes through a rigorous quality check by our team before it is shipped to you.'],
                ['question' => 'Do you ship internationally?', 'answer' => 'Absolutely! We ship to over 50 countries worldwide. Shipping costs and delivery times vary by location and will be calculated at checkout.'],
                ['question' => 'How can I track my order?', 'answer' => "Once your order ships, you will receive an email with a tracking number. You can also use our 'Track Order' page with your Order ID and Email to see real-time updates."],
            ]),

            // Home page
            'home_featured_title' => 'Featured Products',
            'home_featured_subtitle' => 'Discover our most popular picks of the season.',
            'home_features_json' => json_encode([
                ['title' => 'Free Shipping', 'description' => 'On all orders over ₦150. Fast delivery straight to your door.', 'icon' => 'truck'],
                ['title' => 'Secure Payments', 'description' => '100% secure payment processing with all major credit cards.', 'icon' => 'shield'],
                ['title' => '30-Day Returns', 'description' => 'Not happy? Return your items within 30 days for a full refund.', 'icon' => 'refresh'],
            ]),
        ];

        foreach ($defaultSettings as $key => $val) {
            Setting::firstOrCreate(['key' => $key], ['value' => $val]);
        }

        // 8. Initial Notification
        Notification::firstOrCreate(['user_id' => $adminUser->id, 'title' => 'Welcome to Alhakeem Books'], [
            'message' => 'System initialized with authentic books, legal policies, and brand settings.',
            'is_read' => false
        ]);
    }
}
