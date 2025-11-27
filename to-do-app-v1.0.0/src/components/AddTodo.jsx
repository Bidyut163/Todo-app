import { nanoid } from 'nanoid';

const AddTodo = ({ todo, setTodo, todoList, setTodoList }) => {
    const onChange = (e) =>
        setTodo({ ...todo, id: nanoid(), task: e.target.value });

    const addTodo = (e) => {
        e.preventDefault();
        setTodoList([...todoList, todo]);
        setTodo({ ...todo, task: '' });
    };
    const { task } = todo;

    return (
        <form className="w-full max-w-sm mx-auto px-4 py-2" onSubmit={addTodo}>
            <div className="flex items-center border-b-2 border-teal-500 py-2">
                <input
                    className="appearance-none bg-transparent border-none w-full text-gray-700 mr-3 py-1 px-2 leading-tight focus:outline-none"
                    type="text"
                    placeholder="Add a task"
                    name={task}
                    value={task}
                    onChange={(e) => onChange(e)}
                />
                <button
                    className="shrink-0 bg-teal-500 hover:bg-teal-700 border-teal-500 hover:border-teal-700 text-sm border-4 text-white py-1 px-2 rounded"
                    type="submit"
                >
                    Add
                </button>
            </div>
        </form>
    );
};
export default AddTodo;
