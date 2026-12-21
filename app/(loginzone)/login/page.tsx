"use client"

import { useState } from "react"
import { Eye, EyeOff, LoaderCircle, LockKeyhole, User2 } from "lucide-react"
import { Button } from "antd"
import Input from "../../../src/components/widgets/input"

import { useRouter } from "next/navigation"
import Link from "next/link"
import { checkUserInfo } from "../../../src/utils/regs"
import { setCookie } from "../../../src/services/cookie"
import { createUsersLogin } from "../../../src/services/user-auth"

export default function Page() {
    const [showPassword, setShowPassword] = useState(false)
    const [username , setUsername] = useState("")
    const [password , setPassword] = useState("")
    const [isSubmitting, setIsSubmitting] = useState(false)
    const router = useRouter()
    const handleLogin = async () => {
        if (isSubmitting) return

        setIsSubmitting(true)

        try {
            const res = await createUsersLogin({
                username : username ,
                password : password
            })
            if (res.sucsess) {
                setCookie("acsess_token" , res.data.data.result.token)
                const user = await checkUserInfo()
                if (user) {
                    router.push("/dashboard")
                }
            }
        } finally {
            setIsSubmitting(false)
        }
    }
    return (
        <main
            dir="rtl"
            className="min-h-screen w-full bg-gray-50 flex items-center justify-center px-4"
        >
            <div className="w-full max-w-md">
                {/* Logo / Brand */}
                <div className="text-center mb-8">
                    <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-3xl bg-(--primary) text-white shadow-sm">
                        <LockKeyhole size={24} strokeWidth={1.8} />
                    </div>

                    <h1 className="text-2xl font-bold tracking-tight text-gray-900">
                        خوش آمدید
                    </h1>

                    <p className="mt-2 text-sm text-gray-500">
                        برای ورود به حساب کاربری خود وارد شوید
                    </p>
                </div>

                {/* Card */}
                <div className="rounded-3xl border border-gray-200 bg-white p-7 shadow-sm sm:p-8">
                    <form
                        className="space-y-5"
                        aria-busy={isSubmitting}
                        onSubmit={(event) => {
                            event.preventDefault()
                            void handleLogin()
                        }}
                    >
                        <fieldset disabled={isSubmitting} className="contents">
                        {/* Email */}
                        <div>
                            <label
                                htmlFor="username"
                                className="mb-2 block text-sm font-medium text-gray-700"
                            >
                                نام کاربری / شماره تلفن
                            </label>

                            <Input id="username" onChange={(e) => setUsername(e.target.value)} icon={<User2 />} placeholder="نام کاربری یا شماره تلفن را وارد کنید" />
                        </div>

                        {/* Password */}
                        <div>
                            <div className="mb-2 flex items-center justify-between">
                                <label
                                    htmlFor="password"
                                    className="block text-sm font-medium text-gray-700"
                                >
                                    رمز عبور
                                </label>

                                <Button
                                    type="text"
                                    className="text-xs font-medium text-gray-500 transition hover:text-gray-900"
                                >
                                    رمز عبور را فراموش کرده‌اید؟
                                </Button>
                            </div>

                            <div className="relative">
                                <LockKeyhole
                                    size={19}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                                />

                                <input
                                    id="password"
                                    type={showPassword ? "text" : "password"}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="رمز عبور خود را وارد کنید"
                                    className="h-12 w-full rounded-xl border border-gray-200 bg-gray-50 pr-11 pl-11 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-gray-900 focus:bg-white focus:ring-2 focus:ring-gray-900/5"
                                />

                                <Button
                                    type="text"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute! left-4! top-1/2! -translate-y-1/2 text-gray-400 transition hover:text-gray-700"
                                    aria-label={
                                        showPassword
                                            ? "مخفی کردن رمز عبور"
                                            : "نمایش رمز عبور"
                                    }
                                >
                                    {showPassword ? (
                                        <EyeOff size={19} />
                                    ) : (
                                        <Eye size={19} />
                                    )}
                                </Button>
                            </div>
                        </div>

                        {/* Remember */}
                        <div className="flex items-center gap-2">
                            <input
                                id="remember"
                                type="checkbox"
                                className="h-4 w-4 rounded border-gray-300 accent-(--primary)"
                            />

                            <label
                                htmlFor="remember"
                                className="cursor-pointer text-sm text-gray-600 py-2"
                            >
                                مرا به خاطر بسپار
                            </label>
                        </div>

                        {/* Submit */}
                        <Button
                            htmlType="submit"
                            type="primary"
                            size="large"
                            disabled={isSubmitting}
                            aria-busy={isSubmitting}
                            className="group relative h-12 w-full overflow-hidden rounded-xl bg-(--primary)! text-sm font-semibold text-white shadow-[0_8px_24px_rgba(12,137,254,0.2)] transition duration-300 hover:bg-black active:scale-[0.99] disabled:cursor-wait disabled:opacity-100"
                        >
                            <span className="relative inline-flex items-center justify-center gap-2">
                                {isSubmitting && <LoaderCircle size={18} className="animate-spin" aria-hidden="true" />}
                                {isSubmitting ? "در حال ورود..." : "ورود به حساب"}
                            </span>
                        </Button>
                        </fieldset>
                    </form>

                    {/* Register */}
                    <div className="mt-6 border-t border-gray-100 pt-6 text-center">
                        <span className="text-sm text-gray-500">
                            حساب کاربری ندارید؟
                        </span>
                        <Link href={"/register"}>
                            <Button
                                type="text"
                                className="mr-1! text-sm! font-semibold! hover:underline! text-(--primary)!"
                            
                            >
                                ثبت‌نام کنید
                            </Button>
                        </Link>
                    </div>
                </div>

                {/* Footer */}
                <p className="mt-6 text-center text-xs text-gray-400">
                    با ورود به حساب، شرایط استفاده و حریم خصوصی را می‌پذیرید.
                </p>
            </div>
        </main>
    )
}
