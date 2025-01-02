import { useReducer } from 'react'
import Actions from './components/actions'
import Container from './components/container'
import Input from './components/input'
import List from './components/list'
import reducer from './reducer'

import './styles.css'

function Page() {
    const [tasks, dispatch] = useReducer(reducer, [])

    return (
        <Container>
            <h1>tasks</h1>
            <Input dispatch={dispatch} />
            <List tasks={tasks} dispatch={dispatch} />
            <Actions dispatch={dispatch} tasks={tasks} />
        </Container>
    )
}

export default Page
