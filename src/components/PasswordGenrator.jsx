import React, { useEffect, useState } from 'react'

const PasswordGenrator = () => {

    const [length, setLength] = useState(0);
    const [password,setPassword]=useState("")
    const [number, setNumber] = useState(false);
    const [character, setCharacter] = useState(false);


    const passwordGenrator=()=>{

        let str='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';

        if(number){
            str+="0123456789"
        }
        if(character){
            str+="!@#$%^&*())"
        }
        let pass="";
        for(let i=0;i<length;i++){
          pass+= str[Math.floor(Math.random()*str.length)]
        }
        setPassword(pass);
    }
    useEffect(()=>{
        passwordGenrator();
    },[length,number,character])

    
    return (
        <>
            <div className='text-center'>
                <h1 className='font-bold text-2xl'>Password Genrator</h1>
                <div>
                    <h2 className='font-bold text-lg pt-4'>{password}</h2>
                    <div className='flex justify-around py-4 items-center'>
                        <div>
                            <input min={5} max={15} type="range" value={length} onChange={(e) => setLength(e.target.value)} />
                            <label htmlFor="">Length({length})</label>
                        </div>
                        <div>
                            <input type="checkbox" name="" id="" value={number} onClick={(e) => setNumber(!number)} />
                            <label htmlFor="">Number</label>
                        </div>
                        <div>
                            <input type="checkbox" name="" id="" value={character} onClick={(e) => setCharacter(!character)} />
                            <label htmlFor="">Character</label>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default PasswordGenrator