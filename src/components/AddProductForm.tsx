"use client";

import { useState } from "react";
import { Plus, X, Loader2 } from "lucide-react";
import { createProduct } from "../../app/[lang]/dashboard/actions";

interface AddProductFormProps {
    onSuccess?: () => void;
}

export default function AddProductForm({ onSuccess }: AddProductFormProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    async function handleSubmit(formData: FormData) {
        setIsLoading(true);
        const result = await createProduct(formData);
        setIsLoading(false);

        if (result.success) {
            setIsOpen(false);
            if (onSuccess) onSuccess();
        } else {
            alert(result.message); // Simple error handling for now
        }
    }

    if (!isOpen) {
        return (
            <button
                onClick={() => setIsOpen(true)}
                className="bg-primary text-primary-foreground px-6 py-3 rounded-xl font-medium hover:opacity-90 transition-opacity flex items-center gap-2 justify-center"
            >
                <Plus className="w-5 h-5" />
                Add Product
            </button>
        );
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm">
            <div className="bg-card w-full max-w-md border border-border rounded-3xl p-6 md:p-8 shadow-2xl relative animate-in fade-in zoom-in-95 duration-200">
                <button
                    onClick={() => setIsOpen(false)}
                    className="absolute top-4 right-4 p-2 hover:bg-secondary rounded-full transition-colors"
                >
                    <X className="w-5 h-5" />
                </button>

                <h2 className="text-2xl font-bold mb-1">Add New Product</h2>
                <p className="text-muted-foreground mb-6">Create a digital product to sell.</p>

                <form action={handleSubmit} className="space-y-4">
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium mb-1.5">Product Name</label>
                        <input
                            name="name"
                            id="name"
                            required
                            placeholder="e.g. Ultimate Design Kit"
                            className="w-full bg-secondary border border-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                    </div>

                    <div>
                        <label htmlFor="price" className="block text-sm font-medium mb-1.5">Price (USD)</label>
                        <div className="relative">
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                            <input
                                name="price"
                                id="price"
                                type="number"
                                step="0.01"
                                min="0"
                                required
                                placeholder="0.00"
                                className="w-full bg-secondary border border-border rounded-xl pl-8 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary"
                            />
                        </div>
                    </div>

                    <div>
                        <label htmlFor="image" className="block text-sm font-medium mb-1.5">Thumbnail (Image)</label>
                        <input
                            name="image"
                            id="image"
                            type="file"
                            accept="image/*"
                            className="w-full bg-secondary border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                    </div>

                    <div>
                        <label htmlFor="file" className="block text-sm font-medium mb-1.5">Product Asset (PDF/ZIP)</label>
                        <input
                            name="file"
                            id="file"
                            type="file"
                            className="w-full bg-secondary border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                    </div>

                    <div>
                        <label htmlFor="description" className="block text-sm font-medium mb-1.5">Description</label>
                        <textarea
                            name="description"
                            id="description"
                            required
                            rows={3}
                            placeholder="Describe your product..."
                            className="w-full bg-secondary border border-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                        />
                    </div>

                    <div className="flex gap-3 pt-2">
                        <button
                            type="button"
                            onClick={() => setIsOpen(false)}
                            className="flex-1 bg-secondary text-foreground px-6 py-3 rounded-xl font-medium hover:bg-secondary/80 transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="flex-1 bg-primary text-primary-foreground px-6 py-3 rounded-xl font-medium hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center justify-center gap-2"
                        >
                            {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
                            Create Product
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
