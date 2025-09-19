import { MenuItem } from '../types';

export const menuItems: MenuItem[] = [
  // Đồ uống
  {
    id: '1',
    name: 'Bia Hà Nội',
    price: 25000,
    category: 'drinks',
    description: 'Bia tươi Hà Nội chai 330ml'
  },
  {
    id: '2', 
    name: 'Bia Saigon',
    price: 30000,
    category: 'drinks',
    description: 'Bia Saigon Special chai 330ml'
  },
  {
    id: '3',
    name: 'Heineken',
    price: 45000,
    category: 'drinks',
    description: 'Bia Heineken chai 330ml'
  },
  {
    id: '4',
    name: 'Rượu Vodka',
    price: 80000,
    category: 'drinks',
    description: 'Rượu Vodka Sobieski shot'
  },
  {
    id: '5',
    name: 'Rượu Whisky',
    price: 120000,
    category: 'drinks',
    description: 'Whisky Johnnie Walker Red shot'
  },
  {
    id: '6',
    name: 'Nước ngọt',
    price: 15000,
    category: 'drinks',
    description: 'Coca, Pepsi, 7up'
  },

  // Đồ ăn chính
  {
    id: '7',
    name: 'Chả cá Lã Vọng',
    price: 180000,
    category: 'food',
    description: 'Chả cá thơm ngon với bánh tráng và rau thơm'
  },
  {
    id: '8',
    name: 'Bún đậu mắm tôm',
    price: 85000,
    category: 'food', 
    description: 'Bún đậu truyền thống với mắm tôm chua ngọt'
  },
  {
    id: '9',
    name: 'Nem nướng Nha Trang',
    price: 120000,
    category: 'food',
    description: 'Nem nướng thơm lừng với bánh tráng và rau sống'
  },
  {
    id: '10',
    name: 'Bò nướng lá lốt',
    price: 150000,
    category: 'food',
    description: 'Thịt bò tươi nướng trong lá lốt thơm'
  },
  {
    id: '11',
    name: 'Cơm tấm sườn',
    price: 75000,
    category: 'food',
    description: 'Cơm tấm với sườn nướng và chả trứng'
  },
  {
    id: '12',
    name: 'Lẩu thái',
    category: 'food',
    description: 'Lẩu thái chua cay thơm ngon',
    variants: [
      {
        id: '12-small',
        name: 'Nhỏ (2-3 người)',
        price: 280000,
        description: 'Phù hợp cho 2-3 người'
      },
      {
        id: '12-large',
        name: 'Lớn (4-5 người)',
        price: 380000,
        description: 'Phù hợp cho 4-5 người'
      }
    ]
  },

  // Đồ nhậu/ăn vặt
  {
    id: '13',
    name: 'Lẩu hải sản',
    category: 'food',
    description: 'Lẩu hải sản tươi ngon với tôm, cua, cá',
    variants: [
      {
        id: '13-small',
        name: 'Nhỏ (2-3 người)',
        price: 200000,
        description: 'Lẩu hải sản nhỏ cho 2-3 người'
      },
      {
        id: '13-large',
        name: 'Lớn (4-5 người)',
        price: 300000,
        description: 'Lẩu hải sản lớn cho 4-5 người'
      }
    ]
  },

  {
    id: '14',
    name: 'Nem chua rán',
    price: 45000,
    category: 'snacks',
    description: 'Nem chua chiên giòn ăn kèm rau sống'
  },
  {
    id: '15',
    name: 'Chả ram tôm đất',
    price: 65000,
    category: 'snacks',
    description: 'Chả ram giòn với tôm đất tươi'
  },
  {
    id: '16',
    name: 'Gỏi cuốn tôm thịt',
    price: 35000,
    category: 'snacks',
    description: 'Gỏi cuốn tươi với tôm và thịt luộc'
  },
  {
    id: '17',
    name: 'Chân gà nướng',
    price: 55000,
    category: 'snacks',
    description: 'Chân gà nướng muối ớt thơm ngon'
  },
  {
    id: '18',
    name: 'Đậu phộng rang',
    price: 25000,
    category: 'snacks',
    description: 'Đậu phộng rang muối vừng'
  },
  {
    id: '19',
    name: 'Mắm tôm chua ngọt',
    price: 15000,
    category: 'snacks',
    description: 'Chấm kèm các món khác'
  },
  {
    id: '20',
    name: 'Bia Tiger',
    category: 'drinks',
    description: 'Bia Tiger Singapore',
    variants: [
      {
        id: '20-can',
        name: 'Lon 330ml',
        price: 35000,
        description: 'Bia Tiger lon 330ml'
      },
      {
        id: '20-bottle',
        name: 'Chai 640ml',
        price: 55000,
        description: 'Bia Tiger chai lớn 640ml'
      }
    ]
  }
];