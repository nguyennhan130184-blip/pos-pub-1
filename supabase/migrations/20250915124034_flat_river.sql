/*
  # Chèn dữ liệu mẫu cho hệ thống POS

  1. Categories
  2. Products với variants
  3. Tables từ 1-20
  4. Staff mẫu
*/

-- Chèn categories
INSERT INTO categories (id, name, description) VALUES
('cat-drinks', 'Đồ uống', 'Bia, rượu, nước ngọt và các loại đồ uống khác'),
('cat-food', 'Món chính', 'Các món ăn chính như cơm, bún, lẩu'),
('cat-snacks', 'Đồ nhậu', 'Các món ăn vặt, đồ nhậu')
ON CONFLICT (id) DO NOTHING;

-- Chèn products
INSERT INTO products (id, category_id, name, description, price, is_active) VALUES
-- Đồ uống
('prod-bia-hanoi', 'cat-drinks', 'Bia Hà Nội', 'Bia tươi Hà Nội chai 330ml', 25000, true),
('prod-bia-saigon', 'cat-drinks', 'Bia Saigon', 'Bia Saigon Special chai 330ml', 30000, true),
('prod-heineken', 'cat-drinks', 'Heineken', 'Bia Heineken chai 330ml', 45000, true),
('prod-vodka', 'cat-drinks', 'Rượu Vodka', 'Rượu Vodka Sobieski shot', 80000, true),
('prod-whisky', 'cat-drinks', 'Rượu Whisky', 'Whisky Johnnie Walker Red shot', 120000, true),
('prod-nuoc-ngot', 'cat-drinks', 'Nước ngọt', 'Coca, Pepsi, 7up', 15000, true),
('prod-bia-tiger', 'cat-drinks', 'Bia Tiger', 'Bia Tiger Singapore', null, true),

-- Món chính
('prod-cha-ca', 'cat-food', 'Chả cá Lã Vọng', 'Chả cá thơm ngon với bánh tráng và rau thơm', 180000, true),
('prod-bun-dau', 'cat-food', 'Bún đậu mắm tôm', 'Bún đậu truyền thống với mắm tôm chua ngọt', 85000, true),
('prod-nem-nuong', 'cat-food', 'Nem nướng Nha Trang', 'Nem nướng thơm lừng với bánh tráng và rau sống', 120000, true),
('prod-bo-nuong', 'cat-food', 'Bò nướng lá lốt', 'Thịt bò tươi nướng trong lá lốt thơm', 150000, true),
('prod-com-tam', 'cat-food', 'Cơm tấm sườn', 'Cơm tấm với sườn nướng và chả trứng', 75000, true),
('prod-lau-thai', 'cat-food', 'Lẩu thái', 'Lẩu thái chua cay thơm ngon', null, true),
('prod-lau-hai-san', 'cat-food', 'Lẩu hải sản', 'Lẩu hải sản tươi ngon với tôm, cua, cá', null, true),

-- Đồ nhậu
('prod-nem-chua-ran', 'cat-snacks', 'Nem chua rán', 'Nem chua chiên giòn ăn kèm rau sống', 45000, true),
('prod-cha-ram', 'cat-snacks', 'Chả ram tôm đất', 'Chả ram giòn với tôm đất tươi', 65000, true),
('prod-goi-cuon', 'cat-snacks', 'Gỏi cuốn tôm thịt', 'Gỏi cuốn tươi với tôm và thịt luộc', 35000, true),
('prod-chan-ga', 'cat-snacks', 'Chân gà nướng', 'Chân gà nướng muối ớt thơm ngon', 55000, true),
('prod-dau-phong', 'cat-snacks', 'Đậu phộng rang', 'Đậu phộng rang muối vừng', 25000, true),
('prod-mam-tom', 'cat-snacks', 'Mắm tôm chua ngọt', 'Chấm kèm các món khác', 15000, true)
ON CONFLICT (id) DO NOTHING;

