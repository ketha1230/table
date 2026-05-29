import React,{ useEffect, useState} from "react";

function Updatepage() {
    const [currentTime, setCurrentTime] = useState(new Date().toLocalTimeString());

    useEffect(() => {
        const timer = setInterval(()=>{
            setCurrentTime(new Date().toLocalTimeString());

        },1000);

        return () => clearInterval(timer);
    },[]);
        return (
            <div>
                <h1>welcome to the react time zone</h1>
                <p>current time: {currentTime}</p>
            </div>
            );
}
export default Updatepage;