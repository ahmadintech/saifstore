<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;

class WebhookController extends Controller
{
    public function paystack(Request $request)
    {
        // Only a post with paystack signature header gets our attention
        if ((!$request->isMethod('post')) || !$request->header('x-paystack-signature')) {
            return response()->json(['status' => 'error', 'message' => 'Invalid request'], 400);
        }

        $input = $request->getContent();
        $paystackSecretKey = config('services.paystack.secret') ?? env('PAYSTACK_SECRET_KEY');

        // Validate event signature
        $signature = hash_hmac('sha512', $input, $paystackSecretKey);
        
        if ($signature !== $request->header('x-paystack-signature')) {
            return response()->json(['status' => 'error', 'message' => 'Invalid signature'], 400);
        }

        $event = json_decode($input, true);

        // Acknowledge receipt
        http_response_code(200);

        // Process the event
        if ($event['event'] === 'charge.success') {
            $reference = $event['data']['reference'];
            $amount = $event['data']['amount'] / 100; // Convert kobo to Naira
            $customerEmail = $event['data']['customer']['email'];

            Log::info("Paystack Webhook Received: Successful charge for $customerEmail (Ref: $reference, Amount: ₦$amount)");

            /*
             * NOTE: In a fully server-side checkout flow, you would lookup the order by reference here.
             * Since Alhakeem Book Store handles the order creation via the frontend /checkout/verify route,
             * this webhook acts as an additional verifier. If you plan to move cart creation 
             * to the server before payment in the future, you can update the Order/Transaction here.
             */
        }

        return response()->json(['status' => 'success'], 200);
    }
}
