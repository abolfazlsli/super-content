'use client'

import React, { useEffect } from "react"
import { useRouter } from "next/navigation"
import { getCookie } from "../services/cookie"

type UserAuthProviderProps = {
    children: React.ReactNode
    messageInfo?: {
        text: string
        type: "error" | "success" | "info" | "warning"
    }
    redirect?: boolean,
    showMessage?: boolean ,
    sucsessAction? : any ,
    failAction? :any
}

export const UserAuthProvider = ({
    children,
    redirect = false,
    showMessage = false,
    messageInfo,
    sucsessAction ,
    failAction 
}: UserAuthProviderProps) => {

    const router = useRouter()

    const handleGetUser = async () => {
        // Avoid an unauthenticated profile request on every public page.
        // The existing auth flow still runs whenever the client token exists.
        if (!getCookie("acsess_token")) return

        try {
            const { checkUserInfo } = await import("../utils/regs")
            const user = await checkUserInfo()

            if (!user) {
                if (showMessage && messageInfo && !failAction) {
                    void import("antd").then(({ message }) => {
                        switch (messageInfo.type) {
                            case "error":
                                message.error(messageInfo.text)
                                break

                            case "success":
                                message.success(messageInfo.text)
                                break

                            case "info":
                                message.info(messageInfo.text)
                                break

                            case "warning":
                                message.warning(messageInfo.text)
                                break
                        }
                    })
                }

                if (failAction) {
                    failAction()
                }

                if (redirect && !failAction) {
                    router.push("/login")
                }

                return
            }
            else {
                if (sucsessAction) {
                    sucsessAction()
                }
            }

        } catch (error) {
            console.error("Failed to check user info:", error)
        }
    }

    useEffect(() => {
        void handleGetUser()
    }, [])

    return (
        <>
            {children}
        </>
    )
}
