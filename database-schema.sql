-- Create profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT,
  username TEXT UNIQUE,
  website TEXT,
  avatar_url TEXT,
  default_currency TEXT DEFAULT 'USD',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create products table
CREATE TABLE IF NOT EXISTS products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  price_usd NUMERIC(10, 2) NOT NULL,
  slug TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create sales table
CREATE TABLE IF NOT EXISTS sales (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID REFERENCES products(id),
  customer_email TEXT NOT NULL,
  customer_name TEXT,
  amount NUMERIC(10, 2) NOT NULL,
  currency TEXT NOT NULL DEFAULT 'USD',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert sample products (without user_id for now)
INSERT INTO products (title, category, price_usd, slug) VALUES
  ('Ultimate Design System', 'E-book', 49.00, 'ultimate-design-system'),
  ('Creator Toolkit Pro', 'Software', 35.00, 'creator-toolkit-pro'),
  ('Video Editing Bundle', 'Template', 27.00, 'video-editing-bundle'),
  ('Social Media Pack', 'Course', 15.00, 'social-media-pack'),
  ('Icon Library Pro', 'E-book', 12.00, 'icon-library-pro'),
  ('Stock Photos Collection', 'Template', 39.00, 'stock-photos-collection')
ON CONFLICT DO NOTHING;

-- Insert sample sales
INSERT INTO sales (product_id, customer_email, customer_name, amount, currency) 
SELECT 
  p.id,
  'customer' || s.n || '@example.com',
  'Customer ' || s.n,
  p.price_usd,
  'USD'
FROM products p
CROSS JOIN generate_series(1, 20) AS s(n)
ON CONFLICT DO NOTHING;
