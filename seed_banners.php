<?php

use App\Models\Banner;

$banners = [
    [
        'title' => 'Summer Collection 2026',
        'image_path' => 'https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=2024&auto=format&fit=crop',
        'position' => 'Hero Main',
        'is_active' => true,
    ],
    [
        'title' => 'Urban Streetwear',
        'image_path' => 'https://images.unsplash.com/photo-1552346154-21d32810baa3?q=80&w=2070&auto=format&fit=crop',
        'position' => 'Hero Main',
        'is_active' => true,
    ],
    [
        'title' => 'Premium Running Shoes',
        'image_path' => 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=2074&auto=format&fit=crop',
        'position' => 'Hero Main',
        'is_active' => true,
    ],
    [
        'title' => 'Classic Sneakers',
        'image_path' => 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=1974&auto=format&fit=crop',
        'position' => 'Hero Side Top',
        'is_active' => true,
    ],
    [
        'title' => 'Up to 50% Off',
        'image_path' => 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=2070&auto=format&fit=crop',
        'position' => 'Hero Side Bottom',
        'is_active' => true,
    ],
    [
        'title' => 'Street Ready',
        'image_path' => 'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?q=80&w=2070&auto=format&fit=crop',
        'position' => 'Mid Section 1',
        'is_active' => true,
    ],
    [
        'title' => 'Elegance & Style',
        'image_path' => 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=2070&auto=format&fit=crop',
        'position' => 'Mid Section 2',
        'is_active' => true,
    ],
    [
        'title' => 'Exclusive Releases Drop This Friday',
        'image_path' => 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?q=80&w=2070&auto=format&fit=crop',
        'position' => 'Mid Section Full',
        'is_active' => true,
    ],
    [
        'title' => 'Summer Sale',
        'image_path' => 'https://images.unsplash.com/photo-1556906781-9a412961c28c?q=80&w=600&auto=format&fit=crop',
        'position' => 'Shop Aside',
        'is_active' => true,
    ],
    [
        'title' => 'New Arrivals',
        'image_path' => 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1600&auto=format&fit=crop',
        'position' => 'Shop Full',
        'is_active' => true,
    ],
];

foreach ($banners as $banner) {
    Banner::create($banner);
}

echo "Seeded " . count($banners) . " banners successfully!\n";
