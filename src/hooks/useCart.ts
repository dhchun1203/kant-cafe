import { useState, useEffect } from "react";

import type { CartItem, Menu } from "../lib/cafeTypes";

// Context 에서 사용할 타입
export type CartStore = {
    cart: CartItem[];
    total: number;
    addMenu: (menu: Menu) => void;
    clearCart: () => void;
};

const KANT_CART: string = "kant-cart";

function loadCart(): CartItem[] {
    const savedCart = localStorage.getItem(KANT_CART);
    return savedCart ? JSON.parse(savedCart) : [];
}

// 장바구니 커스텀 훅

export function useCart(): CartStore {
    // 장바구니 상태
    const [cart, setCart] = useState<CartItem[]>(loadCart);

    // 카트 변경시 저장 기능
    useEffect(() => {
        try {
            // 배열 객체 => JSON 문자열 변경 => 저장 (웹브라우저의 저장공간(SandBox 영역))
            localStorage.setItem(KANT_CART, JSON.stringify(cart));
        } catch (error) {
            console.warn("저장 실패", error);
        }
    }, [cart]);

    // 메뉴 추가 기능
    function addMenu(menu: Menu) {
        setCart((prev) => {
            // 결괏값을 저장할 별도의 배열 선언 (prev 건드리지 않는다.)
            const next: CartItem[] = [];
            // 이미 담긴 메뉴인지 여부
            let found = false;

            // 기존 장바구니에서 하나씩 꺼내서 새 배열에 옮김
            for (const item of prev) {
                if (item.menu.id === menu.id) {
                    // 같은 메뉴인 경우 quantity +1
                    next.push({ menu: item.menu, quantity: item.quantity + 1 });
                    found = true;
                } else {
                    // 다른 메뉴일 경우 배열에 추가
                    next.push(item);
                }
            }
            // for 끝까지 순회한 후 검색값이 없으면 found === false
            if (!found) {
                next.push({ menu: menu, quantity: 1 });
            }

            return next;
        });
    }

    // 장바구니 비우기
    function clearCart() {
        setCart([]); // 빈 배열로 교체
    }

    // 합계 금액 계산 reduce
    const total = cart.reduce(
        (sum, item) => sum + item.menu.price * item.quantity,
        0,
    );

    return { cart, addMenu, total, clearCart };
}
