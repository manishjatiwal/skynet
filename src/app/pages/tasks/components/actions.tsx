import { useCallback } from 'react'
import { useSearchParams } from 'react-router'
import type { ActionProps as Props } from 'types/tasks'
import { CLEAR_COMPLETED } from '../constants'

function Actions({ dispatch, tasks }: Props) {
    const [searchParams, setSearchParams] = useSearchParams()
    const clearCompleted = useCallback(() => dispatch({ type: CLEAR_COMPLETED, payload: {} }), [])

    if (!tasks.length) return null

    const totalTasks = tasks.length
    const completedTasks = tasks.reduce((a, c) => a + +c.done, 0)
    const status = searchParams.get('status')

    return (
        <div className='actions'>
            <span>
                {totalTasks - completedTasks} of {totalTasks} left
            </span>
            <div>
                <button
                    className={`${!status ? 'active' : ''}`}
                    onClick={() => setSearchParams({})}
                >
                    All
                </button>
                <button
                    className={`${status == 'active' ? 'active' : ''}`}
                    onClick={() => setSearchParams({ status: 'active' })}
                >
                    Active
                </button>
                <button
                    className={`${status == 'completed' ? 'active' : ''}`}
                    onClick={() => setSearchParams({ status: 'completed' })}
                >
                    Completed
                </button>
            </div>
            <button className='clear' onClick={clearCompleted}>
                Clear Completed
            </button>
        </div>
    )
}

export default Actions
