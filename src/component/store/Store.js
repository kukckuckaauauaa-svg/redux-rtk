import { configureStore, createSlice } from "@reduxjs/toolkit";


const counterSlice = createSlice({
  name: "counter",
  initialState: { value: 0 },
  reducers: {
    increment: (s) => { s.value++ },
    decrement: (s) => { s.value-- },
    reset: (s) => { s.value = 0 },
  },
});
export const { increment, decrement, reset } = counterSlice.actions;

const todoSlice = createSlice({
  name: "todo",
  initialState: { list: [] },
  reducers: {
    addTodo: (s, a) => { s.list.push({ id: Date.now(), title: a.payload, completed: false }) },
    removeTodo: (s, a) => { s.list = s.list.filter(t => t.id !== a.payload) },
    toggleTodo: (s, a) => {
      const todo = s.list.find(t => t.id === a.payload);
      if (todo) todo.completed = !todo.completed;
    },
    clearTodos: (s) => { s.list = [] },
    editTodo: (s, a) => {
      const todo = s.list.find(t => t.id === a.payload.id);
      if (todo) todo.title = a.payload.title;
    },
  },
});
export const { addTodo, removeTodo, toggleTodo, clearTodos, editTodo } = todoSlice.actions;


const uiSlice = createSlice({
  name: "ui",
  initialState: { isOpen: false, text: "" },
  reducers: {
    toggle: (s) => { s.isOpen = !s.isOpen },
    open: (s) => { s.isOpen = true },
    close: (s) => { s.isOpen = false },
    setText: (s, a) => { s.text = a.payload },
    clearText: (s) => { s.text = "" },
  },
});
export const { toggle, open, close, setText, clearText } = uiSlice.actions;


const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [],
  },
  reducers: {
    addItem: (s, a) => { s.items.push(a.payload) },
    removeItem: (s, a) => { s.items = s.items.filter(i => i.id !== a.payload) },
    clearCart: (s) => { s.items = [] },
    increaseQty: (s, a) => {
      const item = s.items.find(i => i.id === a.payload);
      if (item) item.qty++;
    },
    decreaseQty: (s, a) => {
      const item = s.items.find(i => i.id === a.payload);
      if (item && item.qty > 1) item.qty--;
    },
  },
});
export const { addItem, removeItem, clearCart, increaseQty, decreaseQty } = cartSlice.actions;

const colorSlice = createSlice({
  name: 'color',
  initialState: {
    primyColor: 'blue',
    secondaryColor: 'brown'
  },
  
  reducers: {
    colorChange: (state, action) => {
      state.primyColor = action.payload
    }, 
    setSecondaryColor: (state, action) => {
      state.secondaryColor = action.payload
    }
  },
});
export const { colorChange, setSecondaryColor } = colorSlice.actions

export const store = configureStore({
  reducer: {
    counter: counterSlice.reducer,
    todo: todoSlice.reducer,
    ui: uiSlice.reducer,
    cart: cartSlice.reducer,
  },
});