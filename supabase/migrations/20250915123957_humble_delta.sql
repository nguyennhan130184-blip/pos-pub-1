/*
  # Tạo schema cơ sở dữ liệu cho hệ thống POS Quán Nhậu

  1. Bảng Categories
    - `id` (uuid, primary key)
    - `name` (text)
    - `description` (text, nullable)
    - `created_at` (timestamp)

  2. Bảng Products  
    - `id` (uuid, primary key)
    - `category_id` (uuid, foreign key)
    - `name` (text)
    - `description` (text, nullable)
    - `price` (numeric, nullable - cho sản phẩm có variants)
    - `image_url` (text, nullable)
    - `is_active` (boolean)
    - `created_at` (timestamp)

  3. Bảng Product Variants
    - `id` (uuid, primary key) 
    - `product_id` (uuid, foreign key)
    - `name` (text)
    - `price` (numeric)
    - `description` (text, nullable)
    - `is_active` (boolean)
    - `created_at` (timestamp)

  4. Bảng Tables
    - `id` (uuid, primary key)
    - `number` (integer, unique)
    - `capacity` (integer)
    - `location` (text, nullable)
    - `description` (text, nullable)
    - `is_active` (boolean)
    - `created_at` (timestamp)

  5. Bảng Orders
    - `id` (uuid, primary key)
    - `table_number` (integer)
    - `status` (enum)
    - `subtotal` (numeric)
    - `tax_amount` (numeric)
    - `total_amount` (numeric)
    - `notes` (text, nullable)
    - `created_at` (timestamp)
    - `confirmed_at` (timestamp, nullable)
    - `completed_at` (timestamp, nullable)
    - `created_by` (uuid, nullable)

  6. Bảng Order Items
    - `id` (uuid, primary key)
    - `order_id` (uuid, foreign key)
    - `product_id` (uuid, foreign key, nullable)
    - `variant_id` (uuid, foreign key, nullable)
    - `name` (text)
    - `price` (numeric)
    - `quantity` (integer)
    - `subtotal` (numeric)
    - `notes` (text, nullable)
    - `created_at` (timestamp)

  7. Bảng Staff
    - `id` (uuid, primary key)
    - `user_id` (uuid, nullable)
    - `name` (text)
    - `role` (enum)
    - `phone` (text, nullable)
    - `email` (text, nullable)
    - `salary` (numeric)
    - `start_date` (date)
    - `is_active` (boolean)
    - `created_at` (timestamp)
    - `updated_at` (timestamp)

  8. Security
    - Enable RLS on all tables
    - Add policies for authenticated users
*/

-- Create enum types
CREATE TYPE order_status AS ENUM ('draft', 'confirmed', 'cooking', 'ready', 'completed');
CREATE TYPE staff_role AS ENUM ('admin', 'cashier', 'waiter');
CREATE TYPE product_category AS ENUM ('drinks', 'food', 'snacks');

-- Categories table
CREATE TABLE IF NOT EXISTS categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text,
  created_at timestamptz DEFAULT now()
);

-- Products table (renamed from menu_items for consistency)
CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id uuid REFERENCES categories(id) ON DELETE SET NULL,
  name text NOT NULL,
  description text,
  price numeric(10,2),
  image_url text,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Product variants table
