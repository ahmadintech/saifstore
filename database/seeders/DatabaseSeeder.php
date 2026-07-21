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
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use App\Models\Role;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // 1. Roles and Permissions (Phase 2)
        // Ensure Spatie is configured for UUIDs before running this!
        $superAdminRole = Role::firstOrCreate(['name' => 'Super Admin']);
        $managerRole = Role::firstOrCreate(['name' => 'Manager']);
        $customerRole = Role::firstOrCreate(['name' => 'Customer']);

        // 2. Users
        $adminUser = User::firstOrCreate([
            'email' => 'admin@saifstore.com',
        ], [
            'name' => 'John Doe (Admin)',
            'password' => Hash::make('password'),
            'email_verified_at' => now(),
        ]);
        $adminUser->assignRole($superAdminRole);

        $customerUser = User::firstOrCreate([
            'email' => 'customer@example.com',
        ], [
            'name' => 'Jane Smith',
            'password' => Hash::make('password'),
            'email_verified_at' => now(),
        ]);
        $customerUser->assignRole($customerRole);

        // 3. Categories
        $catFootwear = Category::firstOrCreate(['name' => 'Footwear'], ['status' => 'Active']);
        $catApparel = Category::firstOrCreate(['name' => 'Apparel'], ['status' => 'Active']);
        $catAccessories = Category::firstOrCreate(['name' => 'Accessories'], ['status' => 'Active']);

        // 4. Products
        $prodSneakers = Product::firstOrCreate(['name' => 'Premium Leather Sneakers'], [
            'category_id' => $catFootwear->id,
            'brand' => 'Nike',
            'price' => 129.99,
            'stock' => 145,
            'description' => 'High quality premium leather sneakers for everyday comfort.',
            'status' => 'In Stock',
            'visibility' => 'Published'
        ]);

        $prodTShirt = Product::firstOrCreate(['name' => 'Classic Cotton T-Shirt'], [
            'category_id' => $catApparel->id,
            'brand' => 'Essentials',
            'price' => 29.99,
            'stock' => 12,
            'description' => '100% pure cotton classic fit tee.',
            'status' => 'Low Stock',
            'visibility' => 'Published'
        ]);

        // 5. Orders & Transactions
        $order = Order::firstOrCreate(['user_id' => $customerUser->id], [
            'total_amount' => 159.98,
            'status' => 'Completed'
        ]);

        OrderItem::firstOrCreate(['order_id' => $order->id, 'product_id' => $prodSneakers->id], [
            'quantity' => 1,
            'price' => 129.99
        ]);

        OrderItem::firstOrCreate(['order_id' => $order->id, 'product_id' => $prodTShirt->id], [
            'quantity' => 1,
            'price' => 29.99
        ]);

        Transaction::firstOrCreate(['order_id' => $order->id], [
            'amount' => 159.98,
            'payment_method' => 'Visa •••• 4242',
            'status' => 'Success'
        ]);

        // 6. Reviews
        Review::firstOrCreate(['product_id' => $prodSneakers->id, 'user_id' => $customerUser->id], [
            'rating' => 5,
            'comment' => 'These sneakers are incredibly comfortable and stylish!',
            'status' => 'Published'
        ]);

        // 7. Banners
        Banner::firstOrCreate(['title' => 'Summer Sale Collection'], [
            'image_path' => '/banners/summer-sale.jpg',
            'link' => '/shop/summer',
            'status' => 'Active'
        ]);

        // 8. Notifications
        Notification::firstOrCreate(['user_id' => $adminUser->id, 'title' => 'New Order #1234'], [
            'message' => 'Customer placed a new order for $159.98',
            'is_read' => false
        ]);
    }
}
