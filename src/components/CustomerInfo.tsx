import { createContext, useContext } from "react";

type Customer = {
    name: string;
    grade: "일반" | "VIP";
};

// 공유하기 위해 사용(상태가 유지?)

// 1. Context 생성

const CustomerContext = createContext<Customer>({
    name: "손님",
    grade: "일반",
});

// 2. Context에서 값 꺼내오기
function CustomerProps() {
    const customer = useContext(CustomerContext);
    return (
        <p>
            {customer.name}님, {customer.grade} 등급 입니다.
        </p>
    );
}

export function CustomerInfo() {
    const loginUser: Customer = { name: "김칸트", grade: "VIP" };
    return (
        <CustomerContext value={loginUser}>
            <CustomerProps />
        </CustomerContext>
    );
}
