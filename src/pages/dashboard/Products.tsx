import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Edit, Trash2, Plus } from "lucide-react";
import ProductModal from "@/components/ProductModal";
import { useToast } from "@/hooks/use-toast";

interface Product {
    id: string;
    title: string;
    category: string;
    price_usd: number;
    slug?: string;
    created_at: string;
}

const Products = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState<Product | null>(null);
    const { toast } = useToast();
    const queryClient = useQueryClient();

    // Fetch products
    const { data: products = [], isLoading } = useQuery({
        queryKey: ['products'],
        queryFn: async () => {
            const { data, error } = await supabase
                .from('products')
                .select('*')
                .order('created_at', { ascending: false });

            if (error) throw error;
            return data as Product[];
        },
    });

    // Delete product mutation
    const deleteMutation = useMutation({
        mutationFn: async (id: string) => {
            const { error } = await supabase
                .from('products')
                .delete()
                .eq('id', id);

            if (error) throw error;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['products'] });
            toast({
                title: "Product deleted",
                description: "The product has been deleted successfully",
            });
        },
        onError: (error: any) => {
            toast({
                title: "Error",
                description: error.message || "Failed to delete product",
                variant: "destructive",
            });
        },
    });

    const handleEdit = (product: Product) => {
        setEditingProduct(product);
        setIsModalOpen(true);
    };

    const handleDelete = async (id: string) => {
        if (confirm("Are you sure you want to delete this product?")) {
            deleteMutation.mutate(id);
        }
    };

    const handleModalClose = () => {
        setIsModalOpen(false);
        setEditingProduct(null);
    };

    const handleSuccess = () => {
        queryClient.invalidateQueries({ queryKey: ['products'] });
    };

    return (
        <div className="min-h-screen bg-[#050505] text-white p-4 lg:p-8">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-3xl md:text-4xl font-bold mb-2">Your Products</h1>
                        <p className="text-gray-400">Manage your digital products</p>
                    </div>
                    <Button
                        onClick={() => {
                            setEditingProduct(null);
                            setIsModalOpen(true);
                        }}
                        className="bg-red-600 hover:bg-red-700 text-white flex items-center gap-2"
                    >
                        <Plus className="w-5 h-5" />
                        Add Product
                    </Button>
                </div>

                {/* Products Table */}
                <div className="bg-black/50 border border-gray-800 rounded-3xl overflow-hidden backdrop-blur-xl">
                    {isLoading ? (
                        <div className="p-12 text-center text-gray-400">
                            Loading products...
                        </div>
                    ) : products.length === 0 ? (
                        <div className="p-12 text-center">
                            <p className="text-gray-400 mb-4">No products yet</p>
                            <Button
                                onClick={() => setIsModalOpen(true)}
                                className="bg-red-600 hover:bg-red-700 text-white"
                            >
                                Create your first product
                            </Button>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="border-b border-gray-800">
                                    <tr>
                                        <th className="text-left p-4 text-gray-400 font-semibold">Product Name</th>
                                        <th className="text-left p-4 text-gray-400 font-semibold">Category</th>
                                        <th className="text-left p-4 text-gray-400 font-semibold">Price</th>
                                        <th className="text-right p-4 text-gray-400 font-semibold">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {products.map((product) => (
                                        <tr key={product.id} className="border-b border-gray-800/50 hover:bg-gray-900/30 transition-colors">
                                            <td className="p-4">
                                                <p className="text-white font-medium">{product.title}</p>
                                            </td>
                                            <td className="p-4">
                                                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-gray-800 text-gray-300">
                                                    {product.category}
                                                </span>
                                            </td>
                                            <td className="p-4">
                                                <p className="text-green-400 font-bold">${product.price_usd.toFixed(2)}</p>
                                            </td>
                                            <td className="p-4">
                                                <div className="flex items-center justify-end gap-2">
                                                    <Button
                                                        size="sm"
                                                        variant="ghost"
                                                        onClick={() => handleEdit(product)}
                                                        className="hover:bg-gray-800 text-gray-400 hover:text-white"
                                                    >
                                                        <Edit className="w-4 h-4" />
                                                    </Button>
                                                    <Button
                                                        size="sm"
                                                        variant="ghost"
                                                        onClick={() => handleDelete(product.id)}
                                                        className="hover:bg-red-600/10 text-gray-400 hover:text-red-500"
                                                        disabled={deleteMutation.isPending}
                                                    >
                                                        <Trash2 className="w-4 h-4" />
                                                    </Button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>

            {/* Product Modal */}
            <ProductModal
                isOpen={isModalOpen}
                onClose={handleModalClose}
                onSuccess={handleSuccess}
                editProduct={editingProduct}
            />
        </div>
    );
};

export default Products;
