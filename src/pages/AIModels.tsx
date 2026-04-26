import React, { useState, useEffect } from 'react';
import { Card, Table, Button, Space, Modal, Form, Input, Select, message } from 'antd';
import { EditOutlined, DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import Layout from '../components/Layout';
import api from '../api/axios';

interface AIModel {
  id: number;
  model_name: string;
  model_type: string;
  config_info: Record<string, any>;
  workflow?: string;
  points?: number;
  is_deleted: number;
  created_at: number;
  updated_at: number;
}

const modelTypes = [
  { value: 'TEXT_TO_IMAGE', label: '文本转图片' },
  { value: 'IMAGE_TO_IMAGE', label: '图片转图片' },
  { value: 'TEXT_TO_VIDEO', label: '文本转视频' },
  { value: 'IMAGE_TO_VIDEO', label: '图片转视频' },
  { value: 'TEXT_TO_TEXT', label: '文本转文本' },
  { value: 'OTHER', label: '其他' },
];

const AIModels: React.FC = () => {
  const [models, setModels] = useState<AIModel[]>([]);
  const [loading, setLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentModel, setCurrentModel] = useState<AIModel | null>(null);
  const [form] = Form.useForm();

  const handleAdd = () => {
    setIsEditing(false);
    setCurrentModel(null);
    form.resetFields();
    setModalVisible(true);
  };

  const handleEdit = (model: AIModel) => {
    setIsEditing(true);
    setCurrentModel(model);
    form.setFieldsValue({
      model_name: model.model_name,
      model_type: model.model_type,
      workflow: model.workflow,
      points: model.points,
      config_info: typeof model.config_info === 'object' ? JSON.stringify(model.config_info, null, 2) : model.config_info,
    });
    setModalVisible(true);
  };

  const handleDelete = (id: number) => {
    Modal.confirm({
      title: '确定删除',
      content: '您确定要删除这个模型吗？',
      okText: '确定',
      cancelText: '取消',
      onOk: async () => {
        try {
          const response = await api.post('/ai-model/delete', { id });
          if (response.data.state === 200) {
            message.success('删除成功');
            fetchModels();
          } else {
            message.error(response.data.message || '删除失败');
          }
        } catch (error) {
          message.error('删除失败');
          console.error('Error deleting model:', error);
        }
      },
    });
  };

  const columns = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      width: 60,
    },
    {
      title: '模型名称',
      dataIndex: 'model_name',
      key: 'model_name',
    },
    {
      title: '模型类型',
      dataIndex: 'model_type',
      key: 'model_type',
      render: (type: string) => {
        const modelType = modelTypes.find(item => item.value === type);
        return modelType ? modelType.label : type;
      },
    },
    {
      title: '配置信息',
      dataIndex: 'config_info',
      key: 'config_info',
      render: (config: any) => {
        if (!config) return '-';
        // 如果 config_info 是对象，将其转换为字符串
        const configStr = typeof config === 'object' ? JSON.stringify(config, null, 2) : config;
        // 显示前 100 个字符，超过的部分用省略号
        return configStr.length > 100 ? `${configStr.substring(0, 100)}...` : configStr;
      },
    },
    {
      title: '工作流',
      dataIndex: 'workflow',
      key: 'workflow',
      render: (workflow: string) => workflow || '-',
    },
    {
      title: '消耗积分',
      dataIndex: 'points',
      key: 'points',
      render: (points: number) => points || 0,
    },
    {
      title: '状态',
      dataIndex: 'is_deleted',
      key: 'is_deleted',
      render: (isDeleted: number) => {
        return isDeleted === 0 ? '启用' : '禁用';
      },
    },
    {
      title: '创建时间',
      dataIndex: 'created_at',
      key: 'created_at',
      render: (timestamp: number) => {
        return timestamp ? new Date(timestamp).toLocaleString() : '-';
      },
    },
    {
      title: '操作',
      key: 'action',
      width: 120,
      render: (_: any, record: AIModel) => (
        <Space size="middle">
          <Button icon={<EditOutlined />} size="small" onClick={() => handleEdit(record)} />
          <Button icon={<DeleteOutlined />} size="small" danger onClick={() => handleDelete(record.id)} />
        </Space>
      ),
    },
  ];

  const fetchModels = async () => {
    setLoading(true);
    try {
      const response = await api.post('/ai-model/list', { page: 1, page_size: 100 });
      if (response.data.state === 200) {
        setModels(response.data.data.list || []);
      } else {
        message.error(response.data.message || '获取模型列表失败');
      }
    } catch (error) {
      message.error('获取模型列表失败');
      console.error('Error fetching models:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchModels();
  }, []);

  const handleSubmit = async (values: Record<string, any>) => {
    try {
      const { model_name, model_type, workflow, points, config_info } = values;

      let response;
      if (isEditing && currentModel) {
        response = await api.post('/ai-model/update', {
          id: currentModel.id,
          model_name,
          model_type,
          workflow,
          points,
          config_info,
        });
      } else {
        response = await api.post('/ai-model/create', {
          model_name,
          model_type,
          workflow,
          points,
          config_info,
        });
      }

      if (response.data.state === 200) {
        message.success(isEditing ? '更新成功' : '添加成功');
        setModalVisible(false);
        fetchModels();
      } else {
        message.error(response.data.message || (isEditing ? '更新失败' : '添加失败'));
      }
    } catch (error) {
      message.error(isEditing ? '更新失败' : '添加失败');
      console.error('Error submitting form:', error);
    }
  };

  return (
    <Layout>
      <div className="mb-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">AI模型配置</h1>
        <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>
          添加模型
        </Button>
      </div>
      <Card>
        <Table
          columns={columns}
          dataSource={models}
          loading={loading}
          rowKey="id"
        />
      </Card>

      <Modal
        title={isEditing ? '编辑模型' : '添加模型'}
        open={modalVisible}
        onCancel={() => setModalVisible(false)}
        footer={null}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
        >
          <Form.Item
            name="model_name"
            label="模型名称"
            rules={[{ required: true, message: '请输入模型名称' }]}
          >
            <Input placeholder="请输入模型名称" />
          </Form.Item>

          <Form.Item
            name="model_type"
            label="模型类型"
            rules={[{ required: true, message: '请选择模型类型' }]}
          >
            <Select
              placeholder="请选择模型类型"
              options={modelTypes}
            />
          </Form.Item>

          <Form.Item
            name="workflow"
            label="工作流名称"
          >
            <Input placeholder="请输入工作流名称" />
          </Form.Item>

          <Form.Item
            name="points"
            label="消耗积分值"
            rules={[
              { required: true, message: '请输入消耗积分值' },
              {
                validator: (_, value) => {
                  if (value === undefined || value === null || value === '') {
                    return Promise.reject(new Error('请输入消耗积分值'));
                  }
                  const numValue = Number(value);
                  if (isNaN(numValue) || numValue < 0) {
                    return Promise.reject(new Error('请输入有效的非负数字'));
                  }
                  return Promise.resolve();
                }
              }
            ]}
          >
            <Input type="number" placeholder="请输入消耗积分值" />
          </Form.Item>

          <Form.Item
            name="config_info"
            label="配置信息"
            rules={[{ required: true, message: '请输入配置信息' }]}
          >
            <Input.TextArea 
              placeholder="请输入配置信息（长文本字符串）"
              rows={4}
            />
          </Form.Item>

          <div className="flex justify-end space-x-2">
            <Button onClick={() => setModalVisible(false)}>取消</Button>
            <Button type="primary" htmlType="submit">
              {isEditing ? '更新' : '添加'}
            </Button>
          </div>
        </Form>
      </Modal>
    </Layout>
  );
};

export default AIModels;