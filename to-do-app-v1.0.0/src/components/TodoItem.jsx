import { FaTrashAlt } from 'react-icons/fa';

const TodoItem = ({ todo, removeTodo, todoList, setTodoList }) => {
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

    return (
        <li className="py-4">
            <div className="flex items-center">
                <input
                    id="todo1"
                    name="todo1"
                    type="checkbox"
                    className="h-4 w-4 text-teal-600 focus:ring-teal-500 border-gray-300 rounded"
                    checked={todo.state === 'completed'}
                    onChange={() => updateTodoList(todo.id)}
                />
                <label
                    htmlFor="todo1"
                    className="ml-3 block text-gray-900 w-80"
                >
                    <span className="text-lg font-medium">{todo.task}</span>
                </label>
                <p className="text-md font-light text-red-500 cursor-pointer transition-all hover:text-red-700 hover:scale-105">
                    <FaTrashAlt onClick={() => removeTodo(todo.id)} />
                </p>
            </div>
        </li>
    );
};
export default TodoItem;
