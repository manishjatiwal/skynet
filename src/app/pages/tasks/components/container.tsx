import { ReactNode } from 'react'

type Props = {
    children: ReactNode
}

function Container(props: Props) {
    return <div className='task-container'>{props.children}</div>
}

export default Container
