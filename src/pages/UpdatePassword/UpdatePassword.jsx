import React, { useEffect, useState } from 'react'
import * as Yup from "yup"
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useFormik } from 'formik';
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";

export default function UpdatePassword() {
    const usePageTitle = (title) => {
        useEffect(() => {
            document.title = title;
        }, [title]);
    };
    usePageTitle("Update Password")

    const [errorMsg, setErrorMsg] = useState(undefined)
    const [isLoading, setIsLoading] = useState(false)
    const navigate = useNavigate()
    async function handleLogin(values) {
        try {
            setIsLoading(true)
            const { data } = await axios.put(`https://ecommerce.routemisr.com/api/v1/auth/resetPassword`, values)
            navigate("/login")


        } catch (error) {
            setErrorMsg(error.response.data.message)
        }
        finally {
            setIsLoading(false)
        }
    }
    const yupSchema = Yup.object().shape({
        email: Yup.string().email().required().matches(/^((?!\.)[\w\-_.]*[^.])(@\w+)(\.\w+(\.\w+)?[^.\W])$/, "Email is not valid"),
        newPassword: Yup.string().required("New Password is a required field").matches(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$ %^&*-]).{8,}$/, "Password is not valid"),
    });


    const formic = useFormik({
        initialValues: {
            email: "",
            newPassword: "",
        },
        validationSchema: yupSchema,
        onSubmit: handleLogin,
    })

    const [showPassword, setShowPassword] = useState(false);
    return (
        <div className="container mx-auto">
            <div className="   mx-auto  gap-5  mt-32 px-10">

                <div className="title mb-10 md:mt-20 lg:mt-5">
                    <h2 className="text-3xl md:text-6xl text-[#013F89] dark:text-[#1761B9] smooth text-center mb-5">
                        Update Password
                    </h2>
                    {/* <h3 className="text-2xl text-center text-[#013F89] dark:text-[#1761B9] smooth">
                            Enter your email to receive a verification code
                        </h3> */}
                </div>
                {
                    errorMsg &&
                    <div className="p-4 mb-4 max-w-lg text-center mx-auto text-xl text-red-800 rounded-lg bg-red-50 dark:bg-gray-800 dark:text-red-400" role="alert">
                        {errorMsg}
                    </div>
                }

                <form onSubmit={formic.handleSubmit} className="   max-w-lg mx-auto  mb-20">


                    {/* email */}
                    <div className="relative w-full mb-5">
                        <input
                            {...formic.getFieldProps('email')}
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

                        {formic.touched.email && formic.errors.email ? (
                            <p className="text-red-500 text-sm mt-2">{formic.errors.email}</p>
                        ) : null}
                    </div>
                    {
                        formic.errors.email &&
                        <div className="p-4 mb-4 text-sm text-center text-red-800 rounded-lg bg-red-50 dark:bg-gray-800 dark:text-red-400" role="alert">
                            {formic.errors.email}
                        </div>
                    }


                    {/* new password */}

                    <div className="relative w-full mb-5">
                        <input
                            {...formic.getFieldProps('password')}
                            type={showPassword ? "text" : "password"}
                            id="newPassword"
                            name='newPassword'
                            className="peer w-full border border-[#d3ddea] text-black dark:text-white bg-white rounded-xl px-4 py-3 focus:border-[#0a4ea3] focus:ring-2 focus:ring-[#0a4ea3]/20 outline-none transition placeholder-transparent"
                            placeholder=" "
                        />
                        <label
                            htmlFor="password"
                            className="absolute left-4 top-1/2 -translate-y-1/2 px-1 rounded-2xl text-sm bg-white text-gray-500 smooth
                                                peer-placeholder-shown:top-6 peer-placeholder-shown:-translate-y-1/2
                                                peer-focus:top-0 peer-focus:text-xs peer-focus:text-black
                                                peer-not-placeholder-shown:top-0 peer-not-placeholder-shown:text-xs"
                        >
                            New Password
                        </label>

                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-4 top-6 -translate-y-1/2 text-xl opacity-70 hover:opacity-100 z-10"
                        >
                            {showPassword ? <AiOutlineEyeInvisible /> : <AiOutlineEye />}
                        </button>

                        {formic.touched.email && formic.errors.email ? (
                            <p className="text-red-500 text-sm mt-2">{formic.errors.email}</p>
                        ) : null}
                    </div>
                    {
                        formic.errors.newPassword &&
                        <div className="p-4 mb-4 text-sm text-center text-red-800 rounded-lg bg-red-50 dark:bg-gray-800 dark:text-red-400" role="alert">
                            {formic.errors.newPassword}
                        </div>
                    }




                    <div className="flex justify-between items-center">
                        {formic.isValid && formic.dirty ? (
                            <button
                                disabled={isLoading}
                                type="submit"
                                className="text-white disabled:opacity-40 bg-blue-500 default-btn smooth cursor-pointer hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg px-4 py-2 text-center flex items-center justify-center gap-2"
                            >
                                {isLoading ? (
                                    <>
                                        <span
                                            className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"
                                            role="status"
                                            aria-hidden="true"
                                        />
                                        <span className="sr-only">Loading</span>
                                        Loading...
                                    </>
                                ) : (
                                    'Update Password'
                                )}
                            </button>
                        ) : (
                            <button
                                type="submit"
                                className="text-gray-400 border-2 border-gray-300 py-2 px-4 rounded-2xl"
                                disabled
                            >
                                Update Password
                            </button>
                        )}
                    </div>
                </form>


            </div>
        </div>
    )
}