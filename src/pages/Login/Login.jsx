import React, { useContext, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import decor from '../../assets/decor.png';
import { FcGoogle } from 'react-icons/fc';
import { faApple, faFacebookF } from '@fortawesome/free-brands-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import axios from 'axios';
import { UserContext } from '../../Context/UserContext';
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";

export default function Login() {
    // small hook to set page title
    const usePageTitle = (title) => {
        useEffect(() => {
            document.title = title;
        }, [title]);
    };
    usePageTitle('Login');

    const { token, setToken } = useContext(UserContext);
    const [errorMsg, setErrorMsg] = useState(undefined);
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    async function handleLogin(values) {
        try {
            setIsLoading(true);
            setErrorMsg(undefined);
            const { data } = await axios.post(
                'https://ecommerce.routemisr.com/api/v1/auth/signin',
                values
            );
            setToken(data.token);
            localStorage.setItem('userToken', data.token);
            navigate('/home');
        } catch (error) {
            const msg =
                error?.response?.data?.message ||
                error?.message ||
                'Something went wrong. Please try again.';
            setErrorMsg(msg);
        } finally {
            setIsLoading(false);
        }
    }

    const yupSchema = Yup.object().shape({
        email: Yup.string()
            .email('Email must be a valid email')
            .required('Email is required')
            .matches(
                /^((?!\.)[\w\-_.]*[^.])(@\w+)(\.\w+(\.\w+)?[^.\W])$/,
                'Email is not valid. Ensure it follows the format: example@domain.com'
            ),
        password: Yup.string()
            .required('Password is required')
            .matches(
                /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/,
                'Password must be at least 8 chars and include upper, lower, number and special char'
            ),
    });

    const formik = useFormik({
        initialValues: {
            email: '',
            password: '',
        },
        validationSchema: yupSchema,
        onSubmit: handleLogin,
    });

    const [showPassword, setShowPassword] = useState(false);
    return (
        <div className="smooth dark:bg-[#00223D] pt-5">
            <div className="container mx-auto px-5 py-10  relative">
                <div className="backgroundImg md:flex items-center justify-center hidden">
                    <img
                        src={decor}
                        alt="decorImg"
                        loading="lazy"
                        className="absolute lg:w-200 hidden lg:block md:top-0 lg:-top-20 dark:hidden pointer-events-none"
                    />
                </div>

                <div>
                    <div className="title mb-10 md:mt-20 lg:mt-5">
                        <h2 className="text-3xl md:text-6xl text-[#013F89] dark:text-[#1761B9] smooth text-center mb-5">
                            Welcome Back!
                        </h2>
                        <h3 className="text-2xl md:text-5xl text-center text-[#013F89] dark:text-[#1761B9] smooth">
                            Log in to your account
                        </h3>
                    </div>

                    <div className="form max-w-md mx-auto">
                        <form onSubmit={formik.handleSubmit} className="space-y-6 w-full mb-5">
                            <div className="relative w-full">
                                <input
                                    {...formik.getFieldProps('email')}
                                    type="email"
                                    id="email"
                                    className="peer w-full border border-[#d3ddea] text-black dark:text-white bg-white rounded-xl px-4 py-3 focus:border-[#0a4ea3] focus:ring-2 focus:ring-[#0a4ea3]/20 outline-none transition placeholder-transparent"
                                    placeholder=" "
                                />
                                <label
                                    htmlFor="email"
                                    className="absolute left-4 top-1/2 -translate-y-1/2 px-1 rounded-2xl text-sm bg-white text-gray-500 smooth
                                                peer-placeholder-shown:top-6 peer-placeholder-shown:-translate-y-1/2
                                                peer-focus:top-0 peer-focus:text-xs peer-focus:text-black
                                                peer-not-placeholder-shown:top-0 peer-not-placeholder-shown:text-xs"
                                >
                                    Email Address
                                </label>

                                {formik.touched.email && formik.errors.email ? (
                                    <p className="text-red-500 text-sm mt-2">{formik.errors.email}</p>
                                ) : null}
                            </div>

                            <div className="relative w-full pb-6 mb-0">
                                <input
                                    {...formik.getFieldProps("password")}
                                    type={showPassword ? "text" : "password"}
                                    id="password"
                                    name="password"
                                    className="peer w-full border border-[#d3ddea] bg-white text-black rounded-xl px-4 py-3 pr-12 
                                            focus:border-[#0a4ea3] focus:ring-2 focus:ring-[#0a4ea3]/20 outline-none transition placeholder-transparent"
                                    placeholder=" "
                                />

                                <label
                                    htmlFor="password"
                                    className="absolute left-4 top-1/2 -translate-y-1/2 px-1 rounded-2xl text-sm bg-white text-gray-500 smooth
                                                peer-placeholder-shown:top-6 peer-placeholder-shown:-translate-y-1/2
                                                peer-focus:top-0 peer-focus:text-xs peer-focus:text-black
                                                peer-not-placeholder-shown:top-0 peer-not-placeholder-shown:text-xs"
                                >
                                    Password
                                </label>

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-6 -translate-y-1/2 text-xl opacity-70 hover:opacity-100 z-10"
                                >
                                    {showPassword ? <AiOutlineEyeInvisible /> : <AiOutlineEye />}
                                </button>

                                {formik.touched.password && formik.errors.password && (
                                    <p className=" text-red-500 text-sm mt-2">
                                        {formik.errors.password}
                                    </p>
                                )}
                            </div>

                            <div className="text-[#013F89] hover:text-[#002b61] dark:text-white mt-2 mb-4 text-sm md:text-base dark:hover:text-gray-400 smooth text-right">
                                <Link to={"/forgetPassword"}>forget password!</Link>
                            </div>

                            <button
                                type="submit"
                                disabled={isLoading}
                                className={`w-full text-xl md:text-2xl bg-[#013F89] cursor-pointer dark:bg-[#1761B9] dark:hover:bg-[#164d90] smooth text-white py-3 rounded-lg font-mono transition flex items-center justify-center gap-2 ${isLoading ? 'opacity-50 cursor-not-allowed' : 'hover:bg-[#002b61]'
                                    }`}
                            >
                                {isLoading ? (
                                    <>
                                        <span className="w-4 h-4 border-2 border-white  border-t-transparent rounded-full animate-spin" />
                                        Loading...
                                    </>
                                ) : (
                                    'Login'
                                )}
                            </button>

                            {errorMsg && (
                                <div className="mt-2 text-center text-red-800">{errorMsg}</div>
                            )}
                        </form>

                        <div className="flex items-center w-full my-6">
                            <div className="flex-1 h-0.5 bg-gray-300" />
                            <span className="px-4 text-gray-600 dark:text-gray-300 smooth">or login with</span>
                            <div className="flex-1 h-0.5 bg-gray-300" />
                        </div>

                        <div className="loginSocials mb-10 flex items-center justify-center gap-10">
                            <FcGoogle className="text-5xl cursor-pointer bg-white p-3 rounded-full" />
                            <FontAwesomeIcon
                                icon={faFacebookF}
                                className="cursor-pointer bg-white px-2 py-3 text-2xl rounded-full text-[#0072ff]"
                            />
                            <FontAwesomeIcon
                                icon={faApple}
                                className="px-2 py-3 text-2xl bg-white rounded-full cursor-pointer"
                            />
                        </div>

                        <p className="text-xl md:text-2xl text-center smooth dark:text-white ">
                            Don't have an account?
                            <Link to={'/register'} className="text-[#013F89] dark:text-[#1761B9] smooth">
                                {' '}
                                Sign Up{' '}
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
