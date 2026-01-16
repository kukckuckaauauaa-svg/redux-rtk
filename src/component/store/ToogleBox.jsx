import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { toggle } from "./Store";

export default function ToggleBox() {
  const open = useSelector((s) => s.ui.isOpen);
  const dispatch = useDispatch();

  return (
    <>
      <button onClick={() => dispatch(toggle())}>
        {open ? "Закрыть" : "Открыть"}
      </button>

      {open && <div>Открытый блок</div>}
    </>
  );
}
