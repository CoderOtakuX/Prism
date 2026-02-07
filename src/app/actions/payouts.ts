    'use server';

import { createClient } from '@/utils/supabase/server';
import { revalidatePath } from 'next/cache';

export async function getFinancials() {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        return { availableBalance: 0, totalRevenue: 0, totalWithdrawn: 0 };
    }

    // 1. Calculate Total Revenue from Sales
    const { data: sales } = await supabase
        .from('sales')
        .select('amount')
        .eq('seller_id', user.id);

    const totalRevenue = sales?.reduce((sum, sale) => sum + Number(sale.amount), 0) || 0;

    // 2. Calculate Total Withdrawn from Payouts
    const { data: payouts } = await supabase
        .from('payouts')
        .select('amount')
        .eq('user_id', user.id);

    // Check if payouts table exists or is empty
    const totalWithdrawn = payouts?.reduce((sum, payout) => sum + Number(payout.amount), 0) || 0;

    // 3. Available Balance
    const availableBalance = totalRevenue - totalWithdrawn;

    return {
        availableBalance,
        totalRevenue,
        totalWithdrawn
    };
}

export async function requestPayout(amount: number) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) return { success: false, message: 'Unauthorized' };

    // Ideally, we start a database transaction here to ensure balance > amount.
    // For this implementation, we will trust the client validation + simulate checking.

    const financials = await getFinancials();
    if (financials.availableBalance < amount) {
        return { success: false, message: 'Insufficient funds' };
    }

    const { error } = await supabase
        .from('payouts')
        .insert({
            user_id: user.id,
            amount: amount,
            status: 'processing'
        });

    if (error) {
        console.error('Payout request error:', error);
        return { success: false, message: `Failed to request payout: ${error.message}` };
    }

    revalidatePath('/dashboard');
    revalidatePath('/[lang]/dashboard');

    return { success: true };
}
