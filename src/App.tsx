// 메뉴 카드 컴포넌트
import MenuCard from "./components/MenuCard";
// 타입 가져오기
import type { Menu } from "./lib/cafeTypes";
// Hook 가져오기
import { useState, useEffect } from "react";
// 폼 제출(Form Submit)용 이벤트 타입
import type { SubmitEvent } from "react";
// 커스텀 훅
import { useCart } from "./hooks/useCart";
import { CustomerInfo } from "./components/CustomerInfo";

function App() {
    const { cart, addMenu, total, clearCart } = useCart();

    // =======================================
    // 서버로 부터 메뉴 로딩
    const [remoteMenus, setRemoteMenus] = useState<Menu[]>([]);
    // 로딩 진행 상태
    const [loading, setLoading] = useState(true);
    // 오류 메시지 상태
    const [error, setError] = useState("");

    // 화면 처음 랜더링 될 때 실행
    useEffect(() => {
        // 메뉴를 불러오는 로직 : 비동기 함수 (async / await)
        async function load() {
            try {
                // 파이썬 서버에 menus.json 요청
                const res = await fetch("/api/menus.json", {
                    cache: "no-store",
                });
                // 응답 코드 코드 200이 아닌지 확인
                if (!res.ok) throw new Error(`메뉴 요청 실패 (${res.status})`);
                // 응답 JSON 객체 배열로 변환
                const data: Menu[] = await res.json();
                setRemoteMenus(data);
            } catch (e) {
                // 파이썬 서버에서 로딩 실패 했을 경우 public 폴더에 있는 JSON 로딩
                // public 폴더 빌드시 그대로 배포
                const localDB = await fetch("/menus.json", {
                    cache: "no-store",
                });
                // JSON 문자열을 객체 배열로 변환
                const localData: Menu[] = await localDB.json();
                setRemoteMenus(localData);

                // setRemoteMenus(menus);
                // 오류 메시지 출력
                setError(e instanceof Error ? e.message : "알 수 없는 오류");
            } finally {
                setLoading(false);
            }
        }

        // 함수 실행
        load();
    }, []);

    // ===========================================
    // 검색어 상태 정의
    const [query, setQuery] = useState("");
    // 검색어가 포함된 메뉴만 필터링 처리
    const filtered = remoteMenus.filter((menu) =>
        menu.name.includes(query.trim()),
    );

    // ===========================================
    // 주문 기능
    // 주문자 이름 상태 정의
    const [customer, setCustomer] = useState("");

    // 주문 폼 제출 처리
    function submitOrder(e: SubmitEvent<HTMLFormElement>) {
        // 화면 갱신 동작 금지
        e.preventDefault();
        // 이름이 입력하지 않았거나, 장바구니(cart)가 비어있는 경우
        // if (!customer.trim() || cart.length === 0) return;
        if (cart.length === 0) {
            alert("장바구니가 비었습니다.");
            return;
        }

        // 장바구니 비우기
        clearCart();

        // TODO: 백앤드 서버에 데이터 전송
        // 확인 메시지 출력
        alert(`${customer}님, 주문이 완료되었습니다.`);
    }

    return (
        <div className="min-h-screen bg-stone-100 text-stone-800">
            {/* <ContextExample /> */}
            {/* 상단 헤더: 가게 이름과 페이지 제목 */}
            <header className="bg-stone-900 px-6 py-5 text-white">
                <div className="mx-auto max-w-5xl">
                    <p className="text-sm font-semibold tracking-widest text-amber-300">
                        KANT CAFE
                    </p>
                    <h1 className="text-2xl font-bold">오늘의 메뉴</h1>
                </div>
                <div>
                    <CustomerInfo />
                </div>
            </header>

            {/* 본문: 큰 화면(lg)에서는 3칸 그리드 */}
            <main className="mx-auto grid max-w-5xl gap-6 p-6 lg:grid-cols-3">
                {/* 왼쪽 2칸: 메뉴 영역 (검색창·로딩 문구는 나중에 section 위에 들어옵니다) */}
                <div className="lg:col-span-2">
                    {/* 검색창: 입력값을 query 상태에 연결 */}
                    <input
                        className="mb-4 border rounded border-stone-300 p-1 w-full"
                        placeholder="메뉴 검색"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                    />

                    {/* 데이터 로딩 여부 표시 */}
                    {loading && <p>불러오는 중 ...</p>}
                    {error && <p>{error}</p>}

                    {/* 메뉴 카드 목록: 작은 화면 1열, sm(640px~) 2열 */}
                    <section className="grid gap-4 sm:grid-cols-2">
                        {/* 메뉴 카드 1장 */}
                        {filtered.map((menu, i) => (
                            <MenuCard key={i} menu={menu} onAdd={addMenu} />
                        ))}
                    </section>
                </div>

                {/* 오른쪽 1칸: 장바구니 */}
                <aside className="h-fit rounded-2xl bg-white p-5 shadow-sm">
                    <h2 className="text-lg font-bold">장바구니</h2>

                    {/* 비어있을 경우 안내문구 */}
                    {cart.length === 0 && <p>장바구니가 비어있습니다.</p>}
                    {cart.map((item) => (
                        <p key={item.menu.id}>
                            {item.menu.name} x {item.quantity}
                        </p>
                    ))}

                    {/* 합계 금액 */}
                    <p className="mt-2 font-bold pt-4 border-t">
                        합계: {total.toLocaleString()}원
                    </p>

                    {/* 장바구니 비우기 */}
                    <button
                        className="cursor-pointer mt-3 text-stone-500 underline disabled:opacity-50"
                        onClick={clearCart}
                        disabled={cart.length === 0}
                    >
                        장바구니 비우기
                    </button>

                    <form onSubmit={submitOrder}>
                        <input
                            className="border rounded border-stone-500 p-2 flex-1 min-w-0"
                            placeholder="이름"
                            required
                            value={customer}
                            onChange={(e) => setCustomer(e.target.value)}
                        />
                        <button
                            disabled={cart.length === 0}
                            className="rounded-lg bg-blue-400 px-3 py-2 m-1 disabled:opacity-60"
                        >
                            주문 확인
                        </button>
                    </form>
                </aside>
            </main>
        </div>
    );
}

export default App;

/**
 * 1. 이름, 주문하기 버튼 CSS 적용
 * 2. 장바구니 비어있는 경우 메시지 출력 (팝업)
 * 3. 주문완료 후 장바구니 비우기
 */
