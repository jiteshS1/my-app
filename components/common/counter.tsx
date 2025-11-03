'use client'

import { useEffect, useState } from "react"

export function Counter(){
    const [counter, setCounter] = useState(0);
    const [isRunning, setCounterStatus] = useState(false);
    
    function updateCounter(newNum: number){
        setCounter(counter+newNum);
        setCounterStatus(true);
    }
    const resetCounter = () => {
        setCounter(0);
        setCounterStatus(false);
    }
    const startCounter = () => {
        updateCounter(60);        
    }
    useEffect(() =>{
            if(isRunning && counter > 0)
            {
                const interval =  setInterval(() => setCounter(counter-1), 1000);
                return () => clearInterval(interval);
            }
        }, 
        [isRunning, counter]
    );
    return <>
        <div className="border-2 border-amber-950">
            <div className="flex flex-col">
                <div className="flex gap-7">
                    <button onClick={() => {startCounter();}}>Start for 1min</button>
                    <button onClick={()=>resetCounter()}>Reset</button>
                    <button onClick={()=>updateCounter(10)}>+10s</button>
                    <button onClick={()=>updateCounter(-10)}>-10s</button>
                </div>
                <div>
                    <h5 className="">{counter}</h5>
                </div>
            </div>
        </div>
    </>
}