-- Chèn product variants cho các món có nhiều lựa chọn
INSERT INTO product_variants (id, product_id, name, price, description) VALUES
-- Lẩu thái
('var-lau-thai-nho', 'prod-lau-thai', 'Nhỏ (2-3 người)', 280000, 'Phù hợp cho 2-3 người'),
('var-lau-thai-lon', 'prod-lau-thai', 'Lớn (4-5 người)', 380000, 'Phù hợp cho 4-5 người'),

-- Lẩu hải sản
('var-lau-hai-san-nho', 'prod-lau-hai-san', 'Nhỏ (2-3 người)', 200000, 'Lẩu hải sản nhỏ cho 2-3 người'),
('var-lau-hai-san-lon', 'prod-lau-hai-san', 'Lớn (4-5 người)', 300000, 'Lẩu hải sản lớn cho 4-5 người'),

-- Bia Tiger
('var-tiger-lon', 'prod-bia-tiger', 'Lon 330ml', 35000, 'Bia Tiger lon 330ml'),
('var-tiger-chai', 'prod-bia-tiger', 'Chai 640ml', 55000, 'Bia Tiger chai lớn 640ml')
ON CONFLICT (id) DO NOTHING;

-- Chèn tables từ 1-20
INSERT INTO tables (number, capacity, location, description, is_active) VALUES
(1, 4, 'Tầng 1 - Khu A', 'Bàn gần cửa sổ', true),
(2, 6, 'Tầng 1 - Khu A', 'Bàn tròn lớn', true),
(3, 2, 'Tầng 1 - Khu B', 'Bàn đôi', true),
(4, 8, 'Tầng 1 - Khu B', 'Bàn VIP', true),
(5, 4, 'Tầng 2 - Khu A', 'Bàn thường', true),
(6, 4, 'Tầng 2 - Khu A', 'Bàn thường', true),
(7, 6, 'Tầng 2 - Khu B', 'Bàn tròn', true),
(8, 4, 'Tầng 2 - Khu B', 'Bàn thường', true),
(9, 4, 'Sân thượng', 'Bàn ngoài trời', true),
(10, 6, 'Sân thượng', 'Bàn tròn ngoài trời', true),
(11, 4, 'Tầng 1 - Khu A', 'Bàn thường', true),
(12, 4, 'Tầng 1 - Khu A', 'Bàn thường', true),
(13, 4, 'Tầng 1 - Khu B', 'Bàn thường', true),
(14, 4, 'Tầng 1 - Khu B', 'Bàn thường', true),
(15, 4, 'Tầng 2 - Khu A', 'Bàn thường', true),
(16, 4, 'Tầng 2 - Khu A', 'Bàn thường', true),
(17, 4, 'Tầng 2 - Khu B', 'Bàn thường', true),
(18, 4, 'Tầng 2 - Khu B', 'Bàn thường', true),
(19, 4, 'Sân thượng', 'Bàn ngoài trời', true),
(20, 4, 'Sân thượng', 'Bàn ngoài trời', true)
ON CONFLICT (number) DO NOTHING;

-- Chèn staff mẫu
INSERT INTO staff (id, name, role, phone, email, salary, start_date, is_active) VALUES
('staff-admin', 'Nguyễn Văn An', 'admin', '0901234567', 'admin@quannhau.com', 15000000, '2023-01-15', true),
('staff-cashier', 'Trần Thị Bình', 'cashier', '0907654321', 'binh@quannhau.com', 8000000, '2023-03-20', true),
('staff-waiter-1', 'Lê Minh Cường', 'waiter', '0909876543', 'cuong@quannhau.com', 6500000, '2023-06-10', true),
('staff-waiter-2', 'Phạm Thị Dung', 'waiter', '0908765432', 'dung@quannhau.com', 6500000, '2023-08-05', false)
ON CONFLICT (id) DO NOTHING;