import React, { useState, useEffect, useCallback } from 'react';
import { Card, Table, Button, Space, Modal, Form, Input, message, Pagination, InputNumber } from 'antd';
import { EditOutlined, DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import Layout from '../components/Layout';
import api from '../api/axios';

interface Point {
  id: number;
  user_uuid: string;
  point_value: number;
  created_at: number;
  updated_at: number;
}

const Points: React.FC = () => {
  const [points, setPoints] = useState<Point[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [modalVisible, setModalVisible] = useState<boolean>(false);
  const [isEdit, setIsEdit] = useState<boolean>(false);
  const [currentPoint, setCurrentPoint] = useState<Point | null>(null);
  const [form] = Form.useForm();
  const [page, setPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(10);
  const [total, setTotal] = useState<number>(0);

  const columns = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
    },
    {
      title: '用户UUID',
      dataIndex: 'user_uuid',
      key: 'user_uuid',
    },
    {
      title: '积分值',
      dataIndex: 'point_value',
      key: 'point_value',
    },
    {
      title: '创建时间',
      dataIndex: 'created_at',
      key: 'created_at',
      render: (text: number) => new Date(text).toLocaleString(),
    },
    {
      title: '操作',
      key: 'action',
      render: (_: unknown, record: Point) => (
        <Space size="middle">
          <Button icon={<EditOutlined />} size="small" onClick={() => handleEdit(record)} />
          <Button icon={<DeleteOutlined />} size="small" danger onClick={() => handleDelete(record.id)} />
        </Space>
      ),
    },
  ];

  const handleEdit = (point: Point) => {
    setIsEdit(true);
    setCurrentPoint(point);
    form.setFieldsValue(point);
    setModalVisible(true);
  };

  const handleDelete = (id: number) => {
    Modal.confirm({
      title: '确认删除',
      content: '确定要删除这个积分记录吗？',
      onOk: async () => {
        try {
          setLoading(true);
          await api.post('/point/delete', { id });
          message.success('删除成功');
          fetchPoints();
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
    setCurrentPoint(null);
    form.resetFields();
    setModalVisible(true);
  };

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      setLoading(true);
      
      if (isEdit && currentPoint) {
        await api.post('/point/update', {
          id: currentPoint.id,
          ...values,
        });
        message.success('更新成功');
      } else {
        await api.post('/point/create', values);
        message.success('创建成功');
      }
      
      setModalVisible(false);
      fetchPoints();
    } catch {
      message.error('操作失败');
    } finally {
      setLoading(false);
    }
  };

  const fetchPoints = useCallback(async () => {
    try {
      setLoading(true);
      const response = await api.post('/point/list', {
        page,
        page_size: pageSize,
      });
      const { list, total: totalCount } = response.data.data;
      setPoints(list);
      setTotal(totalCount);
    } catch {
      message.error('获取积分记录列表失败');
    } finally {
      setLoading(false);
    }
  }, [page, pageSize]);

  useEffect(() => {
    fetchPoints();
  }, [fetchPoints]);

  return (
    <Layout>
      <div className="mb-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">积分管理</h1>
        <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>
          添加积分记录
        </Button>
      </div>
      <Card>
        <Table 
          columns={columns} 
          dataSource={points} 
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
        title={isEdit ? '编辑积分记录' : '添加积分记录'}
        open={modalVisible}
        onOk={handleSubmit}
        onCancel={() => setModalVisible(false)}
        confirmLoading={loading}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="user_uuid"
            label="用户UUID"
            rules={[{ required: true, message: '请输入用户UUID' }]}
          >
            <Input placeholder="请输入用户UUID" />
          </Form.Item>
          <Form.Item
            name="point_value"
            label="积分值"
            rules={[{ required: true, message: '请输入积分值' }]}
          >
            <InputNumber placeholder="请输入积分值" />
          </Form.Item>
        </Form>
      </Modal>
    </Layout>
  );
};

export default Points;