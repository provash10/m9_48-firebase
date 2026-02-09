import { sendPasswordResetEmail, signInWithEmailAndPassword } from 'firebase/auth';
import React, { useRef, useState } from 'react';
import { Link } from 'react-router';
import { auth } from '../../firebase.config';

const Login = () => {
    const [error, setError] = useState('');
    const emailRef = useRef();

    const handleLogin=(e)=>{
        e.preventDefault();
        console.log('Login Ok');

        const name = e.target.name.value;
        const email = e.target.email.value;
        const password = e.target.password.value;
        // const terms = e.target.terms.checked;
        console.log(name, email, password);
        console.log({name, email, password})

        setError('');

        signInWithEmailAndPassword(auth,email,password)
        .then(result=>{
            console.log(result.user)
            if(!result.user.emailVerified){
                alert('Please Verify Your Email Address')
            }
        })
        .catch(error=>{
            console.log(error.message)
            setError(error)
        })
    }

    const handleForgetPassword=()=>{
        // console.log('forget password',emailRef.current);
        const email = emailRef.current.value;
        console.log('forget password',email);
        sendPasswordResetEmail(auth, email)
        .then(()=>{
            alert('Please check your email')
        })
        .catch(error=>{
            console.log(error.message)
        })

    }

    return (
        <div className="hero bg-base-200 min-h-screen flex justify-center items-center">
            <div className="card w-full max-w-md shadow-xl bg-white border-2 p-6">
                <div className="card-body">
                    <h2 className="text-2xl font-bold mb-4 text-center">Login Now</h2>
                    <form onSubmit={handleLogin}>
                       <fieldset>
                         <div className="form-control mb-4">
                            <label className="label">
                                <span className="label-text">Name</span>
                            </label>
                            <input type="text" name="name" placeholder="name" className="input input-bordered w-full" />
                        </div>
                        <div className="form-control mb-4">
                            <label className="label">
                                <span className="label-text">Email</span>
                            </label>
                            <input ref={emailRef} type="email" name="email" placeholder="Email" className="input input-bordered w-full" />
                        </div>
                        <div className="form-control mb-2">
                            <label className="label">
                                <span className="label-text">Password</span>
                            </label>
                            <input type="password" name="password" placeholder="Password" className="input input-bordered w-full" />
                        </div>

                        <div onClick={handleForgetPassword} className="mb-4">
                            <a className="link link-hover text-sm">Forgot password?</a>
                        </div>

                        <button type="submit" className="btn btn-neutral w-full">Login</button>
                       </fieldset>
                    </form>
                    {
                        error && <p className='text-red-500 font-bold'>{error}</p>
                    }
                    <p className='text-center font-bold italic'>Don't Have an Account? <Link className='text-2xl font-bold text-green-600 cursor-pointer underline' to="/register">Please Register</Link></p>
                </div>
            </div>
        </div>
    );
};

export default Login;