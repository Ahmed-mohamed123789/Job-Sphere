import React, { useEffect, useState } from 'react'
import axios from 'axios';
import * as Yup from "yup"
import { useFormik } from 'formik';
import { useNavigate } from 'react-router-dom';

export default function VerifyCode() {
    const usePageTitle = (title) => {
        useEffect(() => { document.title = title; }, [title]);
    };
    usePageTitle("Verify Code");

    const [errorMsg, setErrorMsg] = useState(undefined);
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    async function handleVerifyCode(values) {
        try {
            setIsLoading(true);
            setErrorMsg(undefined);
            // values = { resetCode: "..." }
            await axios.post(`https://ecommerce.routemisr.com/api/v1/auth/verifyResetCode`, values);
            navigate("/update-password");
        } catch (error) {
            console.log(error.response || error);
            setErrorMsg("the code isn't valid");
        } finally {
            setIsLoading(false);
        }
    }

    const yupSchema = Yup.object().shape({
        resetCode: Yup.string().required("Verify Code is a required field")
    });

    const formic = useFormik({
        initialValues: { resetCode: "" },
        validationSchema: yupSchema,
        onSubmit: handleVerifyCode,
    });

    return (
        <div className="container mx-auto">
            <div className=" mx-auto gap-5 mt-32 px-10">
                <div className="title mb-10 md:mt-20 lg:mt-5">
                    <h2 className="text-3xl md:text-6xl text-[#013F89] dark:text-[#1761B9] smooth text-center mb-5">
                        Reset your account password
                    </h2>
                </div>

                {errorMsg && (
                    <div className="p-4 mb-4 max-w-lg text-center mx-auto text-xl text-red-800 rounded-lg bg-red-50 dark:bg-gray-800 dark:text-red-400" role="alert">
                        {errorMsg}
                    </div>
                )}

                <form onSubmit={formic.handleSubmit} className="max-w-lg mx-auto mb-20">
                    <div className="relative w-full mb-5">
                        <input
                            {...formic.getFieldProps('resetCode')}
                            type="text"
                            id="resetCode"
                            className="peer w-full border border-[#d3ddea] text-black dark:text-white bg-white rounded-xl px-4 py-3 focus:border-[#0a4ea3] focus:ring-2 focus:ring-[#0a4ea3]/20 outline-none transition placeholder-transparent"
                            placeholder=" "
                        />
                        <label
                            htmlFor="resetCode"
                            className="absolute left-4 top-1/2 -translate-y-1/2 px-1 rounded-2xl text-sm bg-white text-gray-500 smooth
                        peer-placeholder-shown:top-6 peer-placeholder-shown:-translate-y-1/2
                        peer-focus:top-0 peer-focus:text-xs peer-focus:text-black
                        peer-not-placeholder-shown:top-0 peer-not-placeholder-shown:text-xs"
                        >
                            Verify Code
                        </label>

                        {formic.touched.resetCode && formic.errors.resetCode ? (
                            <p className="text-red-500 text-sm mt-2">{formic.errors.resetCode}</p>
                        ) : null}
                    </div>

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
                                    'Verify'
                                )}
                            </button>
                        ) : (
                            <button
                                type="submit"
                                className="text-gray-400 border-2 border-gray-300 py-2 px-4 rounded-2xl"
                                disabled
                            >
                                Verify
                            </button>
                        )}
                    </div>
                </form>
            </div>
        </div>
    )
}
