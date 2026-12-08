// 메뉴 데이터 가져오기
import { menus } from "./data";
// 메뉴 카드 컴포넌트
import MenuCard from "./MenuCard";
// 타입 가져오기
import type { CartItem, Menu } from "./types";
// Hook 가져오기
import { useState } from "react";

function App() {
    // 장바구니 상태 (처음에 빈 배열)
    // const [T 변수, setMethod] useState<T>(초기값);
    const [cart, setCart] = useState<CartItem[]>([]);

    // MenuCard의 onAdd 함수(이벤트) 호출되면 자동으로 호출할 함수
    // 메뉴 담기 : 이전에 담기 메뉴가 있으면 수량 +1, 없으면 새로 추가
    function addMenu(menu: Menu) {
        setCart((prev) => {
            // 이전에 담긴 메뉴가 있는지 확인
            const exists = prev.some((item) => item.menu.id === menu.id);
            if (exists) {
                return prev.map((item) =>
                    item.menu.id === menu.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item,
                );
            }
            // 처음 담은 메뉴
            return [...prev, { menu, quantity: 1 }];
        });
    }

    // 합계 금액 계산
    const total = cart.reduce(
        (sum, item) => sum + item.menu.price * item.quantity,
        0,
    );

    return (
        <div className="min-h-screen bg-stone-100 text-stone-800">
            {/* 상단 헤더: 가게 이름과 페이지 제목 */}
            <header className="bg-stone-900 px-6 py-5 text-white">
                <div className="mx-auto max-w-5xl">
                    <p className="text-sm font-semibold tracking-widest text-amber-300">
                        KANT CAFE
                    </p>
                    <h1 className="text-2xl font-bold">오늘의 메뉴</h1>
                </div>
            </header>

            {/* 본문: 큰 화면(lg)에서는 3칸 그리드 */}
            <main className="mx-auto grid max-w-5xl gap-6 p-6 lg:grid-cols-3">
                {/* 왼쪽 2칸: 메뉴 영역 (검색창·로딩 문구는 나중에 section 위에 들어옵니다) */}
                <div className="lg:col-span-2">
                    {/* 메뉴 카드 목록: 작은 화면 1열, sm(640px~) 2열 */}
                    <section className="grid gap-4 sm:grid-cols-2">
                        {/* 메뉴 카드 1장 */}
                        {menus.map((menu) => (
                            <MenuCard
                                key={menu.id}
                                menu={menu}
                                onAdd={addMenu}
                            />
                        ))}
                        {/*
              <MenuCard key=1 menu=menu1 />
              <MenuCard key=2 menu=menu2 />
              <MenuCard key=3 menu=menu3 />
            */}
                    </section>
                </div>

                {/* 오른쪽 1칸: 장바구니 */}
                <aside className="h-fit rounded-2xl bg-white p-5 shadow-sm">
                    <h2 className="text-lg font-bold">장바구니</h2>
                    {cart.length === 0 && <p>장바구니가 비어있습니다.</p>}
                    {cart.map((item) => (
                        <p key={item.menu.id}>
                            {item.menu.name} x {item.quantity}
                        </p>
                    ))}
                    <p className="mt-2 font-bold pt-4 border-t">
                        합계: {total.toLocaleString()}원
                    </p>
                </aside>
            </main>
        </div>
    );
}

export default App;
