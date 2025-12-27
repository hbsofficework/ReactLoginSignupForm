import React from 'react'

const SignUpInput = ({ type, placeholder, icon }) => {
    return (
        <div className="mb-3 input-group">
            {icon && (
                <span className="input-group-text bg-white">
                    <i className={`bi ${icon}`} style={{ fontSize: "1.1rem" }}></i>
                </span>
            )}
            <input type={type} className="form-control" placeholder={placeholder} />
        </div>
    )
}

export default SignUpInput