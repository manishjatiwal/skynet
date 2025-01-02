import { useCallback, useMemo } from 'react'
import type { ListProps, ItemProps } from 'types/tasks'
import { REMOVE_TASK, TOGGLE_TASK } from '../constants'
import { useSearchParams } from 'react-router'

function Item({ dispatch, task }: ItemProps) {
    const { done, id, title } = task

    const removeTask = useCallback(() => dispatch({ type: REMOVE_TASK, payload: { id } }), [])
    const toggleTask = useCallback(() => dispatch({ type: TOGGLE_TASK, payload: { id } }), [])

    return (
        <li className={`list-item ${done ? 'done' : ''}`} key={id}>
            <input checked={done} type='checkbox' onChange={toggleTask} />
            <input type='text' disabled value={title} />
            <button onClick={removeTask}>&#10005;</button>
        </li>
    )
}

function List({ dispatch, tasks }: ListProps) {
    const [searchParams] = useSearchParams()
    const status = searchParams.get('status')

    const list = useMemo(() => {
        if (status === 'active') return tasks.filter(task => !task.done)
        if (status === 'completed') return tasks.filter(task => task.done)
        return tasks
    }, [status, tasks])

    return (
        <ul className='list-container'>
            {list.map(task => (
                <Item dispatch={dispatch} key={task.id} task={task} />
            ))}
        </ul>
    )
}

export default List
