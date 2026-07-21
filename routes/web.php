<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\OrderController;
use App\Http\Controllers\CustomerController;
use App\Http\Controllers\TransactionController;
use App\Http\Controllers\ReviewController;
use App\Http\Controllers\BannerController;
use App\Http\Controllers\ShippingLocationController;
use App\Http\Controllers\CheckoutController;

Route::get('/', function () {
    return Inertia::render('Frontend/Home', [
        'featuredProducts' => \App\Models\Product::with(['images', 'category'])->take(8)->get(),
        'banners' => \App\Models\Banner::where('status', 'Active')->get()
    ]);
});
Route::get('/shop', function (\Illuminate\Http\Request $request) {
    $query = \App\Models\Product::with(['images', 'category']);
    if ($request->has('category')) {
        $query->where('category_id', $request->category);
    }
    return Inertia::render('Frontend/Shop', [
        'products' => $query->get(),
        'banners' => \App\Models\Banner::where('status', 'Active')->get()
    ]);
});
Route::get('/about', function () {
    return Inertia::render('Frontend/About');
});
Route::get('/contact', function () {
    return Inertia::render('Frontend/Contact');
});
Route::get('/track-order', function () {
    return Inertia::render('Frontend/TrackOrder');
})->name('track-order');

Route::get('/wishlist', function () {
    return Inertia::render('Frontend/Wishlist');
})->name('wishlist');
Route::get('/cart', function () {
    return Inertia::render('Frontend/Cart');
});
Route::get('/checkout', function () {
    return Inertia::render('Frontend/Checkout');
});
Route::get('/checkout/success', function (\Illuminate\Http\Request $request) {
    $order = \App\Models\Order::find($request->order_id);
    if (!$order) return redirect('/');
    return Inertia::render('Frontend/CheckoutSuccess', ['order' => $order]);
})->name('checkout.success');
Route::post('/checkout/verify', [CheckoutController::class, 'verify']);
Route::post('webhook/paystack', [\App\Http\Controllers\WebhookController::class, 'paystack']);
Route::get('/privacy', function () {
    return Inertia::render('Frontend/Privacy');
});
Route::get('/terms', function () {
    return Inertia::render('Frontend/Terms');
});
Route::get('/returns', function () {
    return Inertia::render('Frontend/Returns');
});
Route::get('/faq', function () {
    return Inertia::render('Frontend/Faq');
});
Route::get('/product/{id}', function ($id) {
    $dbProduct = null;
    if (\Illuminate\Support\Str::isUuid($id)) {
        $dbProduct = \App\Models\Product::with(['images', 'specifications', 'reviews.user'])->find($id);
    }
    return Inertia::render('Frontend/ProductProductid', [
        'id' => $id,
        'dbProduct' => $dbProduct
    ]);
});

Route::post('/api/products/batch', function (\Illuminate\Http\Request $request) {
    $ids = $request->input('ids', []);
    if (empty($ids)) return response()->json([]);
    return response()->json(\App\Models\Product::with('images')->whereIn('id', $ids)->get());
});

Route::get('/api/shipping-locations', [ShippingLocationController::class, 'index']);

