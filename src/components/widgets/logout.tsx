import { useState } from "react"
import { CuButton } from "./buttons"
import { LogoutOutlined } from "@ant-design/icons"
import { logOut } from "../../utils/regs"
import { Modal } from "antd"

export const Logout = ({ sidebar = false }: { sidebar?: boolean }) =>
{
    const [logout , setLogout] = useState<boolean>(false)
    return (
        <>
        <Modal open={logout} onOk={logOut} onCancel={() => setLogout(false)} title={"خروج از سیستم"}  okText={"بله"} cancelText={"خیر"}>
            <h1>
                آیا درباره خروج از سیستم اطمینان دارید ؟
            </h1>
        </Modal>
        {sidebar ? (
            <button
                type="button"
                onClick={() => setLogout(true)}
                className="flex h-12 w-full cursor-pointer items-center gap-3 rounded-xl px-3 text-sm font-medium text-red-600 transition-colors hover:bg-red-50"
            >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-red-50 text-lg">
                    <LogoutOutlined />
                </span>
                <span>خروج</span>
            </button>
        ) : (
        <div className="w-full flex justify-center items-center">
            <CuButton
                className="profileBtn bg-red-100! text-red-500!"
                icon={<LogoutOutlined />}
                iconPosition="end"
                onClick={() => setLogout(true)}
                size="large"
                >
                خروج
            </CuButton>
        </div>
        )}
        </>
    )
}
