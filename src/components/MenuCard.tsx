// 메뉴 카드 컴포넌트(Component)
import type { Menu } from "../lib/cafeTypes";

// 이 컴포넌트가 받는 props 정의
type Props = {
    // 메뉴 정보
    menu: Menu;
    // 담기 버튼 클릭하면 App에게 장바구니에 담았다는 것을 알릴 함수
    onAdd: (menu: Menu) => void;
};

export default function MenuCard({ menu, onAdd }: Props) {
    // 카드 디자인
    // JSX(Javascript XML) 문법을 사용할 수 있는 tsx 확장자 일때 사용할 수 있다.
    return (
        <article className="rounded-2xl bg-white p-5 shadow-sm">
            {/* 메뉴 그림 */}
            <div className="mb-4 rounded-xl bg-amber-100 p-8 text-center text-4xl">
                {menu.category === "coffee" ? "☕️" : "🍵"}
            </div>
            {/* 메뉴 이름은 {name} 변수로 출력 */}
            <h2 className="text-xl font-bold">{menu.name}</h2>
            <p className="mt-2 text-stone-500">
                {menu.price.toLocaleString()}원
            </p>
            {/* 담기 버튼을 클릭하면 onAdd 함수를 호출 (파라메터는 메뉴정보) */}
            <button
                className="cursor-pointer mt-4 w-full rounded-xl bg-stone-900 p-3 font-semibold text-white hover:bg-stone-700"
                onClick={() => onAdd(menu)}
            >
                담기
            </button>
        </article>
    );
}
// Math.max
