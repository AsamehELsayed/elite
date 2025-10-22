import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';
import { Plus, Search, Edit, Trash2, Eye, EyeOff } from 'lucide-react';
import AdminLayout from '@/layouts/admin-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Category, PaginatedData } from '@/types/models';
import admin from '@/routes/admin';

interface Props {
  categories: PaginatedData<Category>;
  filters: {
    search?: string;
    is_active?: string;
  };
}

export default function CategoriesIndex({ categories, filters }: Props) {
  const [search, setSearch] = useState(filters.search || '');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    router.get(admin.categories.index.url(), { search }, { preserveState: true });
  };

  const handleDelete = (id: number) => {
    if (confirm('Are you sure you want to delete this category?')) {
      router.delete(admin.categories.destroy.url(id), {
        preserveScroll: true,
      });
    }
  };

  const toggleActive = (id: number) => {
    router.patch(
      admin.categories.toggleActive.url(id),
      {},
      {
        preserveScroll: true,
      }
    );
  };

  return (
    <AdminLayout>
      <Head title="Categories" />

      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Categories</h2>
            <p className="text-muted-foreground">Manage your product categories</p>
          </div>
          <Link href={admin.categories.create.url()}>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Category
            </Button>
          </Link>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Search Categories</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSearch} className="flex gap-2">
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
              <Button type="submit">Search</Button>
              {filters.search && (
                <Link href={admin.categories.index.url()}>
                  <Button variant="outline">Clear</Button>
                </Link>
              )}
            </form>
          </CardContent>
        </Card>

        <div>
          <h3 className="mb-4 text-xl font-bold">
            All Categories ({categories.total})
          </h3>
          {categories.data.length === 0 ? (
            <Card>
              <CardContent className="py-12">
                <p className="text-center text-muted-foreground">
                  {filters.search ? 'No categories found' : 'No categories yet'}
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {categories.data.map((category) => (
                <Card
                  key={category.id}
                  className={!category.is_active ? 'opacity-60' : ''}
                >
                  <CardContent className="p-4">
                    <div className="mb-3 aspect-video overflow-hidden rounded-md bg-secondary">
                      {category.image ? (
                        <img
                          src={category.image}
                          alt={category.name}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center text-4xl font-bold text-muted-foreground">
                          {category.name.charAt(0)}
                        </div>
                      )}
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0 flex-1">
                          <h4 className="truncate text-lg font-semibold">
                            {category.name}
                          </h4>
                          {category.description && (
                            <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                              {category.description}
                            </p>
                          )}
                          <p className="mt-1 text-xs text-muted-foreground">
                            {category.products_count || 0} products
                          </p>
                        </div>
                        <Badge variant={category.is_active ? 'default' : 'secondary'}>
                          {category.is_active ? 'Active' : 'Inactive'}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-2 pt-2">
                        <Link href={admin.categories.edit.url(category.id)}>
                          <Button variant="outline" size="sm">
                            <Edit className="mr-1 h-4 w-4" />
                            Edit
                          </Button>
                        </Link>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => toggleActive(category.id)}
                        >
                          {category.is_active ? (
                            <EyeOff className="mr-1 h-4 w-4" />
                          ) : (
                            <Eye className="mr-1 h-4 w-4" />
                          )}
                          {category.is_active ? 'Deactivate' : 'Activate'}
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDelete(category.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {/* Pagination */}
          {categories.last_page > 1 && (
            <div className="mt-6 flex justify-center gap-2">
              {categories.links.map((link, index) => (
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

