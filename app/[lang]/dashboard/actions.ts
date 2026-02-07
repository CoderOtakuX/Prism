'use server';

import { createClient } from '@/utils/supabase/server';
import { revalidatePath } from 'next/cache';

export async function createProduct(formData: FormData) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        return { success: false, message: 'Unauthorized' };
    }

    const name = formData.get('name') as string;
    const description = formData.get('description') as string;
    const price = parseFloat(formData.get('price') as string);
    const imageFile = formData.get('image') as File | null;
    const productFile = formData.get('file') as File | null;

    let imageUrl = '';
    let fileUrl = '';

    try {
        // Upload Image
        if (imageFile && imageFile.size > 0) {
            const fileExt = imageFile.name.split('.').pop();
            const fileName = `${user.id}/${Date.now()}-image.${fileExt}`;
            const { error: uploadError } = await supabase.storage
                .from('product-assets')
                .upload(fileName, imageFile);

            if (uploadError) throw uploadError;

            const { data: { publicUrl } } = supabase.storage
                .from('product-assets')
                .getPublicUrl(fileName);
            imageUrl = publicUrl;
        }

        // Upload Product File
        if (productFile && productFile.size > 0) {
            const fileExt = productFile.name.split('.').pop();
            const fileName = `${user.id}/${Date.now()}-file.${fileExt}`;
            const { error: uploadError } = await supabase.storage
                .from('product-assets')
                .upload(fileName, productFile);

            if (uploadError) throw uploadError;

            const { data: { publicUrl } } = supabase.storage
                .from('product-assets')
                .getPublicUrl(fileName);
            fileUrl = publicUrl;
        }

        // Insert into DB
        const { error } = await supabase
            .from('products')
            .insert({
                name,
                description,
                price,
                user_id: user.id,
                image_url: imageUrl,
                file_url: fileUrl
            });

        if (error) {
            console.error('Create product error:', error);
            // Cleanup uploaded files if DB insert fails? (Optional enhancement)
            return { success: false, message: 'Failed to create product in DB' };
        }

        revalidatePath('/[lang]/dashboard', 'page');
        return { success: true, message: 'Product created successfully' };
    } catch (err) {
        console.error('Upload error:', err);
        return { success: false, message: 'Failed to upload assets or create product' };
    } // End try block replacement
}

export async function deleteProduct(productId: string) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        return { success: false, message: 'Unauthorized' };
    }

    try {
        const { error } = await supabase
            .from('products')
            .delete()
            .match({ id: productId, user_id: user.id });

        if (error) {
            console.error('Delete product error:', error);
            return { success: false, message: 'Failed to delete product' };
        }

        revalidatePath('/[lang]/dashboard', 'page');
        return { success: true, message: 'Product deleted successfully' };
    } catch (err) {
        return { success: false, message: 'An unexpected error occurred' };
    }
}
