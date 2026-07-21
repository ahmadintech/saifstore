<?php

namespace App\Http\Controllers;

use App\Models\Transaction;
use App\Enums\OrderStatus;
use Inertia\Inertia;

class TransactionController extends Controller
{
    public function index()
    {
        $user = auth()->user();
        $query = Transaction::with(['order.user', 'order.items.product', 'order.shippingLocation']);

        if (!$user->hasAnyRole(['Super Admin', 'Manager'])) {
            $query->whereHas('order', function($q) use ($user) {
                $q->where('user_id', $user->id);
            });
        }

        return Inertia::render('Dashboard/Transactions', [
            'transactions' => $query->latest()->get(),
            'isUser' => !$user->hasAnyRole(['Super Admin', 'Manager'])
        ]);
    }
    
    public function verify(Transaction $transaction)
    {
        $transaction->update(['status' => 'Success']);
        if ($transaction->order) {
            $transaction->order->update(['status' => OrderStatus::COMPLETED]);
        }
        return redirect()->back();
    }
}
