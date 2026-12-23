export type UserInfo = {
    name : string 
    username : string
    phone : string
    role : "managers" | "students" | "admin"
}

export type UserInfoState = {
    userInfo :  UserInfo | null
    isLoggingOut : boolean
    setUser : (userInfo : UserInfo | null) => void
    setIsLoggingOut : (isLoggingOut : boolean) => void
}