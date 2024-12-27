import { Link } from 'react-router'
import Routes from './routes'
import { useState } from 'react'

function App() {
    const [comp, setComp] = useState<any>(null)
    const handleClick = () => {
        import('./test').then((module) => setComp({ Comp: module.default }))
    }
    return (
        <div>
            {comp ? <comp.Comp /> : null}
            <button type='button' onClick={handleClick}>
                Load
            </button>
            <Link to='/account'>Account</Link>
            <Link to='/'>Home</Link>
            <Routes />
        </div>
    )
}

export default App
