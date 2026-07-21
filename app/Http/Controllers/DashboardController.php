<?php

namespace App\Http\Controllers;

use App\Models\Order;
use App\Models\Product;
use App\Models\User;
use App\Enums\OrderStatus;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        $user = auth()->user();
        $isAdmin = $user->hasAnyRole(['Super Admin', 'Manager']);

        if ($isAdmin) {
            // Calculate real stats
            $totalRevenue = Order::where('status', OrderStatus::COMPLETED)->sum('total_amount') ?? 0;
            $ordersCount = Order::count();
            $customersCount = User::count();
            $refundsCount = '0%';

            // Recent Sales
            $recentSales = Order::with('user')
                ->orderBy('created_at', 'desc')
                ->take(5)
                ->get()
                ->map(function($order) {
                    return [
                        'name' => $order->user ? $order->user->name : 'Guest User',
                        'email' => $order->user ? $order->user->email : ($order->email ?? 'N/A'),
                        'amount' => '+₦' . number_format($order->total_amount, 2),
                        'status' => $order->status
                    ];
                });

            // Top Products
            $topProducts = Product::with('category')
                ->orderBy('stock', 'desc') 
                ->take(4)
                ->get()
                ->map(function($product) {
                    return [
                        'id' => $product->id,
                        'name' => $product->name,
                        'category' => $product->category ? $product->category->name : 'N/A',
                        'price' => '₦' . number_format($product->price, 2),
                        'stock' => $product->stock
                    ];
                });

            return Inertia::render('Dashboard/Overview', [
                'isAdmin' => true,
                'stats' => [
                    'revenue' => '₦' . number_format($totalRevenue, 2),
                    'orders' => $ordersCount,
                    'customers' => $customersCount,
                    'refunds' => $refundsCount
                ],
                'recentSales' => $recentSales,
                'topProducts' => $topProducts
            ]);
        } else {
            // Customer Dashboard Data
            $totalSpent = Order::where('user_id', $user->id)->where('status', OrderStatus::COMPLETED)->sum('total_amount') ?? 0;
            $ordersCount = Order::where('user_id', $user->id)->count();
            $pendingOrdersCount = Order::where('user_id', $user->id)->where('status', OrderStatus::PENDING)->count();
            
            $recentOrders = Order::with(['items.product', 'transaction'])
                ->where('user_id', $user->id)
                ->orderBy('created_at', 'desc')
                ->take(5)
                ->get()
                ->map(function($order) {
                    return [
                        'id' => $order->id,
                        'amount' => '₦' . number_format($order->total_amount, 2),
                        'status' => $order->status,
                        'date' => $order->created_at->diffForHumans(),
                        'items_count' => $order->items->sum('quantity')
                    ];
                });

            return Inertia::render('Dashboard/Overview', [
                'isAdmin' => false,
                'stats' => [
                    'totalSpent' => '₦' . number_format($totalSpent, 2),
                    'totalOrders' => $ordersCount,
                    'pendingOrders' => $pendingOrdersCount
                ],
                'recentOrders' => $recentOrders,
            ]);
        }
    }

    public function analytics()
    {
        $isAdmin = auth()->user()->hasAnyRole(['Super Admin', 'Manager']);
        if (!$isAdmin) {
            return redirect('/dashboard');
        }

        $totalSales = Order::where('status', OrderStatus::COMPLETED)->sum('total_amount') ?? 0;
        $totalOrders = Order::count();
        $totalCustomers = User::count();
        $avgOrderValue = $totalOrders > 0 ? $totalSales / $totalOrders : 0;

        $metrics = [
            [ 'title' => "Total Sales", 'value' => "₦" . number_format($totalSales, 2), 'trend' => "+0%", 'isUp' => true ],
            [ 'title' => "Total Orders", 'value' => number_format($totalOrders), 'trend' => "+0%", 'isUp' => true ],
            [ 'title' => "Total Customers", 'value' => number_format($totalCustomers), 'trend' => "+0%", 'isUp' => true ],
            [ 'title' => "Avg Order Value", 'value' => "₦" . number_format($avgOrderValue, 2), 'trend' => "+0%", 'isUp' => true ],
        ];

        // Order Status Distribution
        $statusCounts = Order::selectRaw('status, count(*) as count')
            ->groupBy('status')
            ->pluck('count', 'status')
            ->toArray();

        $totalStatusCounts = array_sum($statusCounts);
        $statusDistribution = [];
        foreach($statusCounts as $status => $count) {
            $statusDistribution[] = [
                'source' => $status,
                'percentage' => $totalStatusCounts > 0 ? round(($count / $totalStatusCounts) * 100) : 0,
                'users' => $count
            ];
        }

        // Top Selling Products
        $topProducts = Product::with('images')
            ->join('order_items', 'products.id', '=', 'order_items.product_id')
            ->join('orders', 'order_items.order_id', '=', 'orders.id')
            ->where('orders.status', OrderStatus::COMPLETED)
            ->selectRaw('products.id, products.name, sum(order_items.quantity) as total_sold, sum(order_items.quantity * order_items.price) as total_revenue')
            ->groupBy('products.id', 'products.name')
            ->orderByDesc('total_sold')
            ->take(5)
            ->get()
            ->map(function($product) {
                return [
                    'name' => $product->name,
                    'sales' => $product->total_sold . ' sold',
                    'revenue' => '₦' . number_format($product->total_revenue, 2),
                    'image' => $product->images->first() ? '/storage/' . $product->images->first()->image_path : null
                ];
            });

        return Inertia::render('Dashboard/Analytics', [
            'metrics' => $metrics,
            'statusDistribution' => $statusDistribution,
            'topProducts' => $topProducts
        ]);
    }
}
