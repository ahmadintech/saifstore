<?php

namespace App\Mail;

use App\Models\Order;
use App\Models\User;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class OrderConfirmationMail extends Mailable
{
    use Queueable, SerializesModels;

    public $order;
    public $user;
    public $isNewUser;
    public $password;
    public $items;

    public function __construct(Order $order, User $user, bool $isNewUser, ?string $password, array $items)
    {
        $this->order = $order;
        $this->user = $user;
        $this->isNewUser = $isNewUser;
        $this->password = $password;
        $this->items = $items;
    }

    public function envelope(): Envelope
    {
        return new Envelope(
            subject: 'Your Order Confirmation - Alhakeem Book Store',
        );
    }

    public function content(): Content
    {
        return new Content(
            markdown: 'emails.order-confirmation',
        );
    }

    public function attachments(): array
    {
        return [];
    }
}
