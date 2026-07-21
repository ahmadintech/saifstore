<?php

namespace App\Http\Controllers;

use App\Models\Order;
use App\Models\Notification;
use Illuminate\Support\Facades\Mail;
use App\Mail\OrderStatusMail;
use App\Enums\OrderStatus;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class OrderController extends Controller
{
    public function index()
    {
        $user = auth()->user();
        $query = Order::with(['user', 'items.product.images', 'transaction']);
        
        if (!$user->hasAnyRole(['Super Admin', 'Manager'])) {
            $query->where('user_id', $user->id);
        }

        return Inertia::render('Dashboard/Orders', [
            'orders' => $query->latest()->get()
        ]);
    }

    public function show(Order $order)
    {
        $user = auth()->user();
        
        // Ensure customer can only view their own order
        if (!$user->hasAnyRole(['Super Admin', 'Manager']) && $order->user_id !== $user->id) {
            abort(403);
        }

        $order->load(['user', 'items.product.images', 'transaction']);

        return Inertia::render('Dashboard/OrderShow', [
            'order' => $order,
            'isAdmin' => $user->hasAnyRole(['Super Admin', 'Manager'])
        ]);
    }

    public function updateStatus(\Illuminate\Http\Request $request, Order $order)
    {
        $request->validate([
            'status' => ['required', Rule::enum(OrderStatus::class)]
        ]);

        $order->update(['status' => OrderStatus::tryFrom($request->status)]);

        // Load the user to send mail and notification
        $order->load('user');

        if ($order->user) {
            // Send Email
            try {
                Mail::to($order->user->email)->send(new OrderStatusMail($order, $order->user));
            } catch (\Exception $e) {
                \Log::error('Failed to send order status email: ' . $e->getMessage());
            }

            // Create Notification
            Notification::create([
                'user_id' => $order->user->id,
                'title' => 'Order ' . $request->status,
                'message' => 'Your order #' . substr($order->id, 0, 8) . ' is now marked as ' . $request->status . '.',
                'is_read' => false
            ]);
        }

        return redirect()->back()->with('success', 'Order status updated successfully.');
    }
}
