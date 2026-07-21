<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use App\Models\Product;
use App\Models\Category;

class KitchenUtensilsSeeder extends Seeder
{
    public function run(): void
    {
        // Ensure category exists
        $category = Category::firstOrCreate(
            ['name' => 'Kitchen & Dining']
        );

        // Ensure storage directory exists
        if (!Storage::disk('public')->exists('products')) {
            Storage::disk('public')->makeDirectory('products');
        }

        $utensils = [
            [
                'name' => 'Ultimate 12-Piece Chef Utensil Set',
                'brand' => 'CulinaryMaster',
                'price' => 25000,
                'stock' => 50,
                'description' => 'A complete set of premium silicone and stainless steel kitchen utensils. Heat resistant, non-stick friendly, and highly durable for all your cooking needs.',
                'image_count' => 10,
                'specs' => [
                    'Material' => 'Silicone & Stainless Steel',
                    'Pieces' => '12',
                    'Heat Resistance' => 'Up to 450°F',
                    'Dishwasher Safe' => 'Yes'
                ]
            ],
            [
                'name' => 'Professional Damascus Steel Chef Knife',
                'brand' => 'SharpEdge',
                'price' => 45000,
                'stock' => 15,
                'description' => 'Razor-sharp 8-inch chef knife made from high-carbon Damascus steel. Perfect for slicing, dicing, and chopping.',
                'image_count' => 4,
                'specs' => [
                    'Blade Material' => 'Damascus Steel',
                    'Handle' => 'Pakkawood',
                    'Length' => '8 Inches',
                    'Weight' => '220g'
                ]
            ],
            [
                'name' => 'Non-Stick Granite Frying Pan',
                'brand' => 'EcoCook',
                'price' => 18500,
                'stock' => 30,
                'description' => '10-inch non-stick frying pan with a granite coating. PFOA-free, even heat distribution, and compatible with induction cooktops.',
                'image_count' => 3,
                'specs' => [
                    'Material' => 'Aluminum with Granite Coating',
                    'Diameter' => '10 Inches',
                    'Induction Compatible' => 'Yes'
                ]
            ],
            [
                'name' => 'Bamboo Cutting Board Set',
                'brand' => 'NatureWood',
                'price' => 12000,
                'stock' => 100,
                'description' => 'Set of 3 heavy-duty organic bamboo cutting boards. Features juice grooves and easy-grip handles.',
                'image_count' => 3,
                'specs' => [
                    'Material' => 'Organic Bamboo',
                    'Sizes' => 'Large, Medium, Small',
                    'Features' => 'Juice Grooves'
                ]
            ],
        ];

        foreach ($utensils as $u) {
            $this->command->info("Seeding: {$u['name']}");

            $product = Product::create([
                'id' => (string) Str::uuid(),
                'category_id' => $category->id,
                'name' => $u['name'],
                'brand' => $u['brand'],
                'price' => $u['price'],
                'stock' => $u['stock'],
                'description' => $u['description'],
                'status' => 'Published',
                'visibility' => 'Published',
            ]);

            // Add specs
            foreach ($u['specs'] as $key => $val) {
                $product->specifications()->create([
                    'key' => $key,
                    'value' => $val
                ]);
            }

            // Download images
            for ($i = 0; $i < $u['image_count']; $i++) {
                $this->command->info("  Downloading image " . ($i + 1) . " of {$u['image_count']}...");
                
                // Using loremflickr with random seed to ensure uniqueness and bypass cache
                $keyword = urlencode('kitchenware,utensil');
                $seed = rand(1000, 99999);
                $url = "https://loremflickr.com/800/800/{$keyword}?lock={$seed}";
                
                try {
                    $imageContent = @file_get_contents($url);
                    if ($imageContent) {
                        $filename = 'products/' . Str::random(20) . '.jpg';
                        Storage::disk('public')->put($filename, $imageContent);
                        
                        $product->images()->create([
                            'image_path' => $filename,
                            'is_primary' => $i === 0
                        ]);
                    } else {
                        $this->command->error("  Failed to download image from {$url}");
                    }
                } catch (\Exception $e) {
                    $this->command->error("  Exception downloading image: " . $e->getMessage());
                }
            }
        }

        $this->command->info('Kitchen Utensils seeded successfully!');
    }
}
