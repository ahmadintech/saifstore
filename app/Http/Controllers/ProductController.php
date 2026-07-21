<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ProductController extends Controller
{
    public function index()
    {
        return Inertia::render('Dashboard/Products', [
            'products' => Product::with(['category', 'images'])->get()
        ]);
    }

    public function create()
    {
        return Inertia::render('Dashboard/ProductCreate', [
            'categories' => \App\Models\Category::all()
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'brand' => 'nullable|string|max:255',
            'price' => 'required|numeric|min:0',
            'stock' => 'required|integer|min:0',
            'description' => 'nullable|string',
            'category_id' => 'required|exists:categories,id',
            'status' => 'required|string',
            'visibility' => 'required|string',
            'specifications' => 'nullable|array',
            'specifications.*.key' => 'required_with:specifications|string',
            'specifications.*.value' => 'required_with:specifications|string',
            'images' => 'nullable|array',
            'images.*' => 'file|mimes:jpeg,png,jpg,gif,svg,webp,avif|max:5120',
            'shipping_info' => 'nullable|string|max:255',
            'warranty_info' => 'nullable|string|max:255',
            'return_policy' => 'nullable|string|max:255',
        ]);

        $product = Product::create([
            'name' => $validated['name'],
            'brand' => $validated['brand'] ?? null,
            'price' => $validated['price'],
            'stock' => $validated['stock'],
            'description' => $validated['description'] ?? null,
            'category_id' => $validated['category_id'],
            'status' => $validated['status'],
            'visibility' => $validated['visibility'],
            'shipping_info' => $validated['shipping_info'] ?? null,
            'warranty_info' => $validated['warranty_info'] ?? null,
            'return_policy' => $validated['return_policy'] ?? null,
        ]);

        if (!empty($validated['specifications'])) {
            foreach ($validated['specifications'] as $spec) {
                if (!empty($spec['key']) && !empty($spec['value'])) {
                    $product->specifications()->create([
                        'key' => $spec['key'],
                        'value' => $spec['value']
                    ]);
                }
            }
        }

        if ($request->hasFile('images')) {
            $isFirst = true;
            foreach ($request->file('images') as $image) {
                $path = $image->store('products', 'public');
                $product->images()->create([
                    'image_path' => $path,
                    'is_primary' => $isFirst
                ]);
                $isFirst = false;
            }
        }

        return redirect()->route('dashboard.products');
    }

    public function edit(Product $product)
    {
        $product->load(['images', 'specifications']);
        return Inertia::render('Dashboard/ProductCreate', [
            'categories' => \App\Models\Category::all(),
            'product' => $product
        ]);
    }

    public function update(Request $request, Product $product)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'brand' => 'nullable|string|max:255',
            'price' => 'required|numeric|min:0',
            'stock' => 'required|integer|min:0',
            'description' => 'nullable|string',
            'category_id' => 'required|exists:categories,id',
            'status' => 'required|string',
            'visibility' => 'required|string',
            'specifications' => 'nullable|array',
            'specifications.*.key' => 'required_with:specifications|string',
            'specifications.*.value' => 'required_with:specifications|string',
            'images' => 'nullable|array',
            'images.*' => 'file|mimes:jpeg,png,jpg,gif,svg,webp,avif|max:5120',
            'shipping_info' => 'nullable|string|max:255',
            'warranty_info' => 'nullable|string|max:255',
            'return_policy' => 'nullable|string|max:255',
        ]);

        $product->update([
            'name' => $validated['name'],
            'brand' => $validated['brand'] ?? null,
            'price' => $validated['price'],
            'stock' => $validated['stock'],
            'description' => $validated['description'] ?? null,
            'category_id' => $validated['category_id'],
            'status' => $validated['status'],
            'visibility' => $validated['visibility'],
            'shipping_info' => $validated['shipping_info'] ?? null,
            'warranty_info' => $validated['warranty_info'] ?? null,
            'return_policy' => $validated['return_policy'] ?? null,
        ]);

        if (isset($validated['specifications'])) {
            $product->specifications()->delete(); // basic sync
            foreach ($validated['specifications'] as $spec) {
                if (!empty($spec['key']) && !empty($spec['value'])) {
                    $product->specifications()->create([
                        'key' => $spec['key'],
                        'value' => $spec['value']
                    ]);
                }
            }
        }

        if ($request->hasFile('images')) {
            $product->images()->delete(); // Delete old image records if new ones uploaded
            $isFirst = true;
            foreach ($request->file('images') as $image) {
                $path = $image->store('products', 'public');
                $product->images()->create([
                    'image_path' => $path,
                    'is_primary' => $isFirst
                ]);
                $isFirst = false;
            }
        }

        return redirect()->route('dashboard.products');
    }

    public function destroy(Product $product)
    {
        $product->delete();
        return redirect()->back();
    }
}
