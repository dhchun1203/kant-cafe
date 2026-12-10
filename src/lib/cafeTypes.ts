// 타입 Type

// 상품 구분(종류) | 유니온
export type Category = "coffee" | "tea" | "icecream";

// 메뉴
export type Menu = {
  id: number;
  name: string;
  price: number;
  category: Category;
};

// 장바구니
export type CartItem = {
  menu: Menu;
  quantity: number;
};
