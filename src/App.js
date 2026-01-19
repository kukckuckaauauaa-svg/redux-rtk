import React from "react";
import ToggleBox from "./component/store/ToogleBox";
import EditTodoForm from "./component/store/todo/EditTodoForm";
import TodoList from "./component/store/todo/TodoList";
import Item from "./item/Item";
import Stat from "./component/Stat";




function App() {
  return (
    <div>
      <h1>Redux Toolkit</h1>
      {/* <ToggleBox/> */}
      {/* <EditTodoForm/> */}
      <Item/>
      <Stat/>
    </div>
  );
}

export default App;
