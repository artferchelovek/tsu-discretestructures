import {useState} from "react";

export default function GetModalUser( {setUser, data} ) {
    const [name, setName] = useState("")

    const findUser = (data, name) => {
        setUser(data.find(item => item.name.toLowerCase().startsWith(name.toLowerCase())));
    }

    return (
        <>
            <h1>sexy</h1>
            <div className="">
                <input value={name} onChange={e => setName(e.target.value)} type="text"/>
                <button onClick={() => {
                    findUser(data,name)
                }}>найти</button>
            </div>
        </>
    )
}