<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Banner extends Model
{
    use HasFactory, HasUuids;

    protected $fillable = [
        'title',
        'image_path',
        'link',
        'status',
        'position',
    ];

    protected $appends = ['image_url', 'is_active'];

    public function getImageUrlAttribute()
    {
        // For seeds that have absolute URLs, just return them. For local storage, could prepend /storage/
        return $this->image_path;
    }

    public function getIsActiveAttribute()
    {
        return $this->status === 'Active';
    }
}
