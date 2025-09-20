import { useState, useEffect } from "react";

import "./App.css";
function App() {
  const [input, setInput] = useState("");
  const [ch, setCh] = useState([]);
  const [todos, setTodos] = useState(() => {
    const save = localStorage.getItem("todos");
    return save ? JSON.parse(save) : [];
  });
  const Check = (index) => {
    setCh((prev) => {
      const newCh = [...prev];
      newCh[index] = !newCh[index];
      return newCh;
    });
  };
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);
  function deleteClick(index) {
    setTodos(todos.filter((_, i) => i !== index)); //필터 매서드 이용해서 투두 배열중에서 삭제할 인덱스가 아닌거만 남겨놓기
  }
  const handleClick = () => {
    if (input.trim() === "") return; //입력이 공백인지 검사하기 trim써서
    setTodos([...todos, input]); //... -> 전개연산자  배열안의 모든 인덱스 삽입하는거
    setInput(""); //입력하면 다시 공백으로 만들어주기
  };
  return (
    <div className="all">
      <input
        className="input"
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="할일을 적으시게"
      />
      <button className="button" onClick={handleClick}>
        추가
      </button>
      {todos.map((todo, index) => (
        <div className="list">
          {" "}
          <input
            type="checkbox"
            checked={ch[index] || false}
            onChange={() => Check(index)}
          ></input>
          <span
            className="todo"
            key={index}
            style={{
              textDecoration: ch[index] ? "line-through" : "none",
            }}
          >
            {todo}
          </span>
          <button className="del" onClick={() => deleteClick(index)}>
            제거
          </button>
        </div>
      ))}
    </div>
  );
}
export default App;
