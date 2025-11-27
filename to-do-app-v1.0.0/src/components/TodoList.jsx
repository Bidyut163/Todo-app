import { useEffect, useState } from 'react';
import TodoItem from './TodoItem';

const TodoList = ({ todoList, removeTodo, setTodoList, filter }) => {
    const [filteredList, setFilteredList] = useState(todoList);
    useEffect(() => {
        handleFilterChange();
    }, [filter, todoList]);

    const handleFilterChange = () => {
        let updatedList;
        switch (filter) {
            case 'all':
                updatedList = todoList;
                setFilteredList(updatedList);
                break;

            case 'pending':
                updatedList = todoList.filter(
                    (todo) => todo.state === 'pending'
                );
                setFilteredList(updatedList);
                break;
            case 'completed':
                updatedList = todoList.filter(
                    (todo) => todo.state === 'completed'
                );
                setFilteredList(updatedList);
                break;

            default:
                updatedList = todoList;
        }
    };

    return (
        <ul className="divide-y divide-gray-200 px-4">
            {filteredList.map((todo) => (
                <TodoItem
                    key={todo.id}
                    todo={todo}
                    removeTodo={removeTodo}
                    todoList={todoList}
                    setTodoList={setTodoList}
                />
            ))}
        </ul>
    );
};
export default TodoList;
