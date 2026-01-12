import { createSlice, nanoid } from "@reduxjs/toolkit";
const initialState={
    items:[],
}
const todoSlice=createSlice({
    name:"todos",
    initialState,
    reducers:{
        addTodo:(state,action)=>{
            state.items.push({
                id:nanoid(),
                text:action.payload.trim(),
                completed:false,
                createdAt:new Date().toISOString(),

            });
        },
        deleteTodo:(state,action)=>{
            state.items=state.items.filter(todo=>todo.id!==action.payload);
        },
        editTodo:(state,action)=>{
            const {id,text}=action.payload;
            const todo=state.items.find(t=>t.id===id);
            if(todo)todo.text=text.trim();
        },
        toggleTodo: (state, action) => {
      const todo = state.items.find(t => t.id === action.payload);
      if (todo) todo.completed = !todo.completed;
    },
    }
});

export const {addTodo,deleteTodo,editTodo,toggleTodo}=todoSlice.actions;
export default todoSlice.reducer;