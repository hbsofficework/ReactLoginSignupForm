import React from 'react'

const SignUpButton = ({ text, className }) => {
    return (
        <button className={className} style={{ width: "100%" }}>
            {text}
        </button>
    )
}

export default SignUpButton