import { useState } from "react";

// On/Off 상태 , 반대로 뒤집는 함수 커스텀 Hook
export function useToggle(initial = false) {
  // 처음 값으로 on 상태 설정
  const [on, setOn] = useState(initial);
  // 이전값(prev)을 반대로 뒤집는다.
  const toggle = () => setOn((prev) => !prev);

  // 상태, 함수 반환
  return { on, toggle };
}
