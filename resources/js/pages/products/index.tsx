import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';
import { Plus, Search, Edit, Trash2, Eye, EyeOff, Filter } from 'lucide-react';
import AdminLayout from '@/layouts/admin-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import type { Product, Category, PaginatedData } from '@/types/models';
import productsRoutes from '@/routes/products';

interface Props {
  products: PaginatedData<Product>;
  categories: Category[];
  filters: {
    search?: string;
    category_id?: string;
    is_active?: string;
  };
}

export default function ProductsIndex({ products, categories, filters }: Props) {
  const [search, setSearch] = useState(filters.search || '');
  const [categoryId, setCategoryId] = useState(filters.category_id || 'all');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    router.get(
      productsRoutes.index.url(),
      { search, category_id: categoryId === 'all' ? undefined : categoryId },
      { preserveState: true }
    );
  };

  const handleDelete = (id: number) => {
    if (confirm('Are you sure you want to delete this product?')) {
      router.delete(productsRoutes.destroy.url(id), {
        preserveScroll: true,
      });
    }
  };

  const toggleActive = (id: number) => {
    router.patch(
      productsRoutes.toggleActive.url(id),
      {},
      {
        preserveScroll: true,
      }
    );
  };

  return (
    <AdminLayout>
      <Head title="Products" />

      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Products</h2>
            <p className="text-muted-foreground">Manage your product catalog</p>
          </div>
          <Link href={productsRoutes.create.url()}>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Product
            </Button>
          </Link>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Filter className="h-5 w-5" />
              Search & Filter Products
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSearch} className="flex flex-col gap-4 md:flex-row">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search by name or description..."
                  className="pl-10"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <Select value={categoryId} onValueChange={setCategoryId}>
                <SelectTrigger className="w-full md:w-[200px]">
                  <SelectValue placeholder="All Categories" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {categories.map((category) => (
                    <SelectItem key={category.id} value={category.id.toString()}>
                      {category.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button type="submit">Search</Button>
              {(filters.search || filters.category_id) && (
                <Link href={productsRoutes.index.url()}>
                  <Button variant="outline">Clear</Button>
                </Link>
              )}
            </form>
          </CardContent>
        </Card>

        <div>
          <h3 className="mb-4 text-xl font-bold">
            All Products ({products.total})
          </h3>
          {products.data.length === 0 ? (
            <Card>
              <CardContent className="py-12">
                <p className="text-center text-muted-foreground">
                  {filters.search ? 'No products found' : 'No products yet'}
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {products.data.map((product) => (
                <Link href={productsRoutes.show.url(product.id)} key={product.id}>
                <Card
                  key={product.id}
                  className={!product.is_active ? 'opacity-60' : ''}
                >
                  <CardContent className="p-4">
                    <div className="mb-3 aspect-square overflow-hidden rounded-md bg-secondary">
                      <img
                        src={product.images && product.images.length > 0 ? product.images[0] : '/placeholder.svg'}
                        alt={product.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0 flex-1">
                          <p className="mb-1 text-xs uppercase tracking-wider text-muted-foreground">
                            {product.category?.name || 'Uncategorized'}
                          </p>
                          <h4 className="truncate font-semibold">{product.name}</h4>
                          {product.description && (
                            <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                              {product.description}
                            </p>
                          )}
                          <div className="mt-2 flex items-center justify-between">
                            <p className="text-lg font-bold">
                              ${typeof product.price === 'number' ? product.price.toFixed(2) : product.price}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              Stock: {product.stock_quantity}
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 border-t pt-2">
                        <Badge variant={product.is_active ? 'default' : 'secondary'} className="text-xs">
                          {product.is_active ? 'Active' : 'Inactive'}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-2">
                        <Link href={productsRoutes.edit.url(product.id)} className="flex-1">
                          <Button variant="outline" size="sm" className="w-full">
                            <Edit className="mr-1 h-3 w-3" />
                            Edit
                          </Button>
                        </Link>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => toggleActive(product.id)}
                        >
                          {product.is_active ? (
                            <EyeOff className="h-3 w-3" />
                          ) : (
                            <Eye className="h-3 w-3" />
                          )}
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDelete(product.id)}
                        >
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                </Link>
              ))}
            </div>
          )}

          {/* Pagination */}
          {products.last_page > 1 && (
            <div className="mt-6 flex justify-center gap-2">
              {products.links.map((link, index) => (
                <Button
                  key={index}
                  variant={link.active ? 'default' : 'outline'}
                  size="sm"
                  disabled={!link.url}
                  onClick={() => link.url && router.get(link.url)}
                  dangerouslySetInnerHTML={{ __html: link.label }}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}