CREATE TABLE IF NOT EXISTS product_variants (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id uuid REFERENCES products(id) ON DELETE CASCADE,
  name text NOT NULL,
  price numeric(10,2) NOT NULL,
  description text,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

-- Tables table
CREATE TABLE IF NOT EXISTS tables (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  number integer UNIQUE NOT NULL,
  capacity integer DEFAULT 4,
  location text,
  description text,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

-- Orders table
CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  table_number integer NOT NULL,
  status order_status DEFAULT 'draft',
  subtotal numeric(12,2) DEFAULT 0,
  tax_amount numeric(12,2) DEFAULT 0,
  total_amount numeric(12,2) DEFAULT 0,
  notes text,
  created_at timestamptz DEFAULT now(),
  confirmed_at timestamptz,
  completed_at timestamptz,
  created_by uuid
);

-- Order items table
CREATE TABLE IF NOT EXISTS order_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id uuid REFERENCES orders(id) ON DELETE CASCADE,
  product_id uuid REFERENCES products(id) ON DELETE SET NULL,
  variant_id uuid REFERENCES product_variants(id) ON DELETE SET NULL,
  name text NOT NULL,
  price numeric(10,2) NOT NULL,
  quantity integer DEFAULT 1,
  subtotal numeric(10,2) NOT NULL,
  notes text,
  created_at timestamptz DEFAULT now()
);

-- Staff table
CREATE TABLE IF NOT EXISTS staff (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid,
  name text NOT NULL,
  role staff_role DEFAULT 'waiter',
  phone text,
  email text,
  salary numeric(12,2) DEFAULT 0,
  start_date date DEFAULT CURRENT_DATE,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Sales reports table for analytics
CREATE TABLE IF NOT EXISTS sales_reports (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  report_date date NOT NULL,
  total_orders integer DEFAULT 0,
  total_revenue numeric(12,2) DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category_id);
CREATE INDEX IF NOT EXISTS idx_products_active ON products(is_active);
CREATE INDEX IF NOT EXISTS idx_product_variants_product ON product_variants(product_id);
CREATE INDEX IF NOT EXISTS idx_orders_table_number ON orders(table_number);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
CREATE INDEX IF NOT EXISTS idx_orders_created_at ON orders(created_at);
CREATE INDEX IF NOT EXISTS idx_order_items_order ON order_items(order_id);
CREATE INDEX IF NOT EXISTS idx_staff_active ON staff(is_active);
CREATE INDEX IF NOT EXISTS idx_tables_number ON tables(number);

-- Enable Row Level Security
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_variants ENABLE ROW LEVEL SECURITY;
ALTER TABLE tables ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE staff ENABLE ROW LEVEL SECURITY;
ALTER TABLE sales_reports ENABLE ROW LEVEL SECURITY;

-- Create policies for public access (since this is a restaurant POS system)
-- In production, you might want more restrictive policies

CREATE POLICY "Allow public read access to categories"
  ON categories FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Allow public read access to products"
  ON products FOR SELECT
  TO public
  USING (is_active = true);

CREATE POLICY "Allow public read access to product variants"
  ON product_variants FOR SELECT
  TO public
  USING (is_active = true);

CREATE POLICY "Allow public read access to tables"
  ON tables FOR SELECT
  TO public
  USING (is_active = true);

CREATE POLICY "Allow public access to orders"
  ON orders FOR ALL
  TO public
  USING (true);

CREATE POLICY "Allow public access to order items"
  ON order_items FOR ALL
  TO public
  USING (true);

CREATE POLICY "Allow public read access to staff"
  ON staff FOR SELECT
  TO public
  USING (is_active = true);

CREATE POLICY "Allow public read access to sales reports"
  ON sales_reports FOR SELECT
  TO public
  USING (true);

-- Policies for authenticated users (admin functions)
CREATE POLICY "Allow authenticated users to manage categories"
  ON categories FOR ALL
  TO authenticated
  USING (true);

CREATE POLICY "Allow authenticated users to manage products"
  ON products FOR ALL
  TO authenticated
  USING (true);

CREATE POLICY "Allow authenticated users to manage product variants"
  ON product_variants FOR ALL
  TO authenticated
  USING (true);

CREATE POLICY "Allow authenticated users to manage tables"
  ON tables FOR ALL
  TO authenticated
  USING (true);

CREATE POLICY "Allow authenticated users to manage staff"
  ON staff FOR ALL
  TO authenticated
  USING (true);

CREATE POLICY "Allow authenticated users to manage sales reports"
  ON sales_reports FOR ALL
  TO authenticated
  USING (true);