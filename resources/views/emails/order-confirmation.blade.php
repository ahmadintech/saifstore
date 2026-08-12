<x-mail::message>
# Thank you for your order!

Hi {{ $user->name }},

We've received your order and payment successfully. Thank you for shopping with **Alhakeem Book Store**!

<x-mail::panel>
**Order ID:** {{ $order->id }}<br>
**Total Amount:** ₦{{ number_format($order->total_amount, 2) }}<br>
**Status:** {{ $order->status }}
</x-mail::panel>

### Order Summary

<x-mail::table>
| Item       | Quantity         | Price  |
| :--------- | :------------- | :-------- |
@foreach($items as $item)
| {{ $item['name'] }} | {{ $item['quantity'] }} | ₦{{ number_format($item['price'] * $item['quantity'], 2) }} |
@endforeach
</x-mail::table>

@if($isNewUser)
---

### 📚 Welcome to Alhakeem Book Store!
Since this was your first time shopping with us, we've automatically created an account for you to easily track your orders and checkout faster next time.

**Your Login Details:**
- **Email:** {{ $user->email }}
- **Password:** {{ $password }}

<x-mail::button :url="config('app.url') . '/login'">
Log in to your account
</x-mail::button>

*(We recommend changing your password after your first login).*
@endif

If you have any questions about your order, feel free to reply to this email.

Thanks,<br>
**{{ config('app.name') }}**
</x-mail::message>
