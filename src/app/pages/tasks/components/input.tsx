import { KeyboardEvent } from 'react'
import type { InputProps as Props } from 'types/tasks'
import { ADD_TASK } from '../constants'

function Input({ dispatch }: Props) {
    const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
        const target = event.target as HTMLInputElement
        if (event?.code === 'Enter' && target?.value?.length) {
            dispatch({
                type: ADD_TASK,
                payload: { title: target.value }
            })
            target.value = ''
        }
    }

    return <input className='input' onKeyDown={handleKeyDown} placeholder='What to do?' />
}

export default Input
