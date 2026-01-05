
import Axios from "axios";
import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Button } from 'primereact/button';
import 'primereact/resources/themes/lara-light-blue/theme.css';
import 'primereact/resources/primereact.min.css';
import 'primeicons/primeicons.css';
import 'primeflex/primeflex.css';
const Game = () => {
    const [current1, setCurrent1] = useState()
    const [active1, setActive1] = useState(true)
    const [steps1, setSteps1] = useState(0)
    const [start1, setStart1] = useState()
    const [end1, setEnd1] = useState()
    const [current2, setCurrent2] = useState()
    const [active2, setActive2] = useState(false)
    const [steps2, setSteps2] = useState(0)
    const [start2, setStart2] = useState()
    const [end2, setEnd2] = useState()
    const [win, setWin] = useState(false)
    const id1 = useSelector(state => state.user.id1);
    const id2 = useSelector(state => state.user.id2);
    const name1 = useSelector(state => state.user.name1);
    const name2 = useSelector(state => state.user.name2);
    let nums1
    let nums2
    const startGame = async () => {
        nums1 = await Axios.post("http://localhost:1005/api/game/", { _id: id1 })
        setCurrent1(nums1.data.start)
        setStart1(nums1.data.start)
        setEnd1(nums1.data.end)
        nums2 = await Axios.post("http://localhost:1005/api/game/", { _id: id2 })
        setCurrent2(nums2.data.start)
        setStart2(nums2.data.start)
        setEnd2(nums2.data.end)
    }


    useEffect(() => {
        startGame()
    }, [])
    const winner=async()=>{
        console.log("winner");
        const win1=active1?'false':'true'
        const win2=active1?'true':'false'
        const res=await Axios.post("http://localhost:1005/api/file/",{name1,steps1,name2,steps2,win1,win2})
        console.log(res);
    }
    const add = () => {
        console.log("add");
        if (active1 === true) {
            setCurrent1(current1 + 1)
            setActive1(false)
            setActive2(true)
            setSteps1(steps1 + 1)
            if (current1 + 1 === end1){
                setWin(true)
                winner()}
        }
        else {
            setCurrent2(current2 + 1)
            setActive1(true)
            setActive2(false)
            setSteps2(steps2 + 1)
            if (current2 + 1 === end2){
                setWin(true)
                winner()}
        }
    }
    const minus = () => {
        if (active1 === true) {
            setCurrent1(current1 - 1)
            setActive1(false)
            setActive2(true)
            setSteps1(steps1 + 1)
            if (current1 - 1 === end1){
                setWin(true)
                    winner()}
        }
        else {
            setCurrent2(current2 - 1)
            setActive1(true)
            setActive2(false)
            setSteps2(steps2 + 1)
            if (current2 - 1 === end2){
                setWin(true)
                winner()}
        }
    }
    const kaful = () => {
        if (active1 === true) {
            setCurrent1(current1 * 2)
            setActive1(false)
            setActive2(true)
            setSteps1(steps1 + 1)
            if (current1 * 2 === end1){
                setWin(true)
                winner()}
        }
        else {
            setCurrent2(current2 * 2)
            setActive1(true)
            setActive2(false)
            setSteps2(steps2 + 1)
            if (current2 * 2 === end2){
                setWin(true)
                winner()}
        }

    }
    const chiluk = () => {
        if (active1 === true) {
            setCurrent1(current1 / 2)
            setActive1(false)
            setActive2(true)
            setSteps1(steps1 + 1)
            if (current1 / 2 === end1){
                setWin(true)
                winner()}
        }
        else {
            setCurrent2(current2 / 2)
            setActive1(true)
            setActive2(false)
            setSteps2(steps2 + 1)
            if (current2 / 2 === end2){
                setWin(true)
                winner()}
        }
    }
    // console.log(id);
    return (
        <>
             {!win ?<div style={{ display: "flex", width: "100%", height: "100vh" }}>
                <div style={{ backgroundColor: "gray", width: "20%", height: "100%" }}>
                    <><div><p>name:{name1}<br>
                    </br>start:{start1}<br></br>
                        end:{end1}<br></br>
                        current:{current1}<br></br>
                        active:{active1 ? 'true' : 'false'}<br></br>
                        steps:{steps1}</p>
                    </div>
                        <div><p> name:{name2}<br></br>
                            start:{start2}<br></br>
                            end:{end2}<br></br>
                            current:{current2}<br></br>
                            active:{active2 ? 'true' : 'false'}<br></br>
                            steps:{steps2}</p></div></>
                       
                </div>
                {!win&&<><div style={{ width: "80%", height: "100%", flexWrap: "wrap", display: "flex", justifyContent: "center", flexDirection: "row", alignItems: "center", gap: "10%" }}>
                    <div className="card flex justify-content-center" style={{ paddingTop: "3%", width: "40%" }}>
                        {active1 ?
                            <div className="flex flex-column px-8 py-1 gap-1" style={{ width: "100%", borderRadius: '12px', alignItems: "center", border: "solid black 1px" }}>
                                <div className="inline-flex flex-column gap-2" >
                                    <p style={{height:"20px",width:"100%"}}>{active1 && <i className="pi pi-arrow-down"></i>} </p>
                                    {name1}
                                    <p style={{ fontSize: "2vw" }}>{current1}</p>
                                    {end1}
                                </div>
                                <div className="flex flex-column align-items-center gap-2" style={{ width: "100%" }}>
                                    <Button label="+1" onClick={active1 && add} style={{ width: "100%" }} />
                                    <Button label="-1" onClick={active1 && minus} style={{ width: "100%" }} />
                                    <Button label="*2" onClick={active1 && kaful} style={{ width: "100%" }} />
                                    <Button label="/2" onClick={active1 && chiluk} style={{ width: "100%" }} />
                                </div>
                            </div>
                            :
                            <div className="flex flex-column px-8 py-1 gap-1" style={{ width: "100%", borderRadius: '12px', backgroundColor: "gray", alignItems: "center", border: "solid black 1px" }}>
                                <div className="inline-flex flex-column gap-2">
                                <p style={{height:"20px",width:"100%"}}></p>
                                    {name1}
                                    <p style={{ fontSize: "2vw" }}>{current1}</p>
                                    {end1}
                                </div>
                                <div className="flex flex-column align-items-center gap-2" style={{ width: "100%" }}>
                                    <Button label="+1" onClick={active1 && add} style={{ width: "100%" }} />
                                    <Button label="-1" onClick={active1 && minus} style={{ width: "100%" }} />
                                    <Button label="*2" onClick={active1 && kaful} style={{ width: "100%" }} />
                                    <Button label="/2" onClick={active1 && chiluk} style={{ width: "100%" }} />
                                </div>
                            </div>
                        }
                    </div>
                    <div className="card flex justify-content-center" style={{ paddingTop: "3%", width: "40%" }}>
                        {active2 ?
                            <div className="flex flex-column px-8 py-1 gap-1" style={{ width: "100%", borderRadius: '12px', alignItems: "center", border: "solid black 1px" }}>
                                <div className="inline-flex flex-column gap-2">
                                    <p style={{height:"20px",width:"100%"}}>{active2 && <i className="pi pi-arrow-down" ></i>}</p>
                                    {name2}
                                    <p style={{ fontSize: "2vw" }}>{current2}</p>
                                    {end2}
                                </div>
                                <div className="flex flex-column align-items-center gap-2" style={{ width: "100%" }} >
                                    <Button label="+1" onClick={active2 && add} style={{ width: "100%" }} />
                                    <Button label="-1" onClick={active2 && minus} style={{ width: "100%" }} />
                                    <Button label="*2" onClick={active2 && kaful} style={{ width: "100%" }} />
                                    <Button label="/2" onClick={active2 && chiluk} style={{ width: "100%" }} />
                                </div>
                            </div> :
                            <div className="flex flex-column px-8 py-1 gap-1" style={{ width: "100%", borderRadius: '12px', alignItems: "center", border: "solid black 1px", backgroundColor: "gray" }}>
                                <div className="flex flex-column gap-2">
                                <p style={{height:"20px",width:"100%"}}></p>
                                    {name2}
                                    <p style={{ fontSize: "2vw" }}>{current2}</p>
                                    {end2}
                                </div>
                                <div className="flex flex-column align-items-center gap-2" style={{ width: "100%" }} >
                                    <Button label="+1" onClick={active2 && add} style={{ width: "100%" }} />
                                    <Button label="-1" onClick={active2 && minus} style={{ width: "100%" }} />
                                    <Button label="*2" onClick={active2 && kaful} style={{ width: "100%" }} />
                                    <Button label="/2" onClick={active2 && chiluk} style={{ width: "100%" }} />
                                </div>
                            </div>}
                    </div>
                </div></>}
            </div> : <>
            <div className="card flex justify-content-center" style={{paddingTop:"10%"}}>
                    <div className="flex flex-column px-8 py-5 gap-4" style={{ borderRadius: '12px',alignItems:"center", backgroundImage: 'radial-gradient(circle at left top, var(--primary-400), var(--primary-700))' }}>
                        <div className="flex flex-column gap-2" style={{display:"flex",flexDirection:"column", justifyContent:"center"}}>
                            {/* <label htmlFor="username" className="flex align-items-center gap-2" style={{paddingLeft:"30%",}}> */}
                            <i className="pi pi-search" style={{ color: 'var(--primary-color)' }}></i>
                             <p style={{ width: "100%", textAlign: "center" }}> Winner</p>
                             <p style={{ width: "100%", textAlign: "center", fontSize: "40px" }} >{active1?name2:name1}</p>
                              <p style={{ width: "100%", textAlign: "center" }}>{active1?steps2:steps1}</p>
                            {/* </label> */}
                        </div>
                    </div>
        </div>
            {/* <div style={{display:"flex",justifyContent:"center",alignItems:"center"}}>
                        <div className="card flex justify-content-center" style={{ paddingTop: "3%", width: "40%" }}>
                             <div className="flex flex-column px-8 py-1 gap-1" style={{ width: "100%", borderRadius: '12px', alignItems: "center", border: "solid black 1px" }}>
                            <div className="inline-flex flex-column gap-2" style={{ lineHeight: "0.5" }}>
                                {active1 ?
                               <> Winner<br></br>
                                <p style={{ fontSize: "2vw" }}>{name2}</p><br></br>
                                with {steps2} steps</>:
                                <>
                                 Winner<br></br>
                                <p>{name1}</p><br></br>
                                with {steps1} steps
                                </>}
                            </div>
                        </div></div></div> */}
                        </>}
            {/* {!win?<><p>name:{name1}<br>
        </br>start:{start1}<br></br>
        end:{end1}<br></br>
        current:{current1}<br></br>
        active:{active1?'true':'false'}<br></br>
        steps:{steps1}<br></br>
        name:{name2}<br></br>
        start:{start2}<br></br>
        end:{end2}<br></br>
        current:{current2}<br></br>
        active:{active2?'true':'false'}<br></br>
        steps:{steps2}</p>
        <hr style={{ borderTop: '1px solid black',  width: '100%' }} />
        {name1}<br></br>
        {current1}<br></br>
        {end1}<br></br>
        <button onClick={active1&&add}>+1</button>
        <button onClick={active1&&minus}>-1</button>
        <button onClick={active1&&kaful}>*2</button>
        <button onClick={active1&&chiluk}>/2</button>
        <hr style={{ borderTop: '1px solid black',  width: '100%' }} />
        {name2}<br></br>
        {current2}<br></br>
        {end2}<br></br>
        <button onClick={active2&&add}>+1</button>
        <button onClick={active2&&minus}>-1</button>
        <button onClick={active2&&kaful}>*2</button>
        <button onClick={active2&&chiluk}>/2</button>
</>:<>{active1?<p>winner {name2} {steps2}</p>:<p>winner {name1} {steps1}</p>}</>} */}
        </>
    )
}
export default Game