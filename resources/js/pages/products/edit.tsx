import { Head, Link, useForm } from '@inertiajs/react';
import { FormEventHandler, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import AdminLayout from '@/layouts/admin-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import InputError from '@/components/input-error';
import MultiImageUpload from '@/components/multi-image-upload';
import type { Product, Category } from '@/types/models';
import products from '@/routes/products';

interface Props {
  product: Product;
  categories: Category[];
}

export default function ProductEdit({ product, categories }: Props) {
  const [existingImages, setExistingImages] = useState<string[]>(
    Array.isArray(product.images) ? product.images : []
  );

  const { data, setData, post, processing, errors } = useForm<{
    name: string;
    description: string;
    price: string;
    stock_quantity: string;
    category_id: string;
    is_active: boolean;
    images: File[];
    existing_images: string[];
    _method: string;
  }>({
    name: product.name || '',
    description: product.description || '',
    price: product.price.toString() || '',
    stock_quantity: product.stock_quantity.toString() || '0',
    category_id: product.category_id?.toString() || '',
    is_active: product.is_active,
    images: [],
    existing_images: existingImages,
    _method: 'PUT',
  });

  const handleRemoveExistingImage = (index: number) => {
    const newExistingImages = existingImages.filter((_, i) => i !== index);
    setExistingImages(newExistingImages);
    setData('existing_images', newExistingImages);
  };

  const submit: FormEventHandler = (e) => {
    e.preventDefault();
    post(products.update.url(product.id));
  };

  return (
    <AdminLayout>
      <Head title={`Edit ${product.name}`} />

      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Link href={products.index.url()}>
            <Button variant="outline" size="icon">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Edit Product</h2>
            <p className="text-muted-foreground">Update product information</p>
          </div>
        </div>

        <Card className="max-w-2xl">
          <CardHeader>
            <CardTitle>Product Information</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={submit} className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">
                    Product Name <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="name"
                    value={data.name}
                    onChange={(e) => setData('name', e.target.value)}
                    placeholder="Enter product name"
                    required
                    autoFocus
                  />
                  <InputError message={errors.name} />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="category_id">Category</Label>
                  <Select
                    value={data.category_id || 'none'}
                    onValueChange={(value) => setData('category_id', value === 'none' ? '' : value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">No Category</SelectItem>
                      {categories.map((category) => (
                        <SelectItem key={category.id} value={category.id.toString()}>
                          {category.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <InputError message={errors.category_id} />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="price">
                    Price <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="price"
                    type="number"
                    step="0.01"
                    min="0"
                    value={data.price}
                    onChange={(e) => setData('price', e.target.value)}
                    placeholder="0.00"
                    required
                  />
                  <InputError message={errors.price} />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="stock_quantity">
                    Stock Quantity <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="stock_quantity"
                    type="number"
                    min="0"
                    value={data.stock_quantity}
                    onChange={(e) => setData('stock_quantity', e.target.value)}
                    placeholder="0"
                    required
                  />
                  <InputError message={errors.stock_quantity} />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={data.description}
                  onChange={(e) => setData('description', e.target.value)}
                  placeholder="Enter product description"
                  rows={4}
                />
                <InputError message={errors.description} />
              </div>

              <div className="space-y-2">
                <Label htmlFor="images">Product Images (Optional)</Label>
                <MultiImageUpload
                  value={data.images}
                  onChange={(files) => setData('images', files)}
                  existingImages={existingImages}
                  onRemoveExisting={handleRemoveExistingImage}
                  maxFiles={5}
                  maxSize={5}
                />
                <InputError message={errors.images} />
              </div>

              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="is_active"
                  checked={data.is_active}
                  onChange={(e) => setData('is_active', e.target.checked)}
                  className="h-4 w-4 rounded border-gray-300"
                />
                <Label htmlFor="is_active" className="cursor-pointer font-normal">
                  Active (product is visible and available for purchase)
                </Label>
              </div>
              <InputError message={errors.is_active} />

              <div className="flex gap-2">
                <Button type="submit" disabled={processing}>
                  Update Product
                </Button>
                <Link href={products.index.url()}>
                  <Button type="button" variant="outline">
                    Cancel
                  </Button>
                </Link>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}

