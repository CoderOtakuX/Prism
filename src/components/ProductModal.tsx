import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/lib/supabase";

interface ProductModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess: () => void;
    editProduct?: {
        id: string;
        title: string;
        category: string;
        price_usd: number;
        slug?: string;
    } | null;
}

const CATEGORIES = ["E-book", "Course", "Template", "Software"];

const ProductModal = ({ isOpen, onClose, onSuccess, editProduct }: ProductModalProps) => {
    const [title, setTitle] = useState("");
    const [price, setPrice] = useState("");
    const [category, setCategory] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const { toast } = useToast();

    useEffect(() => {
        if (editProduct) {
            setTitle(editProduct.title);
            setPrice(editProduct.price_usd.toString());
            setCategory(editProduct.category);
        } else {
            setTitle("");
            setPrice("");
            setCategory("");
        }
    }, [editProduct, isOpen]);

    const generateSlug = (title: string) => {
        return title
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-|-$/g, "");
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!title || !price || !category) {
            toast({
                title: "Missing fields",
                description: "Please fill in all required fields",
                variant: "destructive",
            });
            return;
        }

        const priceNumber = parseFloat(price);
        if (isNaN(priceNumber) || priceNumber <= 0) {
            toast({
                title: "Invalid price",
                description: "Please enter a valid price",
                variant: "destructive",
            });
            return;
        }

        setIsSubmitting(true);

        try {
            const slug = generateSlug(title);
            const productData = {
                title,
                price_usd: priceNumber,
                category,
                slug,
            };

            if (editProduct) {
                // Update existing product
                const { error } = await supabase
                    .from("products")
                    .update(productData)
                    .eq("id", editProduct.id);

                if (error) throw error;

                toast({
                    title: "Product updated",
                    description: "Your product has been updated successfully",
                });
            } else {
                // Create new product
                const { error } = await supabase
                    .from("products")
                    .insert([productData]);

                if (error) throw error;

                toast({
                    title: "Product created",
                    description: "Your product has been created successfully",
                });
            }

            onSuccess();
            onClose();
        } catch (error: any) {
            toast({
                title: "Error",
                description: error.message || "Failed to save product",
                variant: "destructive",
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="bg-gray-900 border-gray-800 text-white sm:max-w-[500px]">
                <DialogHeader>
                    <DialogTitle className="text-2xl font-bold">
                        {editProduct ? "Edit Product" : "Add Product"}
                    </DialogTitle>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-6 mt-4">
                    {/* Product Name */}
                    <div className="space-y-2">
                        <Label htmlFor="title" className="text-gray-300">
                            Product Name <span className="text-red-500">*</span>
                        </Label>
                        <Input
                            id="title"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="e.g., Ultimate Design System"
                            className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-500"
                            required
                        />
                    </div>

                    {/* Price */}
                    <div className="space-y-2">
                        <Label htmlFor="price" className="text-gray-300">
                            Price (USD) <span className="text-red-500">*</span>
                        </Label>
                        <Input
                            id="price"
                            type="number"
                            step="0.01"
                            min="0"
                            value={price}
                            onChange={(e) => setPrice(e.target.value)}
                            placeholder="49.00"
                            className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-500"
                            required
                        />
                    </div>

                    {/* Category */}
                    <div className="space-y-2">
                        <Label htmlFor="category" className="text-gray-300">
                            Category <span className="text-red-500">*</span>
                        </Label>
                        <Select value={category} onValueChange={setCategory} required>
                            <SelectTrigger className="bg-gray-800 border-gray-700 text-white">
                                <SelectValue placeholder="Select a category" />
                            </SelectTrigger>
                            <SelectContent className="bg-gray-800 border-gray-700 text-white">
                                {CATEGORIES.map((cat) => (
                                    <SelectItem key={cat} value={cat} className="focus:bg-gray-700">
                                        {cat}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    {/* Submit Button */}
                    <div className="flex gap-3 justify-end pt-4">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={onClose}
                            className="border-gray-700 hover:bg-gray-800 text-white"
                            disabled={isSubmitting}
                        >
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            className="bg-red-600 hover:bg-red-700 text-white"
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? "Saving..." : editProduct ? "Update Product" : "Create Product"}
                        </Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    );
};

export default ProductModal;
