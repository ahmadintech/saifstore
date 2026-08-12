<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use App\Models\Product;
use App\Models\Category;

class BooksAndStationerySeeder extends Seeder
{
    public function run(): void
    {
        if (!Storage::disk('public')->exists('products')) {
            Storage::disk('public')->makeDirectory('products');
        }

        $catalog = [
            'Islamic Books & Literature' => [
                [
                    'name' => 'The Noble Quran (English Translation & Arabic)',
                    'brand' => 'Dar-us-Salam',
                    'price' => 14000,
                    'stock' => 50,
                    'description' => 'A clear and authoritative English translation of the meanings of the Holy Quran, presented alongside the original Arabic text with high quality printing.',
                    'specs' => ['Author' => 'Dr. Muhammad Taqi-ud-Din Al-Hilali & Dr. Muhammad Muhsin Khan', 'Publisher' => 'Dar-us-Salam', 'Pages' => '960', 'Language' => 'English/Arabic', 'Binding' => 'Hardcover'],
                    'image' => 'https://images.unsplash.com/photo-1609599006353-e629aaabfeae?q=80&w=800&auto=format&fit=crop',
                ],
                [
                    'name' => 'Riyad as-Salihin (Gardens of the Righteous)',
                    'brand' => 'Dar-us-Salam',
                    'price' => 8500,
                    'stock' => 40,
                    'description' => 'A timeless collection of authentic hadith compiled by Imam an-Nawawi, covering essential teachings on manners, worship, and daily life.',
                    'specs' => ['Author' => 'Imam an-Nawawi', 'Publisher' => 'Dar-us-Salam', 'Pages' => '480', 'Language' => 'English/Arabic', 'Binding' => 'Hardcover'],
                    'image' => 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=800&auto=format&fit=crop',
                ],
                [
                    'name' => 'The Sealed Nectar (Ar-Raheeq Al-Makhtum)',
                    'brand' => 'Dar-us-Salam',
                    'price' => 9500,
                    'stock' => 35,
                    'description' => 'An award-winning biography of Prophet Muhammad (peace be upon him), known worldwide for its rigorous scholarship and eloquent narrative.',
                    'specs' => ['Author' => 'Safi-ur-Rahman al-Mubarakpuri', 'Publisher' => 'Dar-us-Salam', 'Pages' => '528', 'Language' => 'English', 'Binding' => 'Hardcover'],
                    'image' => 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?q=80&w=800&auto=format&fit=crop',
                ],
                [
                    'name' => 'Stories of the Prophets',
                    'brand' => 'Dar-us-Salam',
                    'price' => 7000,
                    'stock' => 30,
                    'description' => 'A detailed account of the lives and missions of the Prophets, compiled from authentic Islamic sources by Ibn Kathir.',
                    'specs' => ['Author' => 'Ibn Kathir', 'Publisher' => 'Dar-us-Salam', 'Pages' => '640', 'Language' => 'English', 'Binding' => 'Paperback'],
                    'image' => 'https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=800&auto=format&fit=crop',
                ],
                [
                    'name' => 'Fortress of the Muslim (Hisnul Muslim)',
                    'brand' => 'Dar-us-Salam',
                    'price' => 2500,
                    'stock' => 75,
                    'description' => 'A pocket-sized handbook of daily supplications (du\'a) from the Quran and Sunnah, with Arabic text, transliteration, and English translation.',
                    'specs' => ['Author' => 'Sa\'id bin Ali bin Wahf Al-Qahtani', 'Publisher' => 'Dar-us-Salam', 'Pages' => '224', 'Language' => 'English/Arabic', 'Binding' => 'Pocket Paperback'],
                    'image' => 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=800&auto=format&fit=crop',
                ],
                [
                    'name' => "Don't Be Sad (La Tahzan)",
                    'brand' => 'IIPH',
                    'price' => 6500,
                    'stock' => 30,
                    'description' => 'A practical, uplifting guide based on Islamic wisdom to help readers overcome hardship, anxiety, and depression.',
                    'specs' => ['Author' => 'Aaidh ibn Abdullah al-Qarni', 'Publisher' => 'International Islamic Publishing House', 'Pages' => '448', 'Language' => 'English', 'Binding' => 'Paperback'],
                    'image' => 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?q=80&w=800&auto=format&fit=crop',
                ],
                [
                    'name' => 'Tafsir Ibn Kathir (Abridged Volume Set)',
                    'brand' => 'Dar-us-Salam',
                    'price' => 85000,
                    'stock' => 10,
                    'description' => 'The complete, authentic commentary of the Holy Quran by Imam Ibn Kathir, abridged for clarity and accessibility.',
                    'specs' => ['Author' => 'Ibn Kathir', 'Publisher' => 'Dar-us-Salam', 'Volumes' => '10 Volume Set', 'Language' => 'English', 'Binding' => 'Hardcover Deluxe'],
                    'image' => 'https://images.unsplash.com/photo-1524578271613-d550eacf6090?q=80&w=800&auto=format&fit=crop',
                ],
            ],
            'Fiction & African Literature' => [
                [
                    'name' => 'Things Fall Apart',
                    'brand' => 'Heinemann',
                    'price' => 4500,
                    'stock' => 45,
                    'description' => 'Chinua Achebe\'s masterpiece exploring Igbo tradition, systemic change, and the colonial encounter in pre-colonial Nigeria.',
                    'specs' => ['Author' => 'Chinua Achebe', 'Publisher' => 'Heinemann African Writers Series', 'Pages' => '209', 'Language' => 'English', 'Binding' => 'Paperback'],
                    'image' => 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=800&auto=format&fit=crop',
                ],
                [
                    'name' => 'Half of a Yellow Sun',
                    'brand' => 'Farafina',
                    'price' => 7500,
                    'stock' => 30,
                    'description' => 'Chimamanda Ngozi Adichie\'s hauntingly beautiful novel set during the Nigerian Civil War, capturing love, loyalty, and resilience.',
                    'specs' => ['Author' => 'Chimamanda Ngozi Adichie', 'Publisher' => 'Farafina', 'Pages' => '448', 'Language' => 'English', 'Binding' => 'Paperback'],
                    'image' => 'https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=800&auto=format&fit=crop',
                ],
                [
                    'name' => 'Purple Hibiscus',
                    'brand' => 'Farafina',
                    'price' => 6000,
                    'stock' => 35,
                    'description' => 'A coming-of-age story about family, faith, and freedom in post-colonial Nigeria, from award-winning author Chimamanda Ngozi Adichie.',
                    'specs' => ['Author' => 'Chimamanda Ngozi Adichie', 'Publisher' => 'Farafina', 'Pages' => '320', 'Language' => 'English', 'Binding' => 'Paperback'],
                    'image' => 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?q=80&w=800&auto=format&fit=crop',
                ],
                [
                    'name' => 'The Alchemist',
                    'brand' => 'HarperOne',
                    'price' => 5500,
                    'stock' => 40,
                    'description' => 'Paulo Coelho\'s inspirational fable about following your dreams, listening to your heart, and unlocking your destiny.',
                    'specs' => ['Author' => 'Paulo Coelho', 'Publisher' => 'HarperOne', 'Pages' => '208', 'Language' => 'English', 'Binding' => 'Paperback'],
                    'image' => 'https://images.unsplash.com/photo-1495640388908-05fa85288e61?q=80&w=800&auto=format&fit=crop',
                ],
                [
                    'name' => 'Americanah',
                    'brand' => 'Farafina',
                    'price' => 8000,
                    'stock' => 25,
                    'description' => 'A vibrant novel about race, identity, and love spanning Nigeria, America, and Great Britain.',
                    'specs' => ['Author' => 'Chimamanda Ngozi Adichie', 'Publisher' => 'Farafina', 'Pages' => '477', 'Language' => 'English', 'Binding' => 'Paperback'],
                    'image' => 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=800&auto=format&fit=crop',
                ],
                [
                    'name' => 'Death and the King\'s Horseman',
                    'brand' => 'Spectrum',
                    'price' => 4500,
                    'stock' => 25,
                    'description' => 'Nobel Laureate Wole Soyinka\'s classic play based on real events in colonial Nigeria.',
                    'specs' => ['Author' => 'Wole Soyinka', 'Publisher' => 'Spectrum Books', 'Pages' => '160', 'Language' => 'English', 'Binding' => 'Paperback'],
                    'image' => 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?q=80&w=800&auto=format&fit=crop',
                ],
                [
                    'name' => 'The Secret Lives of Baba Segi\'s Wives',
                    'brand' => 'Cassava Republic',
                    'price' => 6500,
                    'stock' => 20,
                    'description' => 'Lola Shoneyin\'s sharp, humorous, and insightful novel uncovering secrets in a modern polygamous Nigerian household.',
                    'specs' => ['Author' => 'Lola Shoneyin', 'Publisher' => 'Cassava Republic Press', 'Pages' => '250', 'Language' => 'English', 'Binding' => 'Paperback'],
                    'image' => 'https://images.unsplash.com/photo-1524578271613-d550eacf6090?q=80&w=800&auto=format&fit=crop',
                ],
            ],
            'Non-Fiction & Self-Development' => [
                [
                    'name' => 'Atomic Habits',
                    'brand' => 'Penguin Random House',
                    'price' => 8500,
                    'stock' => 50,
                    'description' => 'James Clear\'s globally acclaimed guide to building good habits, breaking bad ones, and achieving extraordinary results through tiny changes.',
                    'specs' => ['Author' => 'James Clear', 'Publisher' => 'Penguin Random House', 'Pages' => '320', 'Language' => 'English', 'Binding' => 'Paperback'],
                    'image' => 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=800&auto=format&fit=crop',
                ],
                [
                    'name' => 'The 7 Habits of Highly Effective People',
                    'brand' => 'Simon & Schuster',
                    'price' => 9000,
                    'stock' => 35,
                    'description' => 'Stephen R. Covey\'s timeless framework for personal and professional problem solving.',
                    'specs' => ['Author' => 'Stephen R. Covey', 'Publisher' => 'Simon & Schuster', 'Pages' => '432', 'Language' => 'English', 'Binding' => 'Paperback'],
                    'image' => 'https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=800&auto=format&fit=crop',
                ],
                [
                    'name' => 'Rich Dad Poor Dad',
                    'brand' => 'Plata Publishing',
                    'price' => 6500,
                    'stock' => 45,
                    'description' => 'Robert Kiyosaki\'s personal finance classic explaining financial literacy, investing, and building assets.',
                    'specs' => ['Author' => 'Robert Kiyosaki', 'Publisher' => 'Plata Publishing', 'Pages' => '336', 'Language' => 'English', 'Binding' => 'Paperback'],
                    'image' => 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?q=80&w=800&auto=format&fit=crop',
                ],
                [
                    'name' => 'Deep Work',
                    'brand' => 'Grand Central Publishing',
                    'price' => 7500,
                    'stock' => 30,
                    'description' => 'Cal Newport\'s rules for focused success in a distracted world, essential for students and working professionals.',
                    'specs' => ['Author' => 'Cal Newport', 'Publisher' => 'Grand Central Publishing', 'Pages' => '304', 'Language' => 'English', 'Binding' => 'Paperback'],
                    'image' => 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?q=80&w=800&auto=format&fit=crop',
                ],
                [
                    'name' => 'The Psychology of Money',
                    'brand' => 'Harriman House',
                    'price' => 8000,
                    'stock' => 40,
                    'description' => 'Morgan Housel presents 19 short stories exploring the strange ways people think about money and wealth.',
                    'specs' => ['Author' => 'Morgan Housel', 'Publisher' => 'Harriman House', 'Pages' => '252', 'Language' => 'English', 'Binding' => 'Paperback'],
                    'image' => 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=800&auto=format&fit=crop',
                ],
            ],
            'Reading & Book Accessories' => [
                [
                    'name' => 'Carved Wooden Quran & Book Stand (Rehal)',
                    'brand' => 'Alhakeem Crafts',
                    'price' => 12500,
                    'stock' => 25,
                    'description' => 'Beautifully hand-carved foldable wooden bookstand (Rehal), crafted from solid teak wood. Ideal for holding the Holy Quran or heavy reference books comfortably during recitation and study.',
                    'specs' => ['Material' => 'Solid Teak Wood', 'Crafting' => 'Hand-carved Arabic geometric patterns', 'Foldable' => 'Yes', 'Finish' => 'Natural Lacquer'],
                    'image' => 'https://images.unsplash.com/photo-1609599006353-e629aaabfeae?q=80&w=800&auto=format&fit=crop',
                ],
                [
                    'name' => 'Handcrafted Wooden & Leather Bookmark Set (Pack of 3)',
                    'brand' => 'Alhakeem Crafts',
                    'price' => 3000,
                    'stock' => 60,
                    'description' => 'Premium set of 3 bookmarks featuring engraved calligraphic artwork and durable genuine leather tassels.',
                    'specs' => ['Includes' => '3 Bookmarks', 'Material' => 'Birch Wood & Genuine Leather Tassel', 'Length' => '15 cm'],
                    'image' => 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=800&auto=format&fit=crop',
                ],
                [
                    'name' => 'Clip-On LED Rechargeable Book Light',
                    'brand' => 'LuminaRead',
                    'price' => 5500,
                    'stock' => 40,
                    'description' => 'Flexible clip-on reading lamp with 3 color temperatures (warm, cool, daylight) and stepless brightness control for night reading without eye strain.',
                    'specs' => ['Battery' => '1000mAh Rechargeable (USB-C)', 'Modes' => '3 Color Temperatures', 'Flexible Neck' => '360 degree bendable'],
                    'image' => 'https://images.unsplash.com/photo-1583485088034-697b5bc36b30?q=80&w=800&auto=format&fit=crop',
                ],
                [
                    'name' => 'Premium 99-Bead Wooden Prayer Beads (Tasbih)',
                    'brand' => 'Al-Noor',
                    'price' => 4500,
                    'stock' => 50,
                    'description' => 'Smooth, hand-polished 99-bead tasbih made from natural sandalwood, with decorative tassel for daily dhikr.',
                    'specs' => ['Bead Count' => '99 Beads', 'Material' => 'Natural Sandalwood', 'Crafting' => 'Hand-strung with durable cord'],
                    'image' => 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?q=80&w=800&auto=format&fit=crop',
                ],
                [
                    'name' => 'Soft Padded Velvet Prayer Mat (Sajjadah)',
                    'brand' => 'Al-Haramain',
                    'price' => 15000,
                    'stock' => 30,
                    'description' => 'Ultra-soft memory foam padded velvet prayer mat with traditional mihrab motif, providing maximum joint comfort during prayer.',
                    'specs' => ['Material' => 'Velvet with Memory Foam Cushion', 'Size' => '80 cm x 120 cm', 'Anti-Slip' => 'Rubberized backing'],
                    'image' => 'https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=800&auto=format&fit=crop',
                ],
                [
                    'name' => 'Protective Canvas Book Sleeve & Tote Pouch',
                    'brand' => 'PaperCraft',
                    'price' => 4000,
                    'stock' => 45,
                    'description' => 'Padded heavy-duty canvas sleeve designed to protect hardcovers and paperbacks from creases, scratches, and spills while traveling.',
                    'specs' => ['Material' => 'Water-resistant Canvas', 'Pockets' => 'Front pocket for pens & bookmark', 'Fits' => 'Books up to 28cm x 20cm'],
                    'image' => 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?q=80&w=800&auto=format&fit=crop',
                ],
            ],
            'Stationery & School Supplies' => [
                [
                    'name' => 'PaperCraft A5 Hardcover Journal',
                    'brand' => 'PaperCraft',
                    'price' => 2500,
                    'stock' => 80,
                    'description' => 'Durable A5 hardcover ruled notebook with 200 bleed-resistant pages. Essential for students, scholars, and note-taking.',
                    'specs' => ['Material' => 'Hardcover, 100gsm Ruled Paper', 'Size' => 'A5', 'Pages' => '200'],
                    'image' => 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?q=80&w=800&auto=format&fit=crop',
                ],
                [
                    'name' => 'Faber-Castell Fine Liner Pen Set (10-Pack)',
                    'brand' => 'Faber-Castell',
                    'price' => 3500,
                    'stock' => 45,
                    'description' => 'Set of 10 smooth fine liner pens for writing, calligraphy, and marginal note-taking with water-based ink.',
                    'specs' => ['Set Size' => '10 colors', 'Tip' => 'Fine, 0.4mm', 'Ink' => 'Smudge-proof'],
                    'image' => 'https://images.unsplash.com/photo-1583485088034-697b5bc36b30?q=80&w=800&auto=format&fit=crop',
                ],
                [
                    'name' => 'Staedtler Geometry & Math Set',
                    'brand' => 'Staedtler',
                    'price' => 2000,
                    'stock' => 50,
                    'description' => 'Complete mathematical drawing set including precision compass, protractor, rulers, and set squares.',
                    'specs' => ['Includes' => 'Ruler, Protractor, Compass, Set Squares', 'Container' => 'Metal storage tin'],
                    'image' => 'https://images.unsplash.com/photo-1596496050827-8299e0220de1?q=80&w=800&auto=format&fit=crop',
                ],
                [
                    'name' => 'Moleskine Classic Ruled Journal',
                    'brand' => 'Moleskine',
                    'price' => 12000,
                    'stock' => 30,
                    'description' => 'The iconic thread-bound Moleskine journal featuring elastic closure, ribbon marker, and expandable inner pocket.',
                    'specs' => ['Size' => 'Large (13 x 21 cm)', 'Pages' => '240, Ruled', 'Closure' => 'Elastic Band'],
                    'image' => 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=800&auto=format&fit=crop',
                ],
                [
                    'name' => 'Casio Scientific Calculator FX-991ES Plus',
                    'brand' => 'Casio',
                    'price' => 15000,
                    'stock' => 25,
                    'description' => 'Advanced scientific calculator with 417 functions, natural textbook display, widely used by secondary and university students.',
                    'specs' => ['Functions' => '417', 'Display' => 'Natural Textbook Display', 'Power' => 'Solar + Battery'],
                    'image' => 'https://images.unsplash.com/photo-1568205612837-017257d2310a?q=80&w=800&auto=format&fit=crop',
                ],
            ],
        ];

        $totalProducts = 0;
        $totalStock = 0;

        foreach ($catalog as $categoryName => $items) {
            $category = Category::firstOrCreate(['name' => $categoryName], ['status' => 'Active']);

            foreach ($items as $u) {
                $product = Product::firstOrCreate(
                    ['name' => $u['name']],
                    [
                        'id' => (string) Str::uuid(),
                        'category_id' => $category->id,
                        'brand' => $u['brand'],
                        'price' => $u['price'],
                        'stock' => $u['stock'],
                        'description' => $u['description'],
                        'status' => 'In Stock',
                        'visibility' => 'Published',
                    ]
                );

                $totalProducts++;
                $totalStock += $u['stock'];

                if ($product->specifications()->count() === 0) {
                    foreach ($u['specs'] as $key => $val) {
                        $product->specifications()->create([
                            'key' => $key,
                            'value' => $val,
                        ]);
                    }
                }

                if ($product->images()->count() === 0) {
                    $product->images()->create([
                        'image_path' => $u['image'],
                        'is_primary' => true,
                    ]);
                }
            }
        }

        $this->command->info("Books & Accessories seeded successfully! {$totalProducts} products across " . count($catalog) . " categories.");
    }
}
