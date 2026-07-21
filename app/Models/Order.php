<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Order extends Model
{
    use HasFactory, HasUuids;

    protected $fillable = [
        'user_id',
        'total_amount',
        'status',
        'shipping_location_id',
        'shipping_fee',
        'tracking_number',
    ];

    protected $casts = [
        'status' => \App\Enums\OrderStatus::class,
    ];

    public function shippingLocation()
    {
        return $this->belongsTo(ShippingLocation::class);
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function items()
    {
        return $this->hasMany(OrderItem::class);
    }

    public function transaction()
    {
        return $this->hasOne(Transaction::class);
    }
}
