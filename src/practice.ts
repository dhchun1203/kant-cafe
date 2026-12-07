// 1. 변수 타입 표기
const name: string = "아메리카노";
const price: number = 3000;
const size: string = "tall";

let quantity: number = 2;
quantity = quantity + 1;

// 2. 배열 타입
const prices: number[] = [3000, 4000];
console.log(prices);

// 3. 함수 매개변수의 타입, 반환 타입
function total(price: number, quantity: number): number {
  return price * quantity;
}

console.log(total(price, quantity));
