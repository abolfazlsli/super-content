'use client'

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Button,
  Card,
  Checkbox,
  Empty,
  Form,
  Input,
  Modal,
  Space,
  Spin,
  Tag,
  Typography,
  message,
} from "antd";
import {
  CheckCircleFilled,
  ClearOutlined,
  SearchOutlined,
} from "@ant-design/icons";
import { createInstance, getFields } from "../../../../../src/services/fields";
import ContentsPagination from "../../../../../src/components/contents-page/ContentsPagination";

const { Text } = Typography;

type ContentFormValues = {
  name: string;
  caption?: string;
};

export type FieldOption = {
  label: string;
  value: string;
  order: number;
};

export type Field = {
  id: string;
  name: string;
  type_of: "str" | "int" | "bool" | "select" | "multiselect" | "file";
  options: FieldOption[];
};

const TYPE_META: Record<Field["type_of"], { label: string; color: string }> = {
  str: { label: "متن", color: "blue" },
  int: { label: "عدد", color: "geekblue" },
  bool: { label: "بله/خیر", color: "purple" },
  select: { label: "انتخابی", color: "cyan" },
  multiselect: { label: "چندانتخابی", color: "green" },
  file: { label: "فایل", color: "orange" },
};

export const FieldsBox = () => {
  const [fields, setFields] = useState<Field[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [form] = Form.useForm<ContentFormValues>();
  const fetchId = useRef(0);

  const [selectedMap, setSelectedMap] = useState<Record<string, Field>>({});

  const handleGetFields = async () => {
    const currentFetch = ++fetchId.current;
    setLoading(true);
    try {
      const res = await getFields({
        size: pageSize,
        offset: (page - 1) * pageSize,
      });

      if (currentFetch !== fetchId.current) return;

      if (res.sucsess) {
        setFields(res.data.data.result);
        setTotal(res.data.data.total);
      } else {
        message.error("دریافت فیلدها با خطا مواجه شد");
      }
    } catch {
      message.error("خطا در ارتباط با سرور");
    } finally {
      if (currentFetch === fetchId.current) setLoading(false);
    }
  };

  useEffect(() => {
    void handleGetFields();
    return () => { fetchId.current += 1; };
  }, [page, pageSize]);

  const handlePageSizeChange = (nextPageSize: number) => {
    setPageSize(nextPageSize);
    setPage(1);
  };

  const handleToggleField = (field: Field) => {
    setSelectedMap((prev) => {
      const next = { ...prev };
      if (next[field.id]) {
        delete next[field.id];
      } else {
        next[field.id] = field;
      }
      return next;
    });
  };

  const handleClearAll = () => setSelectedMap({});
  const handleOpenModal = () => setIsModalOpen(true);

const handleCloseModal = () => {
  setIsModalOpen(false);
  form.resetFields();
};

const handleSubmit = async (values: ContentFormValues) => {
  setSubmitting(true);
  try {
    const payload = {
      name: values.name.trim(),
      caption: values.caption?.trim() || undefined,
      filds: selectedItems.map((f) => f.id),
    };

    const res = await createInstance(payload)
    if (!res.sucsess) throw new Error("create-instance-failed")

    message.success("محتوا با موفقیت ثبت شد");
    handleCloseModal();
    handleClearAll();
  } catch {
    message.error("خطا در ثبت محتوا");
  } finally {
    setSubmitting(false);
  }
};
  const selectedItems = useMemo(() => Object.values(selectedMap), [selectedMap]);

  const filteredFields = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return fields;
    return fields.filter((f) => f.name.toLowerCase().includes(q));
  }, [fields, search]);

  return (
    <div dir="rtl" className="flex min-h-0 flex-1 flex-col gap-4 overflow-hidden">
                <Modal
                    title="ثبت محتوا"
                    open={isModalOpen}
                    onCancel={handleCloseModal}
                    onOk={() => form.submit()}
                    okText="ثبت"
                    cancelText="انصراف"
                    confirmLoading={submitting}
                    destroyOnHidden
                    centered
                    >
                    <div className="mb-4 flex flex-wrap items-center gap-1">
                        <Text type="secondary">فیلدهای انتخاب‌شده:</Text>
                        <Tag color="processing">
                          {new Intl.NumberFormat("fa-IR").format(selectedItems.length)}
                        </Tag>
                    </div>

                    <Form<ContentFormValues>
                        form={form}
                        layout="vertical"
                        onFinish={handleSubmit}
                    >
                        <Form.Item
                        name="name"
                        label="نام محتوا"
                        rules={[
                            { required: true, whitespace: true, message: "نام محتوا را وارد کنید" },
                            { max: 100, message: "حداکثر ۱۰۰ کاراکتر" },
                        ]}
                        >
                        <Input placeholder="مثلاً: فرم ثبت‌نام" size="large" autoFocus />
                        </Form.Item>

                        <Form.Item
                        name="caption"
                        label="کپشن (اختیاری)"
                        rules={[{ max: 300, message: "حداکثر ۳۰۰ کاراکتر" }]}
                        >
                        <Input.TextArea
                            rows={3}
                            showCount
                            maxLength={300}
                            placeholder="توضیح کوتاه درباره‌ی این محتوا..."
                        />
                        </Form.Item>
                    </Form>
                    </Modal>
      <div className="dashboard-fields-selection-panel shrink-0 rounded-xl border border-gray-200 bg-white/90 p-3 shadow-sm backdrop-blur">
        <div className="dashboard-fields-selection-heading mb-3 flex w-full items-center justify-between">
          <Space className="w-full justify-between">
            <Text strong>فیلدهای انتخاب‌شده</Text>
            <Tag color={selectedItems.length ? "processing" : "default"}>
              {new Intl.NumberFormat("fa-IR").format(selectedItems.length)}
            </Tag>
          </Space>
        </div>

        {selectedItems.length ? (
          <div className="dashboard-fields-selection-tags flex max-h-24 flex-wrap gap-2 overflow-y-auto">
            {selectedItems.map((f) => (
              <Tag
                key={f.id}
                closable
                
                color={TYPE_META[f.type_of].color}
                onClick={(e) => {
                  e.preventDefault();
                  handleToggleField(f);
                }}
                className="m-0! px-2! py-1! cursor-pointer!"
              >
                {f.name}
              </Tag>
            ))}
          </div>
        ) : (
          <Text type="secondary">هنوز هیچ فیلدی انتخاب نکرده‌اید</Text>
        )}

        <div className="dashboard-fields-selection-actions mt-3 flex items-center justify-end gap-2 max-md:grid max-md:grid-cols-2">
          <Button
              size="small"
              type="text"
              danger
              icon={<ClearOutlined />}
              disabled={!selectedItems.length}
              onClick={handleClearAll}
              className="whitespace-nowrap max-md:h-9! max-md:w-full! max-md:rounded-xl! max-md:px-2! max-md:text-xs!"
          >
              پاک کردن همه
          </Button>
          <Button
              type="primary"
              onClick={handleOpenModal}
              className="whitespace-nowrap max-md:h-9! max-md:w-full! max-md:rounded-xl! max-md:px-2! max-md:text-xs!"
              disabled={!selectedItems.length}
              >
              تأیید
          </Button>
        </div>
      </div>

      <Input
        allowClear
        size="large"
        prefix={<SearchOutlined />}
        className="dashboard-fields-search"
        placeholder="جستجو در فیلدهای این صفحه..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="dashboard-fields-samples-scroll min-h-0 flex-1 overflow-y-auto overscroll-contain pe-1">
        <Spin spinning={loading}>
          {filteredFields.length ? (
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {filteredFields.map((field) => {
                const checked = !!selectedMap[field.id];
                const meta = TYPE_META[field.type_of];

                return (
                  <Card
                    key={field.id}
                    size="small"
                    hoverable
                    onClick={() => handleToggleField(field)}
                    className="cursor-pointer transition-all"
                    style={{
                      borderColor: checked ? "#1677ff" : undefined,
                      background: checked ? "#e6f4ff" : undefined,
                    }}
                  >
                    <div className="flex items-center gap-3">
                      <Checkbox
                        checked={checked}
                        onClick={(e) => e.stopPropagation()}
                        onChange={() => handleToggleField(field)}
                      />

                      <div className="flex flex-1 flex-col gap-1">
                        <Text strong>{field.name}</Text>
                        <Space size={4}>
                          <Tag color={meta.color} className="m-0!">
                            {meta.label}
                          </Tag>
                          {field.options?.length > 0 && (
                            <Text type="secondary" className="text-xs">
                              {field.options.length} گزینه
                            </Text>
                          )}
                        </Space>
                      </div>

                      {checked && (
                        <CheckCircleFilled style={{ color: "#1677ff", fontSize: 18 }} />
                      )}
                    </div>
                  </Card>
                );
              })}
            </div>
          ) : (
            !loading && <Empty description="فیلدی پیدا نشد" className="dashboard-empty-state" />
          )}
        </Spin>
      </div>

      <div className="shrink-0 pt-1">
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
