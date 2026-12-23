import { getUsersProfile } from "../services/user-auth"
import { removeCookie } from "../services/cookie"
import { userStor } from "../store/user-store/userStore"

const {setUser} = userStor.getState()
export const checkUserInfo = async () => {
            const userRes = await getUsersProfile()
            if (userRes.sucsess) {
                setUser({...userRes.data.data.result})
                return userRes.data.data.result
            }
            return false
}


export const logOut = () => {
    userStor.getState().setIsLoggingOut(true)
    removeCookie("acsess_token")
    setUser(null)
    if (typeof window !== "undefined") {
        window.location.assign("/")
    }
}
