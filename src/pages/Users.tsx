import React, { useState, useEffect, useCallback } from 'react';
import { Card, Table, Button, Space, Modal, Form, Input, Select, message, Pagination } from 'antd';
import { EditOutlined, DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import Layout from '../components/Layout';
import api from '../api/axios';

const { Option } = Select;

interface User {
  uuid: string;
  account: string;
  phone: string | null;
  email: string | null;
  user_type: string;
  avatar: string | null;
  extra_info: string | null;
  created_at: number;
  updated_at: number;
}

const Users: React.FC = () => {
  const columns = [
    {
      title: 'UUID',
      dataIndex: 'uuid',
      key: 'uuid',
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
      render: (_: unknown, record: User) => (
        <Space size="middle">
          <Button icon={<EditOutlined />} size="small" onClick={() => handleEdit(record)} />
          <Button icon={<DeleteOutlined />} size="small" danger onClick={() => handleDelete(record.uuid)} />
        </Space>
      ),
    },
  ];
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [modalVisible, setModalVisible] = useState<boolean>(false);
  const [isEdit, setIsEdit] = useState<boolean>(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [form] = Form.useForm();
  const [page, setPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(10);
  const [total, setTotal] = useState<number>(0);

  const handleEdit = (user: User) => {
    setIsEdit(true);
    setCurrentUser(user);
    form.setFieldsValue(user);
    setModalVisible(true);
  };

  const handleDelete = (uuid: string) => {
    Modal.confirm({
      title: '确认删除',
      content: '确定要删除这个用户吗？',
      onOk: async () => {
        try {
          setLoading(true);
          await api.post('/user/delete', { uuid });
          message.success('删除成功');
          fetchUsers();
        } catch {
          message.error('删除失败');
        } finally {
          setLoading(false);
        }
      },
    });
  };

  const handleAdd = () => {
    setIsEdit(false);
    setCurrentUser(null);
    form.resetFields();
    setModalVisible(true);
  };

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      setLoading(true);
      
      if (isEdit && currentUser) {
        await api.post('/user/update', {
          id: currentUser.id,
          ...values,
        });
        message.success('更新成功');
      } else {
        await api.post('/user/create', values);
        message.success('创建成功');
      }
      
      setModalVisible(false);
      fetchUsers();
    } catch {
      message.error('操作失败');
    } finally {
      setLoading(false);
    }
  };

  const fetchUsers = useCallback(async () => {
    try {
      setLoading(true);
      const response = await api.post('/user/list', {
        page,
        page_size: pageSize,
      });
      const userList = response.data.data;
      setUsers(userList);
      setTotal(userList.length);
    } catch {
      message.error('获取用户列表失败');
    } finally {
      setLoading(false);
    }
  }, [page, pageSize]);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  return (
    <Layout>
      <div className="mb-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">用户管理</h1>
        <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>
          添加用户
        </Button>
      </div>
      <Card>
        <Table 
          columns={columns} 
          dataSource={users} 
          loading={loading}
          pagination={false}
          rowKey="id"
        />
        <div className="mt-4 flex justify-end">
          <Pagination 
            current={page} 
            pageSize={pageSize} 
            total={total}
            onChange={(current, size) => {
              setPage(current);
              setPageSize(size);
            }}
          />
        </div>
      </Card>
      <Modal
        title={isEdit ? '编辑用户' : '添加用户'}
        open={modalVisible}
        onOk={handleSubmit}
        onCancel={() => setModalVisible(false)}
        confirmLoading={loading}
      >
        <Form form={form} layout="vertical">
          {!isEdit && (
            <Form.Item
              name="account"
              label="账号"
              rules={[{ required: true, message: '请输入账号' }]}
            >
              <Input placeholder="请输入账号" />
            </Form.Item>
          )}
          {!isEdit && (
            <Form.Item
              name="password"
              label="密码"
              rules={[{ required: true, message: '请输入密码' }]}
            >
              <Input.Password placeholder="请输入密码" />
            </Form.Item>
          )}
          <Form.Item
            name="phone"
            label="手机号"
            rules={[{ required: false, message: '请输入手机号' }]}
          >
            <Input placeholder="请输入手机号" />
          </Form.Item>
          <Form.Item
            name="email"
            label="邮箱"
            rules={[{ required: false, message: '请输入邮箱' }]}
          >
            <Input placeholder="请输入邮箱" />
          </Form.Item>
          <Form.Item
            name="user_type"
            label="用户类型"
            rules={[{ required: true, message: '请选择用户类型' }]}
          >
            <Select placeholder="请选择用户类型">
              <Option value="NORMAL">普通用户</Option>
              <Option value="ADMIN">管理员</Option>
              <Option value="SUPER_ADMIN">超级管理员</Option>
            </Select>
          </Form.Item>
          <Form.Item
            name="avatar"
            label="头像URL"
            rules={[{ required: false, message: '请输入头像URL' }]}
          >
            <Input placeholder="请输入头像URL" />
          </Form.Item>
          <Form.Item
            name="extra_info"
            label="其他信息"
            rules={[{ required: false, message: '请输入其他信息' }]}
          >
            <Input.TextArea placeholder="请输入其他信息" />
          </Form.Item>
        </Form>
      </Modal>
    </Layout>
  );
};

export default Users;