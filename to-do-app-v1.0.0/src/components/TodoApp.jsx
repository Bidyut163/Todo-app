import { useEffect, useState } from 'react';
import TodoList from './TodoList';
import AddTodo from './AddTodo';
import FilterTodos from './FilterTodos';

const TodoApp = () => {
    const [todo, setTodo] = useState({ id: '', task: '', state: 'pending' });
    const [todoList, setTodoList] = useState(
        JSON.parse(localStorage.getItem('todos')) || []
    );

    const [filter, setFilter] = useState('all');

    const removeTodo = (id) => {
        const updatedList = todoList.filter((todo) => todo.id !== id);
        setTodoList(updatedList);
    };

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
            <AddTodo
                todo={todo}
                setTodo={setTodo}
                todoList={todoList}
                setTodoList={setTodoList}
            />
            <TodoList
                todoList={todoList}
                removeTodo={removeTodo}
                setTodoList={setTodoList}
                filter={filter}
            />
            <FilterTodos setFilter={setFilter} />
        </div>
    );
};
export default TodoApp;
