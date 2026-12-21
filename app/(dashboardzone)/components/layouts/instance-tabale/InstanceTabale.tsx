'use client'

import { useEffect, useRef, useState } from "react";
import { Button, Popconfirm, Popover, Table, Typography, message } from "antd";
import type { ColumnsType } from "antd/es/table";
import { archiveInstance, getInstancese } from "../../../../../src/services/fields";
import ContentsPagination from "../../../../../src/components/contents-page/ContentsPagination";
import { Menu } from "lucide-react";
import { DeleteOutlined, EditOutlined } from "@ant-design/icons";


const { Text } = Typography;

export type Instance = {
  id: string;
  name: string;
  caption: string | null;
};

export const InstanceTabale = () => {
  const [data, setData] = useState<Instance[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [loading, setLoading] = useState(false);
  const fetchId = useRef(0);

  const handleGetInstances = async () => {
    const currentFetch = ++fetchId.current;
    setLoading(true);
    try {
      const res = await getInstancese({
        size: pageSize,
        offset: (page - 1) * pageSize,
      });

      if (currentFetch !== fetchId.current) return;

      if (res.sucsess) {
        setData(res.data.data.result);
        setTotal(res.data.data.total);
      } else {
        message.error("دریافت لیست با خطا مواجه شد");
      }
    } catch {
      message.error("خطا در ارتباط با سرور");
    } finally {
      if (currentFetch === fetchId.current) setLoading(false);
    }
  };
  const handleRemove = async (id : string) => {
    const res = await archiveInstance(id)
    if (res.sucsess) {
        message.success("فیلد شما حذف شد بعدا میتوانید از قسمت آرشیو ها به ان درسترسی داشته باشید")
        void handleGetInstances()
    }
  }
  useEffect(() => {
    void handleGetInstances();
    return () => { fetchId.current += 1; };
  }, [page, pageSize]);

  const handlePageSizeChange = (nextPageSize: number) => {
    setPageSize(nextPageSize);
    setPage(1);
  };

  const renderActions = (record: Instance) => (
    <Popover trigger="click" content={
      <>
        <Button
          type="text"
          block
          icon={<EditOutlined />}
          className="justify-start!"
        >
          ویرایش
        </Button>

        <Popconfirm
          title="حذف محتوا"
          description={`آیا از حذف «${record.name}» مطمئن هستید؟`}
          okText="حذف"
          cancelText="انصراف"
          onConfirm={() => handleRemove(record.id)}
          okButtonProps={{ danger: true }}
        >
          <Button
            type="text"
            danger
            block
            icon={<DeleteOutlined />}
            className="justify-start!"
          >
            حذف
          </Button>
        </Popconfirm>
      </>
    }>
      <Button type="text" aria-label={`عملیات ${record.name}`}>
        <Menu className="h-5 w-5 text-gray-600" />
      </Button>
    </Popover>
  );

  const columns: ColumnsType<Instance> = [
    {
      title: "ردیف",
      key: "index",
      width: 80,
      align: "center",
      render: (_, __, index) => (page - 1) * pageSize + index + 1,
    },
    {
      title: "نام",
      dataIndex: "name",
      key: "name",
      render: (name: string) => <Text strong>{name}</Text>,
    },
    {
      title: "کپشن",
      dataIndex: "caption",
      key: "caption",
      ellipsis: true,
      render: (caption: string | null) =>
        caption ? caption : <Text type="secondary">—</Text>,
    },
    {
      title: "عملیات",
      dataIndex: "id",
      key: "id",
      width: 220,
      render: (_ , record) => (
        renderActions(record)
      ),
    },
  ];

  return (
    <div dir="rtl" className="w-full min-w-0 max-w-full overflow-x-hidden">
      <div className="hidden lg:block">
        <Table<Instance>
          rowKey="id"
          columns={columns}
          dataSource={data}
          loading={loading}
          pagination={false}
          locale={{ emptyText: "موردی یافت نشد" }}
        />
      </div>

      <div className="w-full min-w-0 space-y-3 lg:hidden">
        {loading ? (
          <div className="py-8 text-center text-sm text-slate-400">در حال دریافت نمونه‌ها...</div>
        ) : data.length === 0 ? (
          <div className="dashboard-empty-state min-h-64 text-sm text-slate-400">موردی یافت نشد</div>
        ) : (
          data.map((record, index) => (
            <article
              key={record.id}
              className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="mb-1 text-[11px] font-semibold text-slate-400">
                    ردیف {((page - 1) * pageSize) + index + 1}
                  </p>
                  <h3 className="truncate text-sm font-bold text-slate-800">{record.name}</h3>
                  <p className="mt-1 truncate text-xs text-slate-500">
                    {record.caption || "بدون کپشن"}
                  </p>
                </div>
                <div className="shrink-0">{renderActions(record)}</div>
              </div>
            </article>
          ))
        )}
      </div>

      <div className="pt-2">
        <ContentsPagination
          current={page}
          pageSize={pageSize}
          total={total}
          onChange={setPage}
          onPageSizeChange={handlePageSizeChange}
        />
      </div>
    </div>
  );
};
