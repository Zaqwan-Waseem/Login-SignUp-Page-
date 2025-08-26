import React, { useState } from "react";

export default function AuthForm() {
    const [isLogin, setIsLogin] = useState(true); // used this hook, to toggle between login & signUp 
    return (
        <div className="container">
            <div className="form-container">
                <div className="form-toggle">
                <button className={isLogin ? "active" : ""} onClick={() => setIsLogin(true)}> Login </button>
                <button className={!isLogin ? "active" : ""} onClick={() => setIsLogin(false)}> SignUp </button>
                </div>
                { isLogin ? // Conditional Rendering (Ternary Operator) , // if true then login page would be appear
                    <>      
                        <div className="form">
                            <h2> Login form </h2>
                            <input type="email" placeholder="Email" />
                            <input type="password" placeholder="password" />
                            <a href="#"> Forgot Password? </a>
                            <button>Login</button>
                            <p>
                            Not a Member?{' '}
                            <a href="#" onClick={() => setIsLogin(false)}> 
                                SignUp Now
                            </a> 
                            </p>
                        </div>
                    </>
                    : // If false, then signUp page will appear 
                    <>
                        <div className="form">
                        <h2> SignUp form </h2>
                        <input type="email" placeholder="Email" />
                        <input type="password" placeholder="password" />
                        <input type="password" placeholder="confirm password" />
                        <button>SignUp</button>
                        </div>
                    </>
                }
            </div>
        </div>
    );
}
