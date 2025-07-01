import '../styles/CSS/register.css'

import {Helmet} from 'react-helmet-async'
import { useRef, useState } from "react"
import gsap from 'gsap'

export default function Register(){

    const [response, setResponse] = useState(null)

    const form = useRef(null)

    const username = useRef(null)
    const email = useRef(null)
    const password = useRef(null) 
    const submit = useRef(null)
    const pin = useRef(null)
    const pinForm = useRef(null)

    const credential_send = async e => {
        e.preventDefault()

        let response = await fetch(`${import.meta.env.VITE_BACKEND_URI}/register`, { // if React created with Vite create, use import.meta and use VITE prefix
            credentials: "include",
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                username: username.current?.value.trim(),
                email: email.current.value?.trim(),
                password: password.current?.value.trim()
            })
        })

        let message = await response.json()
        if (message.message) setResponse(message.message)
    }

    const email_verification = async e => {
        e.preventDefault()

        gsap.set (
            pinForm.current,
            {
                display: "flex"
            }
        )

        console.log(pin.current)
    }

    return <div className="Register">
        <Helmet>
            <title>Register | ChatIO</title>
        </Helmet>

        <form onSubmit={email_verification} method="POST" ref={form}>
            <div>
                <h1>ChatIO</h1>
                <h2>membership</h2>
            </div>
            <input type="text" placeholder='username' ref={username}/>
            <input type="text" placeholder='email' ref={email}/>
            <input type="password" placeholder='password' ref={password}/>
            <button type="submit" ref={submit}>Submit</button>
        </form>

        {/* HERE */}
        {/* Suspected issue: If press enter, both form are submitted causing error as the pin input is empty */}
        <form onSubmit={credential_send} method="POST" ref={pinForm}>
            <div ref={pin}>
                <input type="number" min="1" max="1"/>
                <input type="number" min="1" max="1"/>
                <input type="number" min="1" max="1"/>
                <input type="number" min="1" max="1"/>
                <input type="number" min="1" max="1"/>
                <input type="number" min="1" max="1"/>
            </div>
            <button type="submit">CONFIRM</button>
        </form>

        {(()=>{
            if (response) return <><p>{response}</p></>
        })()}
    </div>

}