Route::middleware(['auth', 'verified'])->prefix('dashboard')->group(function () {
    Route::get('/checkout', [CheckoutController::class, 'index'])->name('checkout.index');
    Route::post('/checkout/verify', [CheckoutController::class, 'verify'])->name('checkout.verify');

    // Accessible to all users
    Route::get('/', [DashboardController::class, 'index'])->name('dashboard.overview');
    Route::get('/orders', [OrderController::class, 'index'])->name('dashboard.orders');
    Route::get('/orders/{order}', [OrderController::class, 'show'])->name('dashboard.orders.show');
    Route::get('/transactions', [TransactionController::class, 'index'])->name('dashboard.transactions');
    Route::get('/profile', [ProfileController::class, 'edit'])->name('dashboard.profile');
    Route::post('/profile', [ProfileController::class, 'updateProfile'])->name('dashboard.profile.update');
    Route::get('/notifications', function () { 
        return Inertia::render('Dashboard/Notifications', [
            'notifications' => \App\Models\Notification::where('user_id', auth()->id())->latest()->get()
        ]); 
    })->name('dashboard.notifications');
    Route::post('/notifications/mark-read', function () {
        \App\Models\Notification::where('user_id', auth()->id())->update(['is_read' => true]);
        return back();
    })->name('dashboard.notifications.mark-read');
    Route::get('/track-order/{order}', function (\App\Models\Order $order) {
        $order->load(['items.product', 'shippingLocation']);
        return Inertia::render('Dashboard/TrackOrder', ['order' => $order]);
    })->name('dashboard.track-order');

    // Admin only routes
    Route::middleware(['role:Super Admin|Manager'])->group(function () {
        // Categories
        Route::get('/categories', [CategoryController::class, 'index'])->name('dashboard.categories');
        Route::post('/categories', [CategoryController::class, 'store']);
        Route::delete('/categories/{category}', [CategoryController::class, 'destroy']);
        
        // Products
        Route::get('/products', [ProductController::class, 'index'])->name('dashboard.products');
        Route::get('/products/add', [ProductController::class, 'create'])->name('dashboard.products.add');
        Route::post('/products', [ProductController::class, 'store']);
        Route::get('/products/{product}/edit', [ProductController::class, 'edit'])->name('dashboard.products.edit');
        Route::post('/products/{product}', [ProductController::class, 'update']);
        Route::delete('/products/{product}', [ProductController::class, 'destroy']);

        // Shipping Locations
        Route::post('/shipping-locations', [ShippingLocationController::class, 'store'])->name('shipping-locations.store');
        Route::put('/shipping-locations/{shippingLocation}', [ShippingLocationController::class, 'update'])->name('shipping-locations.update');
        Route::delete('/shipping-locations/{shippingLocation}', [ShippingLocationController::class, 'destroy'])->name('shipping-locations.destroy');
        
        // Customers
        Route::get('/customers', [CustomerController::class, 'index'])->name('dashboard.customers');
        Route::get('/customers/create', [CustomerController::class, 'create'])->name('dashboard.customers.create');
        Route::post('/customers', [CustomerController::class, 'store']);
        Route::get('/customers/{customer}/edit', [CustomerController::class, 'edit'])->name('dashboard.customers.edit');
        Route::post('/customers/{customer}', [CustomerController::class, 'update'])->name('dashboard.customers.update');
        Route::delete('/customers/{customer}', [CustomerController::class, 'destroy'])->name('dashboard.customers.destroy');
        
        // Others
        Route::patch('/orders/{order}/status', [OrderController::class, 'updateStatus'])->name('dashboard.orders.status');
        Route::patch('/transactions/{transaction}/verify', [TransactionController::class, 'verify'])->name('dashboard.transactions.verify');
        Route::get('/reviews', [ReviewController::class, 'index'])->name('dashboard.reviews');
        Route::delete('/reviews/{review}', [ReviewController::class, 'destroy'])->name('dashboard.reviews.destroy');
        Route::get('/banners', [BannerController::class, 'index'])->name('dashboard.banners');
        Route::post('/banners', [BannerController::class, 'store']);
        Route::post('/banners/{banner}', [BannerController::class, 'update']);
        Route::delete('/banners/{banner}', [BannerController::class, 'destroy']);
        Route::get('/analytics', function () { return Inertia::render('Dashboard/Analytics'); })->name('dashboard.analytics');
        Route::get('/settings', function () { 
            return Inertia::render('Dashboard/Settings', [
                'shippingLocations' => \App\Models\ShippingLocation::all()
            ]); 
        })->name('dashboard.settings');
        
        Route::post('/settings', function (\Illuminate\Http\Request $request) {
            $data = $request->except(['_token']);
            foreach ($data as $key => $value) {
                \App\Models\Setting::updateOrCreate(['key' => $key], ['value' => $value]);
            }
            return back()->with('success', 'Settings updated successfully.');
        })->name('dashboard.settings.update');
    });
});

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
    
    // User Reviews
    Route::post('/reviews', [ReviewController::class, 'store'])->name('reviews.store');
});

require __DIR__.'/auth.php';
