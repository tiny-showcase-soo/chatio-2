import '../styles/CSS/register.css'

import {Helmet} from 'react-helmet-async'
import { useRef, useState } from "react"
import gsap from 'gsap'

export default function Register(){

    const [response, setResponse] = useState(null)
    const [valid, setValid] = useState(null)
    const [mail, setMail] = useState(null)
    const [pinState, setPinState] = useState(null)

    const form = useRef(null)

    const username = useRef(null)
    const email = useRef(null)
    const password = useRef(null) 
    const submit = useRef(null)
    const pinNumber = useRef(null)
    const pinForm = useRef(null)

    const credential_send = async () => {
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

        const message = await response.json()
        if (message.message) setResponse(message.message)
    }

    const pinCheck = async e => {
        if (e.key === 'Enter' && e.target.type !== 'submit') {
            e.preventDefault()
        }

        e.preventDefault()

        const pinArr = pinNumber.current.children
        let pin = ''

        for (let pinChild of pinArr) {
            pin += String(pinChild.value)
        }

        console.log(pin)

        const response = await fetch (
            `${import.meta.env.VITE_BACKEND_URI}/pin_check`,
            {
                "credentials": "include",
                "method": "POST",
                "headers": {
                    "Content-Type": "application/json"
                },
                "body": JSON.stringify(
                    {
                        pin: pin
                    }
                )
            }
        )

        const response_data = await response.json()

        if (response_data.pin == false) {
            setPinState ("Invalid PIN")
        }
        else if (response_data.pin == true) {
            credential_send ()
        }
    }

    const email_verification = async () => {
        gsap.set (
            form.current,
            {
                display: "none"
            }
        )

        gsap.set (
            pinForm.current,
            {
                display: "flex"
            }
        )

        let response = await fetch (
            `${import.meta.env.VITE_BACKEND_URI}/mail`,
            {
                credentials: "include",
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(
                    {
                        "email": email.current.value?.trim()
                    }
                )
            }
        )

        let response_data = await response.json()

        setMail (response_data.mail)
    }

    const validation = async e => {
        if (e.key === 'Enter' && e.target.type !== 'submit') {
            e.preventDefault()
        }

        e.preventDefault()

        let response = await fetch (
            `${import.meta.env.VITE_BACKEND_URI}/validate`,
            {
                credentials: "include",
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(
                    {
                        username: username.current?.value.trim(),
                        email: email.current.value?.trim(),
                        password: password.current?.value.trim()
                    }
                )
            }
        )

        let response_data = await response.json()

        if (response_data.valid == true) {
            setValid (null)
            email_verification()
        } else if (response_data.valid != true) {
            setValid ("Your password is not strong enough")
        }
    }

    return <div className="Register">
        <Helmet>
            <title>Register | ChatIO</title>
        </Helmet>

        <form onSubmit={validation} method="POST" ref={form}>
            <div>
                <h1>ChatIO</h1>
                <h2>membership</h2>
            </div>
            <input type="text" placeholder='username' ref={username}/>
            <input type="text" placeholder='email' ref={email}/>
            <input type="password" placeholder='password' ref={password}/>
            <button type="submit" ref={submit}>Submit</button>
        </form>

        {/* Confirmed issue: If press enter, both form are submitted causing error as the pin input is empty */}
        <form onSubmit={pinCheck} method="POST" ref={pinForm}>
            <div ref={pinNumber}>
                <input type="text" maxLength="1" pattern="[0-9]"/>
                <input type="text" maxLength="1" pattern="[0-9]"/>
                <input type="text" maxLength="1" pattern="[0-9]"/>
                <input type="text" maxLength="1" pattern="[0-9]"/>
                <input type="text" maxLength="1" pattern="[0-9]"/>
                <input type="text" maxLength="1" pattern="[0-9]"/>
            </div>
            <button type="submit">CONFIRM</button>
        </form>

        {(()=>{
            if (response) {
                return <><p>{response}</p></>
            }
            else if (valid) {
                return <><p>{valid}</p></>
            }
            else if (pinState) {
                return <><p>{pinState}</p></>
            }
            else if (mail) {
                return <><p>{mail}</p></>
            }
        })()}
    </div>

}

