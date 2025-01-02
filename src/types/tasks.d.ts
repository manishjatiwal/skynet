import type { Dispatch } from 'react'

type ActionProps = {
    dispatch: Dispatch
    tasks: Task[]
}

type Filter = 'ALL' | 'ACTIVE' | 'COMPLETED'

type InputProps = {
    dispatch: Dispatch
}

type ItemProps = {
    dispatch: Dispatch
    task: Task
}

type ListProps = {
    dispatch: Dispatch
    tasks: Task[]
}

type State = Task[]

type Task = {
    done: boolean
    id: string
    title: string
}

export { ActionProps, Filter, InputProps, ItemProps, ListProps, State, Task }
