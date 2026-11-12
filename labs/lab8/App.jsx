/**
 
Purpose:

Define the top level component where we will later be able to inject other class and functional components into

 */

import { useState } from "react";
// later import your class and functional components here to inject into App
import Student from "./Student";


function App(){
    const [showStudent, setShowStudent] = useState(true)

    // This return in App function component is returning from the implicit ()
    return(
        <article>
            <h1>
                Week 10 - React Events and Lifecycle
            </h1>
            <button onClick={ () => setShowStudent(!showStudent)}> 
            { showStudent ? "Hide" : "Show" } Student
            </button>

            {showStudent && <Student studentId="1111111111"></Student>} 
        </article>
    )
}

export default App;