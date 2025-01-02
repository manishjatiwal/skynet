import type { State } from 'types/tasks'
import { ADD_TASK, CLEAR_COMPLETED, REMOVE_TASK, TOGGLE_TASK, UPDATE_TASK } from './constants'

function reducer(state: State, action: Action): State {
    switch (action.type) {
        case ADD_TASK:
            return state.concat([
                { done: false, id: crypto.randomUUID(), title: action.payload.title }
            ])
        case CLEAR_COMPLETED:
            return state.filter(task => !task.done)

        case REMOVE_TASK:
            return state.filter(task => task.id !== action.payload.id)

        case TOGGLE_TASK:
            return state.map(task => {
                if (task.id == action.payload.id) task.done = !task.done
                return task
            })
        case UPDATE_TASK:
            return state.map(task => {
                if (task.id == action.payload.id) task.title = action.payload.title
                return task
            })
        default:
            return state
    }
}

export default reducer
