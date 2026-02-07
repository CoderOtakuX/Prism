'use server';

import { createClient } from '@/utils/supabase/server';
import { revalidatePath } from 'next/cache';

interface SaleData {
    productId: string;
    amount: number;
    currency: string;
    buyerName: string;
    buyerEmail: string;
}

export async function recordSale(data: SaleData) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    // In a real app, verify the "session_id" with Stripe here.
    // For now, we trust the client (Simulated Mode).

    // 1. Get Product Details (to verify ownership)
    const { data: product } = await supabase
        .from('products')
        .select('*')
        .eq('id', data.productId)
        .single();

    if (!product) {
        return { success: false, message: 'Product not found' };
    }

    // 2. Insert into Sales Table
    const { error } = await supabase
        .from('sales')
        .insert({
            product_id: data.productId,
            seller_id: product.user_id, // The creator gets the sale
            buyer_name: data.buyerName,
            buyer_email: data.buyerEmail,
            amount: data.amount,
            currency: data.currency
        });

    if (error) {
        console.error('Record sale error:', error);
        return { success: false, message: `Failed to record sale: ${error.message}` };
    }

    console.log('Recording Sale:', data);
    revalidatePath('/dashboard');
    revalidatePath('/[lang]/dashboard');
    return { success: true, message: 'Sale recorded', product };
}
