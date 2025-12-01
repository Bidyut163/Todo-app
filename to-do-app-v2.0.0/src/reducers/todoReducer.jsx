export const todoReducer = (state, action) => {
    const { type, payload } = action;

    switch (type) {
        case 'SET_TODO':
            return { ...state, todo: payload.todo };
        case 'SET_TODOLIST':
            return { ...state, todoList: payload.todoList };
        default:
            throw new Error('No cases found!');
    }
};
