import React from 'react';
import { Card, Form, Input, Button, Select } from 'antd';
import Layout from '../components/Layout';

const { Option } = Select;

const Settings: React.FC = () => {
  const handleSubmit = (values: any) => {
    console.log('设置保存:', values);
  };

  return (
    <Layout>
      <h1 className="text-2xl font-bold mb-4">系统设置</h1>
      <Card title="基本设置">
        <Form onFinish={handleSubmit} layout="vertical">
          <Form.Item
            name="systemName"
            label="系统名称"
            rules={[{ required: true, message: '请输入系统名称' }]}
          >
            <Input placeholder="请输入系统名称" />
          </Form.Item>
          <Form.Item
            name="systemDescription"
            label="系统描述"
          >
            <Input.TextArea placeholder="请输入系统描述" />
          </Form.Item>
          <Form.Item
            name="systemLogo"
            label="系统Logo"
          >
            <Input placeholder="请输入Logo URL" />
          </Form.Item>
          <Form.Item
            name="theme"
            label="主题"
            rules={[{ required: true, message: '请选择主题' }]}
          >
            <Select placeholder="请选择主题">
              <Option value="light">浅色</Option>
              <Option value="dark">深色</Option>
              <Option value="auto">自动</Option>
            </Select>
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit">
              保存设置
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </Layout>
  );
};

export default Settings;