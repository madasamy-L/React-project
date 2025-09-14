import { createContext, useEffect, useState } from "react";
import App from "./App";
import Home from "./component/Home";

export const valu = createContext()

export default function Concre() {
    const [user, setUser] = useState([])
    function fechdata() {
        fetch("./sample.json")
            .then((user) => user.json())
            .then((alldata) => {
                console.log(alldata);
                setUser(alldata)
            })
    }

    useEffect(() => {
        fechdata()
    }, [])
    return (
        <>
        <valu.Provider value={user}>
            <Home/>
        </valu.Provider>
        </>
    )
}