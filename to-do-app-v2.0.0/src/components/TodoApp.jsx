import { useEffect, useState } from 'react';
import TodoList from './TodoList';
import AddTodo from './AddTodo';
import FilterTodos from './FilterTodos';
import { useTodo } from '../context';

const TodoApp = () => {
    const { todoList } = useTodo();

    const [filter, setFilter] = useState('all');

    useEffect(() => {
        localStorage.setItem('todos', JSON.stringify(todoList));
    }, [todoList]);

    return (
        <div className="max-w-md mx-auto bg-white shadow-lg rounded-lg overflow-hidden mt-16">
            <div className="px-4 py-2">
                <h1 className="text-gray-800 font-bold text-2xl uppercase">
                    To-Do List
                </h1>
            </div>
            <AddTodo />
            <TodoList filter={filter} />
            <FilterTodos setFilter={setFilter} />
        </div>
    );
};
export default TodoApp;
