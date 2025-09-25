import { useState } from "react"

export default function Batsman() {

    const [runs, setRuns] = useState(0);
    //count sixes
    const [sixes, setsixes] = useState(0);
    //count four
    const [four, setfours] = useState(0);
//for singles runs
    const handleSingle = () =>{
        const updatedRuns = runs + 1;
        setRuns(updatedRuns);

    }

//for six runs
    const handleSix = () =>{
        const updatedRuns = runs + 6;
        const upadatedSix = sixes + 1;
        setsixes(upadatedSix);
        setRuns(updatedRuns);
    }
//for four runs
    const handlefour = () =>{
        const updatedRuns = runs + 4;
        const updatedfours = four + 1;
        setfours(updatedfours);
        setRuns(updatedRuns);
    }

    return (
        <div>
            <h3>Player: Bangladeshi Batsman</h3>
            <p><small>Six: {sixes}</small></p>
            <p><small>Four: {four}</small></p>
            {
                runs > 50 && <p>Your score : 50</p>
            }
            <h1>Score: {runs}</h1>
            <button onClick={handleSingle}>Singles</button>
            <button onClick={handlefour}>Four</button>
            <button onClick={handleSix}>Six</button>
        </div>
    )
}