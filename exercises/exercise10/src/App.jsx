import { useSelector, useDispatch } from 'react-redux';
import './App.css';

function App() {
    const count = useSelector(state => state.count);
    const dispatch = useDispatch();

    return (
        <div>
            <h1>Exercise 10</h1>
            <h2>React Redux Counter</h2>

            <h2>Count: {count}</h2>

            <button onClick={() => dispatch({ type: 'INCREMENT' })}>
                Increment
            </button>

            <button onClick={() => dispatch({ type: 'DECREMENT' })}>
                Decrement
            </button>

            <button onClick={() => dispatch({ type: 'RESET' })}>
                Reset
            </button>
        </div>
    );
}

export default App;