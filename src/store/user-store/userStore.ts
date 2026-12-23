import { create } from "zustand";
import { UserInfoState } from "./type";

export const userStor = create<UserInfoState>(
    (set) => (
        {
            userInfo : null ,
            isLoggingOut : false ,
            setUser : (userInfo) => set({userInfo}),
            setIsLoggingOut : (isLoggingOut) => set({isLoggingOut})
        }
    )
)