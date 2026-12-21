
'use client'

import { useState } from "react";
import {
  Button,
  Card,
  Form,
  Input,
  Select,
  Space,
  Typography,
  message,
  Divider,
} from "antd";

import {
  PlusOutlined,
  DeleteOutlined,
  SaveOutlined,
} from "@ant-design/icons";

import { createFilds } from "../../../../../src/services/fields";

const { Text } = Typography;

type CreateFildsDto = {
  name: string;
  type_of: "str" | "int" | "bool" | "select" | "multiselect" | "file";
  options: {
    label: string;
    value: string;
    order: number;
  }[];
};

type FormValues = {
  name: string;
  type_of: CreateFildsDto["type_of"];
  options?: {
    label: string;
    value: string;
  }[];
};

const FIELD_TYPES = [
  { label: "متن", value: "str" },
  { label: "عدد", value: "int" },
  { label: "بله / خیر", value: "bool" },
  { label: "انتخابی", value: "select" },
  { label: "چندانتخابی", value: "multiselect" },
  { label: "فایل", value: "file" },
];

export const CreateFieldsForm = () => {
  const [form] = Form.useForm<FormValues>();
  const [submitting, setSubmitting] = useState(false);

  const selectedType = Form.useWatch("type_of", form);

  const hasOptions =
    selectedType === "select" ||
    selectedType === "multiselect";

  const handleSubmit = async (values: FormValues) => {
    setSubmitting(true);

    try {
      const payload: CreateFildsDto = {
        name: values.name.trim(),
        type_of: values.type_of,
        options: hasOptions
          ? (values.options || []).map((option, index) => ({
              label: option.label.trim(),
              value: option.value.trim(),
              order: index,
            }))
          : [],
      };

      const res = await createFilds(payload);

      if (!res.sucsess) {
        message.error("ثبت فیلد با خطا مواجه شد");
        return;
      }

      message.success("فیلد با موفقیت ایجاد شد");
      form.resetFields();

    } catch {
      message.error("خطا در ارتباط با سرور");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div dir="rtl" className="flex min-h-full w-full min-w-0 flex-col gap-4">

      <Card
        title="ایجاد فیلد جدید"
        className="w-full rounded-3xl! border-0! shadow-none!"
      >
        <Form<FormValues>
          form={form}
          layout="vertical"
          requiredMark="optional"
          onFinish={handleSubmit}
          initialValues={{
            type_of: "str",
            options: [],
          }}
        >

          {/* نام فیلد */}
          <Form.Item
            name="name"
            label="نام فیلد"
            rules={[
              {
                required: true,
                whitespace: true,
                message: "نام فیلد را وارد کنید",
              },
              {
                max: 100,
                message: "حداکثر ۱۰۰ کاراکتر",
              },
            ]}
          >
            <Input
              size="large"
              placeholder="مثلاً: نام و نام خانوادگی"
            />
          </Form.Item>

          {/* نوع فیلد */}
          <Form.Item
            name="type_of"
            label="نوع فیلد"
            rules={[
              {
                required: true,
                message: "نوع فیلد را انتخاب کنید",
              },
            ]}
          >
            <Select
              size="large"
              placeholder="نوع فیلد را انتخاب کنید"
              options={FIELD_TYPES}
            />
          </Form.Item>

          {/* گزینه های انتخابی */}
          {hasOptions && (
            <>
              <Divider />

              <div className="mb-3 flex items-center justify-between">
                <Text strong>گزینه‌های فیلد</Text>
                <Text type="secondary" className="text-xs">
                  {selectedType === "select"
                    ? "انتخاب یک گزینه"
                    : "انتخاب چند گزینه"}
                </Text>
              </div>

              <Form.List
                name="options"
                rules={[
                  {
                    validator: async (_, options) => {
                      if (!options || options.length < 1) {
                        return Promise.reject(
                          new Error("حداقل یک گزینه اضافه کنید")
                        );
                      }
                    },
                  },
                ]}
              >
                {(fields, { add, remove }, { errors }) => (
                  <div className="flex flex-col gap-3">

                    {fields.map((field, index) => (
                      <Card
                        key={field.key}
                        size="small"
                        className="rounded-lg"
                      >
                        <div className="flex items-start gap-2">

                          <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-3">

                            <Form.Item
                              {...field}
                              name={[field.name, "label"]}
                              label="عنوان گزینه"
                              rules={[
                                {
                                  required: true,
                                  whitespace: true,
                                  message: "عنوان گزینه را وارد کنید",
                                },
                              ]}
                              className="mb-0!"
                            >
                              <Input
                                placeholder="مثلاً: دانش‌آموز"
                              />
                            </Form.Item>

                            <Form.Item
                              {...field}
                              name={[field.name, "value"]}
                              label="مقدار گزینه"
                              rules={[
                                {
                                  required: true,
                                  whitespace: true,
                                  message: "مقدار گزینه را وارد کنید",
                                },
                              ]}
                              className="mb-0!"
                            >
                              <Input
                                placeholder="مثلاً: student"
                              />
                            </Form.Item>

                          </div>

                          <Button
                            danger
                            type="text"
                            icon={<DeleteOutlined />}
                            onClick={() => remove(field.name)}
                            className="mt-8"
                          />

                        </div>

                        <div className="mt-2">
                          <Text type="secondary" className="text-xs">
                            ترتیب: {index + 1}
                          </Text>
                        </div>
                      </Card>
                    ))}

                    <Form.ErrorList errors={errors} />

                    <Button
                      type="dashed"
                      block
                      icon={<PlusOutlined />}
                      onClick={() => add()}
                    >
                      افزودن گزینه جدید
                    </Button>

                  </div>
                )}
              </Form.List>
            </>
          )}

          <Divider />

          {/* ثبت */}
          <div className="flex justify-end">
            <Button
              type="primary"
              size="large"
              htmlType="submit"
              loading={submitting}
              icon={<SaveOutlined />}
            >
              ثبت فیلد
            </Button>
          </div>

        </Form>
      </Card>

    </div>
  );
};
