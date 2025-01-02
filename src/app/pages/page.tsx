import { Link } from 'react-router'

function Home() {
    return (
        <ul>
            <li>
                <Link to='/portfolio'>Portfolio</Link>
            </li>
            <li>
                <Link to='/tasks'>Tasks</Link>
            </li>
        </ul>
    )
}

export default Home
