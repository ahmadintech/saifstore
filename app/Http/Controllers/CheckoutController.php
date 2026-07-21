<?php

namespace App\Http\Controllers;

use App\Models\Order;
use App\Enums\OrderStatus;
use App\Models\OrderItem;
use App\Models\Transaction;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Str;
use App\Mail\OrderConfirmationMail;
use Illuminate\Support\Facades\Log;
use App\Models\ShippingLocation;

class CheckoutController extends Controller
{
    public function verify(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'phone' => 'required|string|min:10|max:15',
            'items' => 'required|array',
            'totalAmount' => 'required|numeric',
            'reference' => 'required|string',
            'shipping_location_id' => 'required|exists:shipping_locations,id',
        ]);

        $email = $request->email;
        $phone = $request->phone;
        $items = $request->items;
        $reference = $request->reference;

        $shippingLocation = ShippingLocation::findOrFail($request->shipping_location_id);
        $shippingFee = $shippingLocation->price;

        $subtotal = 0;
        foreach ($items as $item) {
            $subtotal += $item['price'] * $item['quantity'];
        }
        $totalAmount = $subtotal + $shippingFee;

        // Check if user exists
        $user = User::where('email', $email)->first();
        $isNewUser = false;
        $password = null;

        if (!$user) {
            $isNewUser = true;
            $password = Str::random(10);
            $user = User::create([
                'name' => explode('@', $email)[0],
                'email' => $email,
                'phone' => $phone,
                'password' => Hash::make($password),
            ]);
            // Assign role if Spatie is used, assuming 'Customer' role exists
            if (class_exists(\Spatie\Permission\Models\Role::class)) {
                $user->assignRole('Customer');
            }
        }

        // Create Order
        $order = Order::create([
            'user_id' => $user->id,
            'total_amount' => $totalAmount,
            'status' => OrderStatus::COMPLETED,
            'shipping_location_id' => $shippingLocation->id,
            'shipping_fee' => $shippingFee,
        ]);

        // Create Order Items
        foreach ($items as $item) {
            OrderItem::create([
                'order_id' => $order->id,
                'product_id' => $item['id'],
                'quantity' => $item['quantity'],
                'price' => $item['price'],
            ]);
        }

        // Create Transaction
        Transaction::create([
            'order_id' => $order->id,
            'amount' => $totalAmount,
            'payment_method' => 'Paystack',
            'status' => 'Success',
        ]);

        // Send Email
        try {
            Mail::to($user->email)->send(new OrderConfirmationMail($order, $user, $isNewUser, $password, $items));
        } catch (\Exception $e) {
            Log::error('Failed to send order confirmation email: ' . $e->getMessage());
        }

        return redirect()->route('checkout.success', ['order_id' => $order->id]);
    }
}
