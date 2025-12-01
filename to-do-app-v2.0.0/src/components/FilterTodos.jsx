const FilterTodos = ({ setFilter }) => {
    return (
        <div className="flex flex-wrap justify-center my-3 border-t-2 border-indigo-500 pt-3">
            <div className="flex items-center me-4">
                <input
                    id="all-radio"
                    type="radio"
                    name="radio"
                    className="w-4 h-4 text-red-600 bg-gray-100 border-gray-300 focus:ring-red-500 dark:focus:ring-red-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                    onChange={() => setFilter('all')}
                />
                <label
                    htmlFor="all-radio"
                    className="ms-2 text-sm font-medium text-gray-900 dark:text-gray-300"
                >
                    All Todos
                </label>
            </div>
            <div className="flex items-center me-4">
                <input
                    id="completed-radio"
                    type="radio"
                    name="radio"
                    className="w-4 h-4 text-red-600 bg-gray-100 border-gray-300 focus:ring-red-500 dark:focus:ring-red-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                    onChange={() => setFilter('completed')}
                />
                <label
                    htmlFor="completed-radio"
                    className="ms-2 text-sm font-medium text-gray-900 dark:text-gray-300"
                >
                    Completed Todos
                </label>
            </div>
            <div className="flex items-center me-4">
                <input
                    id="pending-radio"
                    type="radio"
                    name="radio"
                    className="w-4 h-4 text-red-600 bg-gray-100 border-gray-300 focus:ring-red-500 dark:focus:ring-red-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                    onChange={() => setFilter('pending')}
                />
                <label
                    htmlFor="pending-radio"
                    className="ms-2 text-sm font-medium text-gray-900 dark:text-gray-300"
                >
                    Pending Todos
                </label>
            </div>
        </div>
    );
};
export default FilterTodos;
