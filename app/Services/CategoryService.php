<?php

namespace App\Services;

use App\Models\Category;
use Illuminate\Support\Facades\Storage;

class CategoryService
{
    public function getAllCategories(array $filters = [])
    {
        $query = Category::withCount('products');

        if (!empty($filters['search'])) {
            $query->where('name', 'like', "%{$filters['search']}%");
        }

        if (isset($filters['is_active'])) {
            $query->where('is_active', $filters['is_active']);
        }

        return $query->latest()->paginate(15);
    }

    public function getActiveCategories()
    {
        return Category::active()
            ->withCount('products')
            ->orderBy('name')
            ->get();
    }

    public function getPaginatedActiveCategories(int $perPage = 12)
    {
        return Category::active()
            ->withCount('products')
            ->orderBy('name')
            ->paginate($perPage);
    }

    public function getCategoryBySlug(string $slug): ?Category
    {
        return Category::where('slug', $slug)->first()
            ?? Category::where('id', $slug)->first();
    }

    public function createCategory(array $data): Category
    {
        if (isset($data['image']) && $data['image'] instanceof \Illuminate\Http\UploadedFile) {
            $path = $data['image']->store('categories', 'public');
            $data['image'] = Storage::url($path);
        } else {
            unset($data['image']);
        }

        return Category::create($data);
    }

    public function updateCategory(Category $category, array $data): Category
    {
        if (isset($data['remove_image']) && $data['remove_image']) {
            if ($category->image) {
                $this->deleteImage($category->image);
            }
            $data['image'] = null;
        }

        if (isset($data['image']) && $data['image'] instanceof \Illuminate\Http\UploadedFile) {
            if ($category->image) {
                $this->deleteImage($category->image);
            }

            $path = $data['image']->store('categories', 'public');
            $data['image'] = Storage::url($path);
        } else {
            unset($data['image']);
        }

        unset($data['remove_image']);

        $category->update($data);
        return $category;
    }

    public function deleteCategory(Category $category): bool
    {
        if ($category->image) {
            $this->deleteImage($category->image);
        }

        return $category->delete();
    }

    public function toggleActive(Category $category): Category
    {
        $category->update(['is_active' => !$category->is_active]);
        return $category;
    }

    /**
     * Delete image from storage
     */
    private function deleteImage(string $imageUrl): void
    {
        $path = str_replace('/storage/', '', parse_url($imageUrl, PHP_URL_PATH));
        Storage::disk('public')->delete($path);
    }
}

