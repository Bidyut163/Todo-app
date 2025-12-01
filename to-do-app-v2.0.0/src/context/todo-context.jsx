import { nanoid } from 'nanoid';
import { createContext, useContext, useReducer } from 'react';
import { todoReducer } from '../reducers/todoReducer';

const todoInitialState = {
    todo: { id: '', task: '', state: 'pending' },
    todoList: JSON.parse(localStorage.getItem('todos')) || [],
};

const TodoContext = createContext(todoInitialState);

export const TodoProvider = ({ children }) => {
    const [state, dispatch] = useReducer(todoReducer, todoInitialState);

    const setTodo = (task) => {
        dispatch({
            type: 'SET_TODO',
            payload: { todo: { id: nanoid(), task: task, state: 'pending' } },
        });
    };

    const setTodoList = (todoList) => {
        dispatch({
            type: 'SET_TODOLIST',
            payload: { todoList: todoList },
        });
    };

    const value = {
        todo: state.todo,
        setTodo,
        todoList: state.todoList,
        setTodoList,
    };

    return (
        <TodoContext.Provider value={value}>{children}</TodoContext.Provider>
    );
};

export const useTodo = () => {
    const context = useContext(TodoContext);
    return context;
};
