import React, { useState, useEffect, useCallback } from 'react';
import { Card, Table, Button, Space, Modal, Form, Input, Select, message, Pagination } from 'antd';
import { EditOutlined, DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import Layout from '../components/Layout';
import api from '../api/axios';

const { Option } = Select;

interface Task {
  id: number;
  task_id: string;
  work_id: string;
  status: string;
  created_at: number;
  updated_at: number;
  is_deleted: number;
}

const Tasks: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [modalVisible, setModalVisible] = useState<boolean>(false);
  const [isEdit, setIsEdit] = useState<boolean>(false);
  const [currentTask, setCurrentTask] = useState<Task | null>(null);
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
      title: '任务ID',
      dataIndex: 'task_id',
      key: 'task_id',
    },
    {
      title: '作品ID',
      dataIndex: 'work_id',
      key: 'work_id',
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (text: string) => {
        const statusMap: Record<string, string> = {
          'QUEUING': '排队中',
          'PRODUCING': '生产中',
          'COMPLETED': '已完成',
          'FAILED': '失败'
        };
        return statusMap[text] || text;
      },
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
      render: (_: unknown, record: Task) => (
        <Space size="middle">
          <Button icon={<EditOutlined />} size="small" onClick={() => handleEdit(record)} />
          <Button icon={<DeleteOutlined />} size="small" danger onClick={() => handleDelete(record.id)} />
        </Space>
      ),
    },
  ];

  const handleEdit = (task: Task) => {
    setIsEdit(true);
    setCurrentTask(task);
    form.setFieldsValue(task);
    setModalVisible(true);
  };

  const handleDelete = (id: number) => {
    Modal.confirm({
      title: '确认删除',
      content: '确定要删除这个任务吗？',
      onOk: async () => {
        try {
          setLoading(true);
          await api.post('/task/delete', { id });
          message.success('删除成功');
          fetchTasks();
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
    setCurrentTask(null);
    form.resetFields();
    setModalVisible(true);
  };

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      setLoading(true);
      
      if (isEdit && currentTask) {
        await api.post('/task/public/update', {
          work_id: values.work_id,
          task_id: values.task_id,
          status: values.status,
        });
        message.success('更新成功');
      } else {
        await api.post('/task/create', values);
        message.success('创建成功');
      }
      
      setModalVisible(false);
      fetchTasks();
    } catch {
      message.error('操作失败');
    } finally {
      setLoading(false);
    }
  };

  const fetchTasks = useCallback(async () => {
    try {
      setLoading(true);
      const response = await api.post('/task/list', {
        page,
        page_size: pageSize,
      });
      const { list, total: totalCount } = response.data.data;
      setTasks(list);
      setTotal(totalCount);
    } catch {
      message.error('获取任务列表失败');
    } finally {
      setLoading(false);
    }
  }, [page, pageSize]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  return (
    <Layout>
      <div className="mb-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">任务管理</h1>
        <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>
          添加任务
        </Button>
      </div>
      <Card>
        <Table 
          columns={columns} 
          dataSource={tasks} 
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
        title={isEdit ? '编辑任务' : '添加任务'}
        open={modalVisible}
        onOk={handleSubmit}
        onCancel={() => setModalVisible(false)}
        confirmLoading={loading}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="task_id"
            label="任务ID"
            rules={[{ required: true, message: '请输入任务ID' }]}
          >
            <Input placeholder="请输入任务ID" />
          </Form.Item>
          <Form.Item
            name="work_id"
            label="作品ID"
            rules={[{ required: true, message: '请输入作品ID' }]}
          >
            <Input placeholder="请输入作品ID" />
          </Form.Item>
          <Form.Item
            name="status"
            label="状态"
            rules={[{ required: true, message: '请选择状态' }]}
          >
            <Select placeholder="请选择状态">
              <Option value="QUEUING">排队中</Option>
              <Option value="PRODUCING">生产中</Option>
              <Option value="COMPLETED">已完成</Option>
              <Option value="FAILED">失败</Option>
            </Select>
          </Form.Item>
        </Form>
      </Modal>
    </Layout>
  );
};

export default Tasks;