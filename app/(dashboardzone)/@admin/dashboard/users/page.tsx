"use client";

import { Button, Empty, Popconfirm, Skeleton, Table, Tag, message } from "antd";
import { useEffect, useRef, useState } from "react";
import { getZoneUsers, setUserRole, type ZoneUser } from "../../../../../src/services/users";
import DashboardFilterTabs from "../../../components/widgets/DashboardFilterTabs";
import ContentsPagination from "../../../../../src/components/contents-page/ContentsPagination";

const ROLE_LABEL: Record<string, string> = {
  students: "\u062f\u0627\u0646\u0634\u200c\u0622\u0645\u0648\u0632",
  managers: "\u0645\u0639\u0644\u0645",
  admin: "\u0645\u062f\u06cc\u0631",
};

const PAGE_COPY = {
  title: "\u06a9\u0627\u0631\u0628\u0631\u0627\u0646",
  description: "\u0645\u062f\u06cc\u0631\u06cc\u062a \u0646\u0642\u0634 \u06a9\u0627\u0631\u0628\u0631\u0627\u0646 \u062f\u0627\u0634\u0628\u0648\u0631\u062f",
  userType: "\u0646\u0648\u0639 \u06a9\u0627\u0631\u0628\u0631\u0627\u0646",
  managers: "\u0645\u0639\u0644\u0645\u200c\u0647\u0627",
  students: "\u062f\u0627\u0646\u0634\u200c\u0622\u0645\u0648\u0632\u0627\u0646",
  confirmStudent: "\u062a\u0628\u062f\u06cc\u0644 \u0628\u0647 \u062f\u0627\u0646\u0634\u200c\u0622\u0645\u0648\u0632\u061f",
  confirmManager: "\u062a\u0628\u062f\u06cc\u0644 \u0628\u0647 \u0645\u0639\u0644\u0645\u061f",
  changeToStudent: "\u062a\u0628\u062f\u06cc\u0644 \u0628\u0647 \u062f\u0627\u0646\u0634\u200c\u0622\u0645\u0648\u0632",
  changeToManager: "\u062a\u0628\u062f\u06cc\u0644 \u0628\u0647 \u0645\u0639\u0644\u0645",
  yes: "\u0628\u0644\u0647",
  no: "\u062e\u06cc\u0631",
  empty: "\u06a9\u0627\u0631\u0628\u0631\u06cc \u0648\u062c\u0648\u062f \u0646\u062f\u0627\u0631\u062f",
} as const;

export default function Page() {
  const fetchId = useRef(0);
  const [role, setRole] = useState<"students" | "managers">("managers");
  const [items, setItems] = useState<ZoneUser[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [loading, setLoading] = useState(true);

  const loadUsers = async () => {
    const currentFetch = ++fetchId.current;
    setLoading(true);

    const res = await getZoneUsers(
      { offset: (page - 1) * pageSize, size: pageSize },
      role,
    );

    if (currentFetch !== fetchId.current) return;

    if (res.sucsess) {
      setItems(res.data.data.result);
      setTotal(res.data.data.total);
    } else {
      setItems([]);
      setTotal(0);
    }
    setLoading(false);
  };

  useEffect(() => {
    void loadUsers();
    return () => {
      fetchId.current += 1;
    };
  }, [page, pageSize, role]);

  const handlePageSizeChange = (nextPageSize: number) => {
    setPageSize(nextPageSize);
    setPage(1);
  };

  const handleChangeRole = async (user: ZoneUser) => {
    const next = user.role === "managers" ? "students" : "managers";
    const res = await setUserRole(user.id, next);

    if (res.sucsess) {
      message.success("\u0646\u0642\u0634 \u06a9\u0627\u0631\u0628\u0631 \u062a\u063a\u06cc\u06cc\u0631 \u06a9\u0631\u062f");
      void loadUsers();
    } else {
      message.error("\u0627\u0646\u062c\u0627\u0645 \u0646\u0634\u062f");
    }
  };

  const roleAction = (user: ZoneUser) => (
    <Popconfirm
      title={
        user.role === "managers"
          ? PAGE_COPY.confirmStudent
          : PAGE_COPY.confirmManager
      }
      okText={PAGE_COPY.yes}
      cancelText={PAGE_COPY.no}
      onConfirm={() => handleChangeRole(user)}
    >
      <Button size="small" className="max-w-full">
        {user.role === "managers"
          ? PAGE_COPY.changeToStudent
          : PAGE_COPY.changeToManager}
      </Button>
    </Popconfirm>
  );

  return (
    <section className="w-full rounded-3xl bg-white p-4 sm:p-5">
      <header className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-slate-800 sm:text-2xl">
            {PAGE_COPY.title}
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            {PAGE_COPY.description}
          </p>
        </div>
        <DashboardFilterTabs
          label={PAGE_COPY.userType}
          value={role}
          onChange={(value) => {
            setRole(value);
            setPage(1);
          }}
          options={[
            { value: "managers", label: PAGE_COPY.managers, tone: "blue" },
            { value: "students", label: PAGE_COPY.students, tone: "violet" },
          ]}
        />
      </header>

      <div className="hidden w-full min-w-0 lg:block">
        <Table
          rowKey="id"
          loading={loading}
          dataSource={items}
          className="users-table w-full min-w-0"
          style={{ width: "100%" }}
          tableLayout="fixed"
          pagination={false}
          columns={[
            { title: "\u0646\u0627\u0645", dataIndex: "name", width: "18%" },
            { title: "\u0646\u0627\u0645 \u06a9\u0627\u0631\u0628\u0631\u06cc", dataIndex: "username", width: "22%" },
            { title: "\u0634\u0645\u0627\u0631\u0647", dataIndex: "phone", width: "17%" },
            {
              title: "\u0646\u0642\u0634",
              dataIndex: "role",
              width: "15%",
              render: (value: string) => ROLE_LABEL[value] ?? value,
            },
            {
              title: "\u062a\u063a\u06cc\u06cc\u0631 \u0646\u0642\u0634",
              key: "actions",
              width: "28%",
              render: (_: unknown, user: ZoneUser) => roleAction(user),
            },
          ]}
        />
      </div>

      <div className="lg:hidden">
        {loading ? (
          <Skeleton active paragraph={{ rows: 4 }} />
        ) : !items.length ? (
          <Empty
            description={PAGE_COPY.empty}
            className="dashboard-empty-state"
          />
        ) : (
          <div className="space-y-3">
            {items.map((user) => (
              <article
                key={user.id}
                className="rounded-2xl border border-slate-200/80 bg-slate-50/60 p-4"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <h2 className="truncate text-sm font-bold text-slate-800">{user.name}</h2>
                    <p className="mt-1 truncate text-xs text-slate-500" dir="auto">
                      {user.username}
                    </p>
                  </div>
                  <Tag
                    color={user.role === "managers" ? "blue" : "default"}
                    className="m-0! shrink-0"
                  >
                    {ROLE_LABEL[user.role ?? ""] ?? user.role}
                  </Tag>
                </div>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-3">
                  <span className="text-xs text-slate-500" dir="ltr">
                    {user.phone}
                  </span>
                  {roleAction(user)}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      <div className="pt-2">
        <ContentsPagination
          current={page}
          pageSize={pageSize}
          total={total}
          onChange={(nextPage) => setPage(nextPage)}
          onPageSizeChange={handlePageSizeChange}
        />
      </div>
    </section>
  );
}
