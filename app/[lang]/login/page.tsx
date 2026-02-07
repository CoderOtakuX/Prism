'use client';

import { useState } from 'react';
import { login, signup } from './actions';
import { Loader2, CheckCircle } from 'lucide-react';

export default function LoginPage() {
    const [activeTab, setActiveTab] = useState<'login' | 'signup'>('login');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [successMessage, setSuccessMessage] = useState<string | null>(null);

    async function handleLogin(formData: FormData) {
        setIsLoading(true);
        setError(null);
        setSuccessMessage(null);
        const error = await login(formData);
        if (error) {
            setError(error);
            setIsLoading(false);
        }
    }

    async function handleSignup(formData: FormData) {
        setIsLoading(true);
        setError(null);
        setSuccessMessage(null);
        const result = await signup(formData);

        if (typeof result === 'string') {
            setError(result);
            setIsLoading(false);
        } else if (result?.success) {
            setSuccessMessage(result.message);
            setIsLoading(false);
            // We stay on the signup form but show the success message
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-background p-4">
            <div className="w-full max-w-md bg-card border-2 border-border rounded-2xl p-8 shadow-xl">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold mb-2">Welcome to Prism</h1>
                    <p className="text-muted-foreground">Get started with your creator account</p>
                </div>

                {/* Tab Navigation */}
                <div className="flex gap-2 mb-6 bg-secondary rounded-xl p-1">
                    <button
                        onClick={() => setActiveTab('login')}
                        className={`flex-1 py-3 rounded-lg font-medium transition-all ${activeTab === 'login'
                            ? 'bg-primary text-primary-foreground shadow-sm'
                            : 'text-muted-foreground hover:text-foreground'
                            }`}
                    >
                        Log In
                    </button>
                    <button
                        onClick={() => setActiveTab('signup')}
                        className={`flex-1 py-3 rounded-lg font-medium transition-all ${activeTab === 'signup'
                            ? 'bg-primary text-primary-foreground shadow-sm'
                            : 'text-muted-foreground hover:text-foreground'
                            }`}
                    >
                        Sign Up
                    </button>
                </div>

                {successMessage && (
                    <div className="mb-6 p-4 bg-green-500/10 border-2 border-green-500 rounded-xl flex items-center gap-3">
                        <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                            <CheckCircle className="w-5 h-5 text-white" />
                        </div>
                        <p className="text-green-500 text-sm font-medium">{successMessage}</p>
                    </div>
                )}

                {error && (
                    <div className="mb-6 p-4 bg-destructive/10 border-2 border-destructive rounded-xl">
                        <p className="text-destructive text-sm font-medium">{error}</p>
                    </div>
                )}

                {/* Login Form */}
                {activeTab === 'login' && (
                    <form className="space-y-6">
                        <div>
                            <label htmlFor="login-email" className="block text-sm font-medium mb-2">
                                Email
                            </label>
                            <input
                                id="login-email"
                                name="email"
                                type="email"
                                required
                                className="w-full px-4 py-3 bg-background border-2 border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                                placeholder="test@example.com"
                            />
                        </div>

                        <div>
                            <label htmlFor="login-password" className="block text-sm font-medium mb-2">
                                Password
                            </label>
                            <input
                                id="login-password"
                                name="password"
                                type="password"
                                required
                                className="w-full px-4 py-3 bg-background border-2 border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                                placeholder="••••••••"
                            />
                        </div>

                        <button
                            type="submit"
                            formAction={handleLogin}
                            disabled={isLoading}
                            className="w-full bg-primary text-primary-foreground px-6 py-3 rounded-xl font-medium hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center justify-center gap-2"
                        >
                            {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
                            Log In
                        </button>
                    </form>
                )}

                {/* Signup Form */}
                {activeTab === 'signup' && (
                    <form className="space-y-6">
                        <div>
                            <label htmlFor="signup-email" className="block text-sm font-medium mb-2">
                                Email
                            </label>
                            <input
                                id="signup-email"
                                name="email"
                                type="email"
                                required
                                className="w-full px-4 py-3 bg-background border-2 border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                                placeholder="test@example.com"
                            />
                        </div>

                        <div>
                            <label htmlFor="signup-password" className="block text-sm font-medium mb-2">
                                Password
                            </label>
                            <input
                                id="signup-password"
                                name="password"
                                type="password"
                                required
                                className="w-full px-4 py-3 bg-background border-2 border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                                placeholder="••••••••"
                            />
                        </div>

                        <button
                            type="submit"
                            formAction={handleSignup}
                            disabled={isLoading}
                            className="w-full bg-primary text-primary-foreground px-6 py-3 rounded-xl font-medium hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center justify-center gap-2"
                        >
                            {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
                            Create Account
                        </button>
                    </form>
                )}

                <p className="text-center text-sm text-muted-foreground mt-6">
                    {activeTab === 'login' ? (
                        <>
                            Don't have an account?{' '}
                            <button
                                onClick={() => setActiveTab('signup')}
                                className="text-primary font-medium hover:underline"
                            >
                                Sign up
                            </button>
                        </>
                    ) : (
                        <>
                            Already have an account?{' '}
                            <button
                                onClick={() => setActiveTab('login')}
                                className="text-primary font-medium hover:underline"
                            >
                                Log in
                            </button>
                        </>
                    )}
                </p>
            </div>
        </div>
    );
}
