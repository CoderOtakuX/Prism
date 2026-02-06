import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Save } from "lucide-react";

interface Profile {
    id: string;
    full_name?: string;
    username?: string;
    website?: string;
    default_currency?: string;
}

const Settings = () => {
    const [fullName, setFullName] = useState("");
    const [username, setUsername] = useState("");
    const [website, setWebsite] = useState("");
    const [currency, setCurrency] = useState("USD");
    const { toast } = useToast();
    const queryClient = useQueryClient();

    // Fetch current user and profile
    const { data: profile, isLoading } = useQuery({
        queryKey: ['profile'],
        queryFn: async () => {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) throw new Error("Not authenticated");

            const { data, error } = await supabase
                .from('profiles')
                .select('*')
                .eq('id', user.id)
                .single();

            // If profile doesn't exist, create one
            if (error && error.code === 'PGRST116') {
                const { data: newProfile, error: insertError } = await supabase
                    .from('profiles')
                    .insert([{ id: user.id }])
                    .select()
                    .single();

                if (insertError) throw insertError;
                return newProfile as Profile;
            }

            if (error) throw error;
            return data as Profile;
        },
    });

    useEffect(() => {
        if (profile) {
            setFullName(profile.full_name || "");
            setUsername(profile.username || "");
            setWebsite(profile.website || "");
            setCurrency(profile.default_currency || "USD");
        }
    }, [profile]);

    // Update profile mutation
    const updateMutation = useMutation({
        mutationFn: async () => {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) throw new Error("Not authenticated");

            // Check username uniqueness if changed
            if (username && username !== profile?.username) {
                const { data: existingUser } = await supabase
                    .from('profiles')
                    .select('id')
                    .eq('username', username)
                    .neq('id', user.id)
                    .maybeSingle();

                if (existingUser) {
                    throw new Error("Username already taken");
                }
            }

            const { error } = await supabase
                .from('profiles')
                .update({
                    full_name: fullName,
                    username: username || null,
                    website: website || null,
                    default_currency: currency,
                })
                .eq('id', user.id);

            if (error) throw error;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['profile'] });
            toast({
                title: "Settings saved",
                description: "Your profile has been updated successfully",
            });
        },
        onError: (error: any) => {
            toast({
                title: "Error",
                description: error.message || "Failed to update profile",
                variant: "destructive",
            });
        },
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        updateMutation.mutate();
    };

    if (isLoading) {
        return (
            <div className="min-h-screen bg-[#050505] text-white flex items-center justify-center">
                <p className="text-gray-400">Loading settings...</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#050505] text-white p-4 lg:p-8">
            <div className="max-w-3xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl md:text-4xl font-bold mb-2">Settings</h1>
                    <p className="text-gray-400">Manage your account preferences</p>
                </div>

                {/* Settings Form */}
                <div className="bg-black/50 border border-gray-800 rounded-3xl p-6 md:p-8 backdrop-blur-xl">
                    <form onSubmit={handleSubmit} className="space-y-8">
                        {/* Profile Section */}
                        <div>
                            <h2 className="text-xl font-bold mb-4 text-white">Profile Information</h2>
                            <div className="space-y-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {/* Display Name */}
                                    <div className="space-y-2">
                                        <Label htmlFor="fullName" className="text-gray-300">
                                            Display Name
                                        </Label>
                                        <Input
                                            id="fullName"
                                            value={fullName}
                                            onChange={(e) => setFullName(e.target.value)}
                                            placeholder="Your full name"
                                            className="bg-gray-900 border-gray-700 text-white placeholder:text-gray-500"
                                        />
                                    </div>

                                    {/* Username */}
                                    <div className="space-y-2">
                                        <Label htmlFor="username" className="text-gray-300">
                                            Username
                                        </Label>
                                        <Input
                                            id="username"
                                            value={username}
                                            onChange={(e) => setUsername(e.target.value)}
                                            placeholder="your-username"
                                            className="bg-gray-900 border-gray-700 text-white placeholder:text-gray-500"
                                        />
                                        <p className="text-xs text-gray-500">
                                            Your unique identifier for your Prism page
                                        </p>
                                    </div>
                                </div>

                                {/* Website */}
                                <div className="space-y-2">
                                    <Label htmlFor="website" className="text-gray-300">
                                        Website
                                    </Label>
                                    <Input
                                        id="website"
                                        type="url"
                                        value={website}
                                        onChange={(e) => setWebsite(e.target.value)}
                                        placeholder="https://yourwebsite.com"
                                        className="bg-gray-900 border-gray-700 text-white placeholder:text-gray-500"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Preferences Section */}
                        <div className="border-t border-gray-800 pt-6">
                            <h2 className="text-xl font-bold mb-4 text-white">Preferences</h2>
                            <div className="space-y-4">
                                {/* Default Currency */}
                                <div className="space-y-2">
                                    <Label htmlFor="currency" className="text-gray-300">
                                        Default Currency
                                    </Label>
                                    <Select value={currency} onValueChange={setCurrency}>
                                        <SelectTrigger className="bg-gray-900 border-gray-700 text-white">
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent className="bg-gray-900 border-gray-700 text-white">
                                            <SelectItem value="USD" className="focus:bg-gray-800">USD - US Dollar</SelectItem>
                                            <SelectItem value="EUR" className="focus:bg-gray-800">EUR - Euro</SelectItem>
                                            <SelectItem value="INR" className="focus:bg-gray-800">INR - Indian Rupee</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    <p className="text-xs text-gray-500">
                                        This will be used as your primary currency for pricing
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Save Button */}
                        <div className="flex justify-end pt-4">
                            <Button
                                type="submit"
                                className="bg-red-600 hover:bg-red-700 text-white flex items-center gap-2"
                                disabled={updateMutation.isPending}
                            >
                                <Save className="w-4 h-4" />
                                {updateMutation.isPending ? "Saving..." : "Save Changes"}
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Settings;
