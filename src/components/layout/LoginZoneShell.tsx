"use client";

import { message } from "antd";
import { useRouter } from "next/navigation";
import { UserAuthProvider } from "../../providers/userAuth";

export default function LoginZoneShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();

  return (
    <UserAuthProvider
      sucsessAction={() => {
        message.success("شما قبلا وارد شدید");
        router.push("/");
      }}
      showMessage
      messageInfo={{
        text: "برای استفاده ابتدا لاگین کنید",
        type: "info",
      }}
    >
      <div className="w-full landings-scope">{children}</div>
    </UserAuthProvider>
  );
}
