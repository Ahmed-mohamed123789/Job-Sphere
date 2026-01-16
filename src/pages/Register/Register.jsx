import React, { useContext, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import decor from "../../assets/decor2.png";
import { FcGoogle } from "react-icons/fc";
import { faApple, faFacebookF } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import axios from "axios";
import { UserContext } from "../../Context/UserContext";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";






export default function Register() {
    // small hook to set page title
    const usePageTitle = (title) => {
        useEffect(() => {
            document.title = title;
        }, [title]);
    };
    usePageTitle("Sign Up");

    const { token, setToken } = useContext(UserContext);
    const [errorMsg, setErrorMsg] = useState(undefined);
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    async function handleSubmit(values) {
        try {
            setIsLoading(true);
            setErrorMsg(undefined);
            const { data } = await axios.post(
                "https://ecommerce.routemisr.com/api/v1/auth/signup",
                values
            );
            if (data?.token) {
                setToken(data.token);
                localStorage.setItem("userToken", data.token);
            }
            navigate("/login");
        } catch (error) {
            const msg =
                error?.response?.data?.message ||
                error?.message ||
                "Something went wrong. Please try again.";
            setErrorMsg(msg);
        } finally {
            setIsLoading(false);
        }
    }

    const yupSchema = Yup.object().shape({
        name: Yup.string()
            .required("Name is required")
            .min(5, "Name must be at least 5 chars")
            .max(15, "Name must be at most 15 chars"),
        email: Yup.string()
            .email("Email must be a valid email")
            .required("Email is required")
            .matches(
                /^((?!\.)[\w\-_.]*[^.])(@\w+)(\.\w+(\.\w+)?[^.\W])$/,
                "Email is not valid. Ensure it follows the format: example@domain.com"
            ),
        password: Yup.string()
            .required("Password is required")
            .matches(
                /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/,
                "Password mut be at least 8 chars and include upper, lower, number and special char"
            ),
        rePassword: Yup.string()
            .required("Re-password is required")
            .oneOf([Yup.ref("password"), null], "Passwords must match"),
        Phone: Yup.string()
            .required("Phone is required")
            .matches(/^(010|011|012|015)[0-9]{8}$/, "Phone number is not valid"),
    });

    const formik = useFormik({
        initialValues: {
            name: "",
            email: "",
            password: "",
            rePassword: "",
            Phone: "",
        },
        validationSchema: yupSchema,
        onSubmit: handleSubmit,
    });

    const [showPassword, setShowPassword] = useState(false);
    const [showRePassword, setShowRePassword] = useState(false);

    return (
        <div className="smooth dark:bg-[#00223D] pt-5">
            <div className="container mx-auto px-5 py-13 lg:py-5  relative">
                <div className="absolute inset-0 -z-10 flex items-start justify-center pointer-events-none">
                    <img
                        src={decor}
                        alt="decorImg"
                        loading="lazy"
                        className="absolute lg:w-350 hidden lg:block md:top-0 lg:-top-20 dark:hidden"
                    />
                </div>

                <div className="relative z-10">
                    <div className="title mb-10 md:mt-20 lg:mt-0">
                        <h2 className="text-3xl md:text-5xl text-[#013F89] dark:text-[#1761B9] smooth text-center mb-5">
                            Create Account
                        </h2>
                        <h3 className="text-2xl md:text-4xl text-center text-[#013F89] dark:text-[#1761B9] smooth">
                            Get AI feedback on your CV instantly
                        </h3>
                    </div>

                    <div className="form max-w-md mx-auto z-20">
                        

                        <form onSubmit={formik.handleSubmit} className="space-y-6 w-full mb-5">
                            {/* Name */}
                            <div className="relative w-full">
                                <input
                                    {...formik.getFieldProps("name")}
                                    type="text"
                                    id="name"
                                    name="name"
                                    className="peer w-full border border-[#d3ddea] bg-white text-black  rounded-xl px-4 py-3 focus:border-[#0a4ea3] focus:ring-2 focus:ring-[#0a4ea3]/20 outline-none transition placeholder-transparent"
                                    placeholder=" "
                                />
                                <label
                                    htmlFor="name"
                                    className="absolute left-4 top-1/2 -translate-y-1/2 px-1 rounded-2xl text-sm text-gray-500  bg-white dark:text-[#00223D] smooth peer-placeholder-shown:top-6 peer-placeholder-shown:-translate-y-1/2 peer-focus:top-0 peer-focus:text-xs peer-focus:text-black dark:peer-focus:text-[#00223D] peer-not-placeholder-shown:top-0 peer-not-placeholder-shown:text-xs"
                                >
                                    Name
                                </label>
                                {formik.touched.name && formik.errors.name ? (
                                    <p className="text-red-500 text-sm mt-2">{formik.errors.name}</p>
                                ) : null}
                            </div>

                            {/* Email */}
                            <div className="relative w-full">
                                <input
                                    {...formik.getFieldProps("email")}
                                    type="email"
                                    id="email"
                                    name="email"
                                    className="peer w-full border border-[#d3ddea] bg-white text-black  rounded-xl px-4 py-3 focus:border-[#0a4ea3] focus:ring-2 focus:ring-[#0a4ea3]/20 outline-none transition placeholder-transparent"
                                    placeholder=" "
                                />
                                <label
                                    htmlFor="email"
                                    className="absolute left-4 top-1/2 -translate-y-1/2 px-1 rounded-2xl text-sm text-gray-500  bg-white dark:text-[#00223D] smooth peer-placeholder-shown:top-6 peer-placeholder-shown:-translate-y-1/2 peer-focus:top-0 peer-focus:text-xs peer-focus:text-black dark:peer-focus:text-[#00223D] peer-not-placeholder-shown:top-0 peer-not-placeholder-shown:text-xs"
                                >
                                    Email Address
                                </label>
                                {formik.touched.email && formik.errors.email ? (
                                    <p className="text-red-500 text-sm mt-2">{formik.errors.email}</p>
                                ) : null}
                            </div>

                            {/* Password */}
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

                            {/* Re-password */}
                            <div className="relative w-full pb-6 mb-0">
                                <input
                                    {...formik.getFieldProps("rePassword")}
                                    type={showRePassword ? "text" : "password"}
                                    id="rePassword"
                                    name="rePassword"
                                    className="peer w-full border border-[#d3ddea] bg-white text-black rounded-xl px-4 py-3 pr-12 
                                    focus:border-[#0a4ea3] focus:ring-2 focus:ring-[#0a4ea3]/20 outline-none transition placeholder-transparent"
                                    placeholder=" "
                                />

                                <label
                                    htmlFor="rePassword"
                                    className="absolute left-4 top-1/2 -translate-y-1/2 px-1 rounded-2xl text-sm bg-white text-gray-500 smooth
                                    peer-placeholder-shown:top-6 peer-placeholder-shown:-translate-y-1/2
                                    peer-focus:top-0 peer-focus:text-xs peer-focus:text-black
                                    peer-not-placeholder-shown:top-0 peer-not-placeholder-shown:text-xs"
                                >
                                    Re-password
                                </label>

                                <button
                                    type="button"
                                    onClick={() => setShowRePassword(!showRePassword)}
                                    className="absolute right-4 top-6 -translate-y-1/2 text-xl opacity-70 hover:opacity-100 z-10"
                                >
                                    {showRePassword ? <AiOutlineEyeInvisible /> : <AiOutlineEye />}
                                </button>

                                {formik.touched.rePassword && formik.errors.rePassword && (
                                    <p className="text-red-500 text-sm mt-2">
                                        {formik.errors.rePassword}
                                    </p>
                                )}
                            </div>


                            {/* Phone */}
                            <div className="relative w-full">
                                <input
                                    {...formik.getFieldProps("Phone")}
                                    type="text"
                                    id="Phone"
                                    name="Phone"
                                    className="peer w-full border border-[#d3ddea] bg-white text-black  rounded-xl px-4 py-3 focus:border-[#0a4ea3] focus:ring-2 focus:ring-[#0a4ea3]/20 outline-none transition placeholder-transparent"
                                    placeholder=" "
                                />
                                <label
                                    htmlFor="Phone"
                                    className="absolute left-4 top-1/2 -translate-y-1/2 px-1 rounded-2xl text-sm text-gray-500  bg-white dark:text-[#00223D] smooth peer-placeholder-shown:top-6 peer-placeholder-shown:-translate-y-1/2 peer-focus:top-0 peer-focus:text-xs peer-focus:text-black dark:peer-focus:text-[#00223D] peer-not-placeholder-shown:top-0 peer-not-placeholder-shown:text-xs"
                                >
                                    Phone
                                </label>
                                {formik.touched.Phone && formik.errors.Phone ? (
                                    <p className="text-red-500 text-sm mt-2">{formik.errors.Phone}</p>
                                ) : null}
                            </div>

                            <button
                                type="submit"
                                disabled={isLoading}
                                className={`w-full text-xl md:text-2xl bg-[#013F89] cursor-pointer dark:bg-[#1761B9] dark:hover:bg-[#164d90] smooth text-white py-3 rounded-lg font-mono transition flex items-center justify-center gap-2 ${isLoading ? "opacity-50 cursor-not-allowed" : "hover:bg-[#002b61]"
                                    }`}
                            >
                                {isLoading ? (
                                    <>
                                        <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                        Loading...
                                    </>
                                ) : (
                                    "Sign Up"
                                )}
                            </button>

                            {errorMsg && (
                                <div className="mt-2 text-center text-red-800">{errorMsg}</div>
                            )}
                        </form>

                        <div className="flex items-center w-full my-6">
                            <div className="flex-1 h-0.5 bg-gray-300" />
                            <span className="px-4 text-gray-600 dark:text-gray-300 smooth">or sign up with</span>
                            <div className="flex-1 h-0.5 bg-gray-300" />
                        </div>

                        <div className="loginSocials mb-5 flex items-center justify-center gap-10">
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

                        <p className="text-lg md:text-2xl text-center smooth dark:text-white ">
                            Already have an account?
                            <Link to={"/login"} className="text-[#013F89] dark:text-[#1761B9] smooth">
                                {" "}
                                Log In{" "}
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
