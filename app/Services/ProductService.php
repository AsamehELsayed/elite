<?php

namespace App\Services;

use App\Models\Product;
use Illuminate\Support\Facades\Storage;

class ProductService
{
    public function getAllProducts(array $filters = [], ?int $limit = null)
    {
        $query = Product::with('category');

        if (!empty($filters['search'])) {
            $query->where('name', 'like', "%{$filters['search']}%");
        }

        if (!empty($filters['category_id'])) {
            $query->where('category_id', $filters['category_id']);
        }

        if (isset($filters['is_active'])) {
            $query->where('is_active', $filters['is_active']);
        }

        $query->latest();

        return $limit ? $query->limit($limit)->get() : $query->paginate(15);
    }

    public function getPaginatedProducts(array $filters = [], int $perPage = 12)
    {
        $query = Product::with('category');

        if (!empty($filters['search'])) {
            $query->where(function($q) use ($filters) {
                $q->where('name', 'like', "%{$filters['search']}%")
                  ->orWhere('description', 'like', "%{$filters['search']}%");
            });
        }

        if (!empty($filters['category_id'])) {
            $query->where('category_id', $filters['category_id']);
        }

        if (isset($filters['is_active'])) {
            $query->where('is_active', $filters['is_active']);
        }

        return $query->latest()->paginate($perPage);
    }

    public function getProductBySlug(string $slug): ?Product
    {
        return Product::where('slug', $slug)->first()
            ?? Product::where('id', $slug)->first();
    }

    public function getRelatedProducts(Product $product, int $limit = 4)
    {
        return Product::where('category_id', $product->category_id)
            ->where('id', '!=', $product->id)
            ->where('is_active', true)
            ->inRandomOrder()
            ->limit($limit)
            ->get();
    }

    public function createProduct(array $data): Product
    {
        if (isset($data['images']) && is_array($data['images'])) {
            $imagePaths = [];
            foreach ($data['images'] as $image) {
                if ($image instanceof \Illuminate\Http\UploadedFile) {
                    $path = $image->store('products', 'public');
                    $imagePaths[] = Storage::url($path);
                }
            }
            $data['images'] = $imagePaths;
        } else {
            $data['images'] = [];
        }

        return Product::create($data);
    }

    public function updateProduct(Product $product, array $data): Product
    {
        $existingImages = $data['existing_images'] ?? [];
        $newImages = $data['images'] ?? [];

        $imagePaths = [];

        if (is_array($existingImages)) {
            $imagePaths = array_merge($imagePaths, $existingImages);
        }

        if (is_array($newImages)) {
            foreach ($newImages as $image) {
                if ($image instanceof \Illuminate\Http\UploadedFile) {
                    $path = $image->store('products', 'public');
                    $imagePaths[] = Storage::url($path);
                }
            }
        }

        $data['images'] = $imagePaths;

        unset($data['existing_images']);

        $product->update($data);
        return $product;
    }

    public function deleteProduct(Product $product): bool
    {
        if ($product->images && is_array($product->images)) {
            foreach ($product->images as $imageUrl) {
                $path = str_replace('/storage/', '', parse_url($imageUrl, PHP_URL_PATH));
                Storage::disk('public')->delete($path);
            }
        }

        return $product->delete();
    }

    public function toggleActive(Product $product): Product
    {
        $product->update(['is_active' => !$product->is_active]);
        return $product;
    }

    public function updateStock(Product $product, int $quantity): Product
    {
        $product->update(['stock_quantity' => $quantity]);
        return $product;
    }
}

