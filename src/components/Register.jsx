import React, { useState } from 'react';
import { Link } from 'react-router';
import { createUserWithEmailAndPassword, sendEmailVerification, updateProfile } from "firebase/auth";
import { auth } from '../../firebase.config';
import { FaEye, FaEyeSlash } from 'react-icons/fa';

const Register = () => {
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const handleRegister = (e) => {
        e.preventDefault();
        console.log('register clicked!!')

        const name = e.target.name.value;
        const photo= e.target.photo.value;
        const email = e.target.email.value;
        const password = e.target.password.value;
        const terms = e.target.terms.checked;
        console.log(name,photo, email, password, terms);
        console.log({ name,photo, email, password, terms });

        //validation
        // const passwordPattern = /^.{6,}$/;

        // if(!passwordPattern.test(password)){
        //     console.log('password did not match');
        //     setError('Password Must be 6 Characters');
        //     return;
        // }

        const allPasswordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?#&])[A-Za-z\d@$!%*?#&]{8,}$/;
        if (!allPasswordPattern.test(password)) {
            alert("Password is not strong");
        }

        // reset error
        setError('');
        setSuccess(false);

        if (!terms) {
            setError('Please accept our terms and conditions');
            return;
        }

        createUserWithEmailAndPassword(auth, email, password)
            .then(result => {
                console.log('after create', result.user)
                setSuccess(true);
                e.target.reset();
                //update user profile
                const profile ={
                    displayName: name,
                    photoURL: photo,
                }
                updateProfile(result.user,profile)
                .then(result=>{
                    alert('update photo successfully')
                })
                .catch(error=>{
                    console.log(error.message)
                })
                //send email verification
                // sendEmailVerification(result.user)
                //     .then(() => {
                //         alert('Please verify your email address')
                //     })
            })
            .catch(error => {
                console.log('error happened', error.message)
                setError(error.message)
            })
    }

    const handleTogglePasswordShow = (e) => {
        e.preventDefault();
        setShowPassword(!showPassword)
    }


    return (
        <div className="hero bg-base-200 min-h-screen flex justify-center items-center">
            <div className="card w-full max-w-md shadow-xl bg-white border-2 p-6">
                <div className="card-body">
                    <h2 className="text-2xl font-bold mb-4 text-center">Register Now</h2>
                    <form onSubmit={handleRegister}>
                        <fieldset>
                            <div className="form-control mb-4">
                                <label className="label">
                                    <span className="label-text">Name</span>
                                </label>
                                <input type="text" name="name" placeholder="name" className="input input-bordered w-full" />
                            </div>
                            {/* photo url*/}
                            <div className="form-control mb-4">
                                <label className="label">
                                    <span className="label-text">Photo</span>
                                </label>
                                <input type="text" name="photo" placeholder="photo url" className="input input-bordered w-full" />
                            </div>

                            <div className="form-control mb-4">
                                <label className="label">
                                    <span className="label-text">Email</span>
                                </label>
                                <input type="email" name="email" placeholder="Email" className="input input-bordered w-full" />
                            </div>
                            <div className="form-control mb-2 relative">
                                <label className="label">
                                    <span className="label-text">Password</span>
                                </label>
                                <input type={showPassword ? 'text' : 'password'} name="password" placeholder="Password" className="input input-bordered w-full" />
                                <button onClick={handleTogglePasswordShow}
                                    className='absolute btn btn-sm font-bold top-6 right-2'>
                                    {/* <FaEye></FaEye> */}
                                    {
                                        showPassword ? <FaEyeSlash /> : <FaEye />
                                    }
                                </button>
                            </div>
                            <div>
                                <label className="label text-black font-bold">
                                    <input type="checkbox" name="terms" className='checkbox' />
                                    Accept Our Terms and Condition .
                                </label>
                            </div>

                            <button type="submit" className="btn btn-neutral w-full">Register</button>
                        </fieldset>
                        {
                            success && <p className='text-green-500 font-bold'>Account Created Successfully</p>
                        }
                        {
                            error && <p className='text-red-500 font-bold'>{error}</p>
                        }
                    </form>
                    <p className='text-center font-bold italic'>Already have an Account? <Link className='text-2xl font-bold text-green-600 cursor-pointer underline' to="/login">Please Login</Link></p>
                </div>
            </div>
        </div>
    );
};

export default Register;
