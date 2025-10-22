import { Head, Link, router } from '@inertiajs/react';
import { ArrowLeft, Edit, Trash2, Eye, EyeOff } from 'lucide-react';
import AdminLayout from '@/layouts/admin-layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Category, Product } from '@/types/models';
import admin from '@/routes/admin';
import products from '@/routes/products';

interface Props {
  category: Category & { products?: Product[] };
}

export default function CategoryShow({ category }: Props) {
  const handleDelete = () => {
    if (confirm('Are you sure you want to delete this category?')) {
      router.delete(admin.categories.destroy.url(category.id));
    }
  };

  const toggleActive = () => {
    router.patch(admin.categories.toggleActive.url(category.id), {}, {
      preserveScroll: true,
    });
  };

  return (
    <AdminLayout>
      <Head title={category.name} />

      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Link href={admin.categories.index.url()}>
            <Button variant="outline" size="icon">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div className="flex-1">
            <div className="flex items-center gap-3">
              <h2 className="text-3xl font-bold tracking-tight">{category.name}</h2>
              <Badge variant={category.is_active ? 'default' : 'secondary'}>
                {category.is_active ? 'Active' : 'Inactive'}
              </Badge>
            </div>
            <p className="text-muted-foreground">Category details and products</p>
          </div>
          <div className="flex gap-2">
            <Link href={admin.categories.edit.url(category.id)}>
              <Button variant="outline">
                <Edit className="mr-2 h-4 w-4" />
                Edit
              </Button>
            </Link>
            <Button variant="outline" onClick={toggleActive}>
              {category.is_active ? (
                <EyeOff className="mr-2 h-4 w-4" />
              ) : (
                <Eye className="mr-2 h-4 w-4" />
              )}
              {category.is_active ? 'Deactivate' : 'Activate'}
            </Button>
            <Button variant="destructive" onClick={handleDelete}>
              <Trash2 className="mr-2 h-4 w-4" />
              Delete
            </Button>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Category Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {category.image && (
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-2">Image</p>
                  <div className="aspect-video overflow-hidden rounded-lg border">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              )}
              <div>
                <p className="text-sm font-medium text-muted-foreground">Name</p>
                <p className="text-lg">{category.name}</p>
              </div>
              {category.description && (
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Description</p>
                  <p className="text-sm">{category.description}</p>
                </div>
              )}
              <div>
                <p className="text-sm font-medium text-muted-foreground">Status</p>
                <Badge variant={category.is_active ? 'default' : 'secondary'} className="mt-1">
                  {category.is_active ? 'Active' : 'Inactive'}
                </Badge>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Products</p>
                <p className="text-lg">{category.products_count || category.products?.length || 0}</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Recent Products</CardTitle>
            </CardHeader>
            <CardContent>
              {category.products && category.products.length > 0 ? (
                <div className="space-y-3">
                  {category.products.map((product) => (
                    <Link key={product.id} href={products.show.url(product.id)}>
                      <div className="flex items-center justify-between rounded-lg border p-3 hover:bg-accent">
                        <div>
                          <p className="font-medium">{product.name}</p>
                          <p className="text-sm text-muted-foreground">
                            ${typeof product.price === 'number' ? product.price.toFixed(2) : product.price}
                          </p>
                        </div>
                        <Badge variant={product.is_active ? 'default' : 'secondary'}>
                          {product.is_active ? 'Active' : 'Inactive'}
                        </Badge>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">No products in this category yet</p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
}

