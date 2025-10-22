import { Head, Link, useForm } from '@inertiajs/react';
import { FormEventHandler, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import AdminLayout from '@/layouts/admin-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import InputError from '@/components/input-error';
import SingleImageUpload from '@/components/single-image-upload';
import type { Category } from '@/types/models';
import admin from '@/routes/admin';

interface Props {
  category: Category;
}

export default function CategoryEdit({ category }: Props) {
  const [existingImage, setExistingImage] = useState<string | undefined>(
    category.image
  );
  
  const { data, setData, post, processing, errors } = useForm<{
    name: string;
    description: string;
    image: File | null;
    remove_image: boolean;
    is_active: boolean;
    _method: string;
  }>({
    name: category.name || '',
    description: category.description || '',
    image: null,
    remove_image: false,
    is_active: category.is_active,
    _method: 'PUT',
  });

  const submit: FormEventHandler = (e) => {
    e.preventDefault();
    post(admin.categories.update.url(category.id));
  };

  const handleRemoveExisting = () => {
    setExistingImage(undefined);
    setData('remove_image', true);
  };

  return (
    <AdminLayout>
      <Head title={`Edit ${category.name}`} />

      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Link href={admin.categories.index.url()}>
            <Button variant="outline" size="icon">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Edit Category</h2>
            <p className="text-muted-foreground">Update category information</p>
          </div>
        </div>

        <Card className="max-w-2xl">
          <CardHeader>
            <CardTitle>Category Information</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={submit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name">
                  Category Name <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="name"
                  value={data.name}
                  onChange={(e) => setData('name', e.target.value)}
                  placeholder="e.g., Electronics, Fashion, Home"
                  required
                  autoFocus
                />
                <InputError message={errors.name} />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={data.description}
                  onChange={(e) => setData('description', e.target.value)}
                  placeholder="Enter category description"
                  rows={4}
                />
                <InputError message={errors.description} />
              </div>

              <div className="space-y-2">
                <Label htmlFor="image">Category Image</Label>
                <SingleImageUpload
                  value={data.image}
                  onChange={(file) => setData('image', file)}
                  maxSize={5}
                  existingImage={existingImage}
                  onRemoveExisting={handleRemoveExisting}
                />
                <InputError message={errors.image} />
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
                  Active (category is visible and can be used)
                </Label>
              </div>
              <InputError message={errors.is_active} />

              <div className="flex gap-2">
                <Button type="submit" disabled={processing}>
                  Update Category
                </Button>
                <Link href={admin.categories.index.url()}>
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

