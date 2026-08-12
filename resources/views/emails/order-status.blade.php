<!DOCTYPE html>
<html>
<head>
    <style>
        body { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; background-color: #f9fafb; color: #374151; line-height: 1.6; margin: 0; padding: 0; }
        .container { max-w-width: 600px; margin: 0 auto; background-color: #ffffff; padding: 30px; border-radius: 8px; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1); margin-top: 40px; margin-bottom: 40px; }
        .header { text-align: center; margin-bottom: 30px; }
        .logo { font-size: 24px; font-weight: 900; color: #4f46e5; letter-spacing: -0.5px; }
        .content { margin-bottom: 30px; }
        h1 { color: #111827; font-size: 20px; font-weight: 700; margin-top: 0; }
        p { margin-bottom: 15px; }
        .status-box { background-color: #f3f4f6; border-left: 4px solid #4f46e5; padding: 15px; margin: 20px 0; border-radius: 4px; }
        .status-text { font-size: 18px; font-weight: 600; color: #111827; margin: 0; }
        .footer { text-align: center; font-size: 14px; color: #6b7280; border-top: 1px solid #e5e7eb; padding-top: 20px; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <div class="logo">ALHAKEEM BOOK STORE</div>
        </div>
        
        <div class="content">
            <h1>Update on your order!</h1>
            <p>Hi {{ $user->name }},</p>
            <p>We're writing to let you know that the status of your order <strong>#{{ substr($order->id, 0, 8) }}</strong> has been updated.</p>
            
            <div class="status-box">
                <p class="status-text">New Status: {{ $order->status->value ?? $order->status }}</p>
            </div>
            
            @if($order->status === \App\Enums\OrderStatus::PROCESSING || $order->status === 'Processing')
                <p>We are currently packing your items and getting them ready for shipment.</p>
            @elseif($order->status === \App\Enums\OrderStatus::DISPATCHED || $order->status === 'Dispatched')
                <p>Your order has been dispatched from our facility and is on its way to the carrier.</p>
            @elseif($order->status === \App\Enums\OrderStatus::SHIPPED || $order->status === 'Shipped')
                <p>Great news! Your order has been shipped and is now in transit.</p>
            @elseif($order->status === \App\Enums\OrderStatus::OUT_FOR_DELIVERY || $order->status === 'Out for Delivery')
                <p>Your package is out for delivery today. Please make sure someone is available to receive it.</p>
            @elseif($order->status === \App\Enums\OrderStatus::COMPLETED || $order->status === 'Completed')
                <p>Your order has been successfully delivered. We hope you enjoy your purchase!</p>
            @elseif($order->status === \App\Enums\OrderStatus::CANCELLED || $order->status === 'Cancelled')
                <p>Your order has been cancelled. If you have any questions, please contact our support team.</p>
            @endif

            <p>You can track the progress of your order anytime by logging into your dashboard.</p>
        </div>
        
        <div class="footer">
            <p>&copy; {{ date('Y') }} Alhakeem Book Store. All rights reserved.</p>
        </div>
    </div>
</body>
</html>
