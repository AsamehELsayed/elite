<?php

namespace Database\Seeders;

use App\Models\Product;
use App\Models\Category;
use Illuminate\Database\Seeder;

class ProductSeeder extends Seeder
{
    public function run(): void
    {
        $electronics = Category::where('name', 'Electronics')->first();
        $clothing = Category::where('name', 'Clothing')->first();
        $books = Category::where('name', 'Books')->first();
        $homeGarden = Category::where('name', 'Home & Garden')->first();
        $sports = Category::where('name', 'Sports')->first();

        $products = [
            [
                'name' => 'Wireless Headphones',
                'description' => 'High-quality wireless headphones with noise cancellation',
                'price' => 129.99,
                'stock_quantity' => 50,
                'category_id' => $electronics?->id,
                'is_active' => true,
            ],
            [
                'name' => 'Smart Watch',
                'description' => 'Fitness tracking smartwatch with heart rate monitor',
                'price' => 249.99,
                'stock_quantity' => 30,
                'category_id' => $electronics?->id,
                'is_active' => true,
            ],
            [
                'name' => 'Cotton T-Shirt',
                'description' => '100% cotton comfortable t-shirt',
                'price' => 19.99,
                'stock_quantity' => 100,
                'category_id' => $clothing?->id,
                'is_active' => true,
            ],
            [
                'name' => 'Denim Jeans',
                'description' => 'Classic blue denim jeans',
                'price' => 49.99,
                'stock_quantity' => 75,
                'category_id' => $clothing?->id,
                'is_active' => true,
            ],
            [
                'name' => 'Programming in Python',
                'description' => 'Complete guide to Python programming',
                'price' => 39.99,
                'stock_quantity' => 40,
                'category_id' => $books?->id,
                'is_active' => true,
            ],
            [
                'name' => 'Coffee Maker',
                'description' => 'Automatic coffee maker with timer',
                'price' => 89.99,
                'stock_quantity' => 25,
                'category_id' => $homeGarden?->id,
                'is_active' => true,
            ],
            [
                'name' => 'Yoga Mat',
                'description' => 'Non-slip yoga mat with carrying strap',
                'price' => 29.99,
                'stock_quantity' => 60,
                'category_id' => $sports?->id,
                'is_active' => true,
            ],
            [
                'name' => 'Basketball',
                'description' => 'Official size basketball',
                'price' => 24.99,
                'stock_quantity' => 45,
                'category_id' => $sports?->id,
                'is_active' => true,
            ],
            [
                'name' => 'LED Desk Lamp',
                'description' => 'Adjustable LED desk lamp with USB port',
                'price' => 34.99,
                'stock_quantity' => 35,
                'category_id' => $homeGarden?->id,
                'is_active' => true,
            ],
            [
                'name' => 'Wireless Mouse',
                'description' => 'Ergonomic wireless mouse',
                'price' => 19.99,
                'stock_quantity' => 80,
                'category_id' => $electronics?->id,
                'is_active' => true,
            ],
        ];

        foreach ($products as $product) {
            Product::create($product);
        }
    }
}
