<?php

namespace App\Http\Controllers;

use App\Services\CategoryService;
use App\Services\ProductService;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class GuestController extends Controller
{
    public function __construct(
        protected ProductService $productService,
        protected CategoryService $categoryService
    ) {}

    /**
     * Display the home page with featured products.
     */
    public function index(Request $request): Response
    {
        $categories = $this->categoryService->getActiveCategories();

        $filters = [
            'search' => $request->get('search'),
            'category_id' => $request->get('category_id') ? (int) $request->get('category_id') : null,
            'is_active' => true,
        ];

        $perPage = $request->get('per_page', 12);
        $products = $this->productService->getPaginatedProducts($filters, $perPage);

        return Inertia::render('index', [
            'products' => $products,
            'categories' => $categories,
            'filters' => [
                'search' => $request->get('search'),
                'category_id' => $request->get('category_id') ? (int) $request->get('category_id') : null,
            ],
        ]);
    }

    /**
     * Display all products with pagination and lazy loading.
     */
    public function products(Request $request): Response
    {
        $filters = [
            'search' => $request->get('search'),
            'category_id' => $request->get('category_id'),
            'is_active' => true,
        ];

        $perPage = $request->get('per_page', 12);
        $products = $this->productService->getPaginatedProducts($filters, $perPage);

        return Inertia::render('products', [
            'products' => $products,
            'filters' => $filters,
        ]);
    }

    /**
     * Display a single product.
     */
    public function showProduct(string $slug): Response
    {
        $product = $this->productService->getProductBySlug($slug);

        if (!$product || !$product->is_active) {
            abort(404);
        }

        $product->load('category');

        $relatedProducts = $this->productService->getRelatedProducts($product, 4);

        return Inertia::render('product-detail', [
            'product' => $product,
            'relatedProducts' => $relatedProducts,
        ]);
    }

    /**
     * Display categories page.
     */
    public function categories(Request $request): Response
    {
        $perPage = $request->get('per_page', 12);
        $categories = $this->categoryService->getPaginatedActiveCategories($perPage);

        return Inertia::render('categories', [
            'categories' => $categories,
        ]);
    }

    /**
     * Display products by category.
     */
    public function categoryProducts(Request $request, string $slug): Response
    {
        $category = $this->categoryService->getCategoryBySlug($slug);

        if (!$category || !$category->is_active) {
            abort(404);
        }

        $filters = [
            'search' => $request->get('search'),
            'category_id' => $category->id,
            'is_active' => true,
        ];

        $perPage = $request->get('per_page', 12);
        $products = $this->productService->getPaginatedProducts($filters, $perPage);

        return Inertia::render('category-products', [
            'category' => $category,
            'products' => $products,
            'filters' => $filters,
        ]);
    }
}

