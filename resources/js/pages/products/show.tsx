import { Head, Link, router } from '@inertiajs/react';
import { ArrowLeft, Edit, Trash2, Eye, EyeOff, Package } from 'lucide-react';
import AdminLayout from '@/layouts/admin-layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Product } from '@/types/models';
import products from '@/routes/products';
import admin from '@/routes/admin';

interface Props {
  product: Product;
}

export default function ProductShow({ product }: Props) {
  const handleDelete = () => {
    if (confirm('Are you sure you want to delete this product?')) {
      router.delete(products.destroy.url(product.id));
    }
  };

  const toggleActive = () => {
    router.patch(
      products.toggleActive.url(product.id),
      {},
      {
        preserveScroll: true,
      }
    );
  };

  return (
    <AdminLayout>
      <Head title={product.name} />

      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Link href={products.index.url()}>
            <Button variant="outline" size="icon">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div className="flex-1">
            <div className="flex items-center gap-3">
              <h2 className="text-3xl font-bold tracking-tight">{product.name}</h2>
              <Badge variant={product.is_active ? 'default' : 'secondary'}>
                {product.is_active ? 'Active' : 'Inactive'}
              </Badge>
            </div>
            <p className="text-muted-foreground">Product details and information</p>
          </div>
          <div className="flex gap-2">
            <Link href={products.edit.url(product.id)}>
              <Button variant="outline">
                <Edit className="mr-2 h-4 w-4" />
                Edit
              </Button>
            </Link>
            <Button variant="outline" onClick={toggleActive}>
              {product.is_active ? (
                <EyeOff className="mr-2 h-4 w-4" />
              ) : (
                <Eye className="mr-2 h-4 w-4" />
              )}
              {product.is_active ? 'Deactivate' : 'Activate'}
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
              <CardTitle>Product Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Name</p>
                <p className="text-lg">{product.name}</p>
              </div>
              {product.description && (
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Description</p>
                  <p className="text-sm">{product.description}</p>
                </div>
              )}
              <div>
                <p className="text-sm font-medium text-muted-foreground">Category</p>
                {product.category ? (
                  <Link href={admin.categories.show.url(product.category.id)}>
                    <Badge variant="outline" className="mt-1 cursor-pointer hover:bg-accent">
                      {product.category.name}
                    </Badge>
                  </Link>
                ) : (
                  <p className="text-sm">Uncategorized</p>
                )}
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Price</p>
                  <p className="text-2xl font-bold">
                    ${typeof product.price === 'number' ? product.price.toFixed(2) : product.price}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Stock</p>
                  <p className="flex items-center gap-2 text-2xl font-bold">
                    <Package className="h-5 w-5" />
                    {product.stock_quantity}
                  </p>
                </div>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Status</p>
                <Badge variant={product.is_active ? 'default' : 'secondary'} className="mt-1">
                  {product.is_active ? 'Active' : 'Inactive'}
                </Badge>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Product Images</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3">
                {product.images && product.images.length > 0 ? (
                  product.images.map((image, index) => (
                    <div key={index} className="aspect-square overflow-hidden rounded-lg border">
                      <img
                        src={image}
                        alt={`${product.name} - Image ${index + 1}`}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  ))
                ) : (
                  <div className="aspect-square overflow-hidden rounded-lg border bg-secondary">
                    <img
                      src="/placeholder.svg"
                      alt={product.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
}

