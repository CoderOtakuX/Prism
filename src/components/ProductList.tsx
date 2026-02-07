import { Trash2, Share2 } from "lucide-react";
import { deleteProduct } from "../../app/[lang]/dashboard/actions";
import { useState } from "react";
import type { Product } from "@/lib/products";
import { toast } from "sonner";

interface ProductListProps {
    products: Product[];
}

export default function ProductList({ products }: ProductListProps) {
    const [deletingId, setDeletingId] = useState<string | null>(null);

    async function handleDelete(id: string) {
        if (!confirm("Are you sure you want to delete this product?")) return;

        setDeletingId(id);
        const result = await deleteProduct(id);

        if (!result.success) {
            alert(result.message);
            setDeletingId(null);
        }
    }

    const handleShare = (id: string) => {
        const url = `${window.location.origin}/p/${id}`;
        navigator.clipboard.writeText(url);
        toast.success("Universal Link Copied!", {
            description: "It will auto-adapt to the visitor's country."
        });
    };

    if (!products || products.length === 0) {
        return (
            <div className="col-span-full py-12 text-center text-muted-foreground p-8 border-2 border-dashed border-border rounded-3xl">
                <p>No products found. Add your first product above!</p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
                <div key={product.id} className="bg-card border border-border rounded-3xl p-6 flex flex-col group hover:shadow-lg transition-shadow">
                    <div className="flex justify-between items-start mb-4">
                        <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-2xl">
                            📦
                        </div>
                        <div className="flex gap-2">
                            <button
                                onClick={() => handleShare(product.id)}
                                className="p-2 text-muted-foreground hover:bg-secondary hover:text-foreground rounded-full transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100"
                                aria-label="Share product"
                            >
                                <Share2 className="w-5 h-5" />
                            </button>
                            <button
                                onClick={() => handleDelete(product.id)}
                                disabled={deletingId === product.id}
                                className="p-2 text-muted-foreground hover:bg-destructive/10 hover:text-destructive rounded-full transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100"
                                aria-label="Delete product"
                            >
                                <Trash2 className="w-5 h-5" />
                            </button>
                        </div>
                    </div>

                    <h3 className="font-bold text-lg mb-1">{product.name || product.title || 'Untitled'}</h3>
                    <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{product.description}</p>

                    <div className="mt-auto flex items-center justify-between">
                        <span className="font-bold text-xl">${Number(product.price || product.priceUSD || 0).toFixed(2)}</span>
                        <div className="flex gap-2">
                            {product.category && <span className="text-xs bg-secondary px-2 py-1 rounded-full">{product.category}</span>}
                            <span className="text-xs bg-secondary px-2 py-1 rounded-full">Digital</span>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}
