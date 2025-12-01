import { FaTrashAlt } from 'react-icons/fa';
import { useTodo } from '../context';

const TodoItem = ({ todoItem }) => {
    const { todoList, setTodoList } = useTodo();
    const updateTodoList = (id) => {
        const updatedList = todoList.map((todo) => {
            if (todo.id === id) {
                todo.state === 'pending'
                    ? (todo.state = 'completed')
                    : (todo.state = 'pending');
            }

            return todo;
        });

        setTodoList(updatedList);
    };

    const removeTodo = (id) => {
        const updatedList = todoList.filter((todo) => todo.id !== id);
        setTodoList(updatedList);
    };

    return (
        <li className="py-4">
            <div className="flex items-center">
                <input
                    id={todoItem.id}
                    name={todoItem.id}
                    type="checkbox"
                    className="h-4 w-4 text-teal-600 focus:ring-teal-500 border-gray-300 rounded"
                    checked={todoItem.state === 'completed'}
                    onChange={() => updateTodoList(todoItem.id)}
                />
                <label
                    htmlFor={todoItem.id}
                    className="ml-3 block text-gray-900 w-80"
                >
                    <span className="text-lg font-medium">{todoItem.task}</span>
                </label>
                <p className="text-md font-light text-red-500 cursor-pointer transition-all hover:text-red-700 hover:scale-105">
                    <FaTrashAlt onClick={() => removeTodo(todoItem.id)} />
                </p>
            </div>
        </li>
    );
};
export default TodoItem;
