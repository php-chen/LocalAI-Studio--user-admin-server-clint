import React from 'react';
import { Card, Table, Button, Space } from 'antd';
import { EditOutlined, DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import Layout from '../components/Layout';

const columns = [
  {
    title: 'ID',
    dataIndex: 'id',
    key: 'id',
  },
  {
    title: '账号',
    dataIndex: 'account',
    key: 'account',
  },
  {
    title: '手机号',
    dataIndex: 'phone',
    key: 'phone',
  },
  {
    title: '邮箱',
    dataIndex: 'email',
    key: 'email',
  },
  {
    title: '用户类型',
    dataIndex: 'user_type',
    key: 'user_type',
  },
  {
    title: '操作',
    key: 'action',
    render: () => (
      <Space size="middle">
        <Button icon={<EditOutlined />} size="small" />
        <Button icon={<DeleteOutlined />} size="small" danger />
      </Space>
    ),
  },
];

const data = [
  {
    key: '1',
    id: 1,
    account: 'admin',
    phone: '13800138000',
    email: 'admin@example.com',
    user_type: 'SUPER_ADMIN',
  },
  {
    key: '2',
    id: 2,
    account: 'user1',
    phone: '13900139000',
    email: 'user1@example.com',
    user_type: 'NORMAL',
  },
];

const Users: React.FC = () => {
  return (
    <Layout>
      <div className="mb-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">用户管理</h1>
        <Button type="primary" icon={<PlusOutlined />}>
          添加用户
        </Button>
      </div>
      <Card>
        <Table columns={columns} dataSource={data} />
      </Card>
    </Layout>
  );
};

export default Users;