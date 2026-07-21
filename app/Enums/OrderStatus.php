<?php

namespace App\Enums;

enum OrderStatus: string
{
    case PENDING = 'Pending';
    case PROCESSING = 'Processing';
    case DISPATCHED = 'Dispatched';
    case SHIPPED = 'Shipped';
    case OUT_FOR_DELIVERY = 'Out for Delivery';
    case COMPLETED = 'Completed';
    case CANCELLED = 'Cancelled';

    public function label(): string
    {
        return $this->value;
    }
}
