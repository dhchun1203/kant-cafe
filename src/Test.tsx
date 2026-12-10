import { useToggle } from "./hooks/useToggle";

export default function Test() {
  // 커스텀 Hook
  const { on, toggle } = useToggle();

  return (
    <div>
      <button onClick={toggle}>{on ? "❤️" : "🤍"}</button>
    </div>
  );
}
