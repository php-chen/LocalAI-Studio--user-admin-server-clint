import React, { useState, useEffect, useCallback } from 'react';
import { Card, Table, Button, Space, Modal, Form, Input, Select, message, Pagination, InputNumber, Image } from 'antd';
import { EditOutlined, DeleteOutlined, PlusOutlined, DownloadOutlined, PlayCircleOutlined } from '@ant-design/icons';
import Layout from '../components/Layout';
import api from '../api/axios';

const { Option } = Select;

interface Work {
  id: number;
  work_id: string;
  user_uuid: string;
  points_consumed: number;
  models: number[];
  content: string;
  extra_info: string;
  creation_type: string;
  time_tag: string;
  result_info: string[];
  tags: string[];
  status: string;
  is_deleted: number;
  created_at: number;
  updated_at: number;
}

// API基础URL
const isProduction = import.meta.env.PROD;

const PROD_API_URL = 'http://103.236.97.248:60490';
const DEV_API_URL = '/api';

const API_BASE_URL = isProduction ? PROD_API_URL : DEV_API_URL;

const Works: React.FC = () => {
  const [works, setWorks] = useState<Work[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [modalVisible, setModalVisible] = useState<boolean>(false);
  const [isEdit, setIsEdit] = useState<boolean>(false);
  const [currentWork, setCurrentWork] = useState<Work | null>(null);
  const [form] = Form.useForm();
  const [page, setPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(10);
  const [total, setTotal] = useState<number>(0);
  const [previewVisible, setPreviewVisible] = useState<boolean>(false);
  const [previewImage, setPreviewImage] = useState<string>('');
  const [videoPreviewVisible, setVideoPreviewVisible] = useState<boolean>(false);
  const [previewVideo, setPreviewVideo] = useState<string>('');

  const columns = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      render: (text: number) => {
        const textStr = text.toString();
        const displayText = textStr.length > 10 ? `${textStr.substring(0, 10)}...` : textStr;
        return (
          <span 
            className="text-blue-500 hover:underline cursor-pointer"
            onClick={() => {
              navigator.clipboard.writeText(textStr);
              message.success('已复制到剪贴板');
            }}
            title={textStr}
          >
            {displayText}
          </span>
        );
      },
    },
    {
      title: '作品ID',
      dataIndex: 'work_id',
      key: 'work_id',
      render: (text: string) => {
        const displayText = text.length > 10 ? `${text.substring(0, 10)}...` : text;
        return (
          <span 
            className="text-blue-500 hover:underline cursor-pointer"
            onClick={() => {
              navigator.clipboard.writeText(text);
              message.success('已复制到剪贴板');
            }}
            title={text}
          >
            {displayText}
          </span>
        );
      },
    },
    {
      title: '用户UUID',
      dataIndex: 'user_uuid',
      key: 'user_uuid',
      render: (text: string) => {
        const displayText = text.length > 10 ? `${text.substring(0, 10)}...` : text;
        return (
          <span 
            className="text-blue-500 hover:underline cursor-pointer"
            onClick={() => {
              navigator.clipboard.writeText(text);
              message.success('已复制到剪贴板');
            }}
            title={text}
          >
            {displayText}
          </span>
        );
      },
    },
    {
      title: '消耗积分',
      dataIndex: 'points_consumed',
      key: 'points_consumed',
    },
    {
      title: '创作类型',
      dataIndex: 'creation_type',
      key: 'creation_type',
      render: (text: string) => {
        const typeMap: Record<string, string> = {
          'TEXT': '文本',
          'VIDEO': '视频',
          'IMAGE': '图片',
          'COPYWRITING': '文案',
          'OTHER': '其他'
        };
        return typeMap[text] || text;
      },
    },
    {
      title: '时间标签',
      dataIndex: 'time_tag',
      key: 'time_tag',
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (text: string) => {
        const statusMap: Record<string, string> = {
          'QUEUING': '排队中',
          'CREATING': '创建中',
          'COMPLETED': '已完成',
          'CANCELED': '已取消',
          'FAILED': '失败',
          'INVALID': '无效'
        };
        return statusMap[text] || text;
      },
    },
    {
      title: '成品信息',
      dataIndex: 'result_info',
      key: 'result_info',
      render: (text: string[]) => {
        if (!text || text.length === 0) {
          return '-';
        }
        return (
          <div>
            {text.map((item, index) => {
              const fullUrl = item.startsWith('http') ? item : `${API_BASE_URL}${item}`;
              const fileName = item.split('/').pop() || '';
              // 简化文件类型检测，确保视频文件能够被正确识别
              const isImage = fileName.toLowerCase().includes('.jpg') || fileName.toLowerCase().includes('.jpeg') || fileName.toLowerCase().includes('.png') || fileName.toLowerCase().includes('.gif') || fileName.toLowerCase().includes('.webp');
              const isVideo = fileName.toLowerCase().includes('.mp4') || fileName.toLowerCase().includes('.avi') || fileName.toLowerCase().includes('.mov') || fileName.toLowerCase().includes('.wmv') || fileName.toLowerCase().includes('.flv') || fileName.toLowerCase().includes('.mkv');
              
              return (
                <div key={index} className="mb-2">
                  {isImage ? (
                    <div>
                      <Image 
                        width={100} 
                        src={fullUrl} 
                        onClick={() => {
                          setPreviewImage(fullUrl);
                          setPreviewVisible(true);
                        }}
                        style={{ cursor: 'pointer' }}
                      />
                    </div>
                  ) : isVideo ? (
                    <div className="flex items-center">
                      <Button 
                        icon={<PlayCircleOutlined />} 
                        size="small" 
                        onClick={() => {
                          console.log('播放按钮被点击');
                          console.log('视频URL:', fullUrl);
                          setPreviewVideo(fullUrl);
                          setVideoPreviewVisible(true);
                          console.log('videoPreviewVisible:', true);
                        }}
                      >
                        播放
                      </Button>
                      <Button 
                        icon={<DownloadOutlined />} 
                        size="small" 
                        style={{ marginLeft: 8 }}
                        onClick={() => {
                          const link = document.createElement('a');
                          link.href = fullUrl;
                          link.download = fileName;
                          link.target = '_blank';
                          document.body.appendChild(link);
                          link.click();
                          document.body.removeChild(link);
                        }}
                      >
                        下载
                      </Button>
                    </div>
                  ) : (
                    <div className="flex items-center">
                      <a 
                        href={fullUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-blue-500 hover:underline mr-2"
                      >
                        {fileName}
                      </a>
                      <Button 
                        icon={<DownloadOutlined />} 
                        size="small" 
                        onClick={() => {
                          const link = document.createElement('a');
                          link.href = fullUrl;
                          link.download = fileName;
                          link.target = '_blank';
                          document.body.appendChild(link);
                          link.click();
                          document.body.removeChild(link);
                        }}
                      >
                        下载
                      </Button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        );
      },
    },
    {
      title: '操作',
      key: 'action',
      render: (_: unknown, record: Work) => (
        <Space size="middle">
          <Button icon={<EditOutlined />} size="small" onClick={() => handleEdit(record)} />
          <Button icon={<DeleteOutlined />} size="small" danger onClick={() => handleDelete(record.id)} />
        </Space>
      ),
    },
  ];

  const handleEdit = (work: Work) => {
    setIsEdit(true);
    setCurrentWork(work);
    form.setFieldsValue(work);
    setModalVisible(true);
  };

  const handleDelete = (id: number) => {
    Modal.confirm({
      title: '确认删除',
      content: '确定要删除这个作品吗？',
      onOk: async () => {
        try {
          setLoading(true);
          await api.post('/work/delete', { id });
          message.success('删除成功');
          fetchWorks();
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
    setCurrentWork(null);
    form.resetFields();
    setModalVisible(true);
  };

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      setLoading(true);
      
      if (isEdit && currentWork) {
        await api.post('/work/update', {
          id: currentWork.id,
          ...values,
        });
        message.success('更新成功');
      } else {
        await api.post('/work/create', values);
        message.success('创建成功');
      }
      
      setModalVisible(false);
      fetchWorks();
    } catch {
      message.error('操作失败');
    } finally {
      setLoading(false);
    }
  };

  const fetchWorks = useCallback(async () => {
    try {
      setLoading(true);
      const response = await api.post('/work/list', {
        page,
        page_size: pageSize,
      });
      const { list, total: totalCount } = response.data.data;
      setWorks(list);
      setTotal(totalCount);
    } catch {
      message.error('获取作品列表失败');
    } finally {
      setLoading(false);
    }
  }, [page, pageSize]);

  useEffect(() => {
    fetchWorks();
  }, [fetchWorks]);

  return (
    <Layout>
      <div className="mb-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">作品管理</h1>
        <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>
          添加作品
        </Button>
      </div>
      <Card>
        <Table 
          columns={columns} 
          dataSource={works} 
          loading={loading}
          pagination={false}
          rowKey="id"
          scroll={{ x: 'max-content' }}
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
        title={isEdit ? '编辑作品' : '添加作品'}
        open={modalVisible}
        onOk={handleSubmit}
        onCancel={() => setModalVisible(false)}
        confirmLoading={loading}
        width={800}
      >
        <Form form={form} layout="vertical">
          {!isEdit && (
            <Form.Item
              name="work_id"
              label="作品ID"
              rules={[{ required: false, message: '请输入作品ID' }]}
            >
              <Input placeholder="请输入作品ID（可选）" />
            </Form.Item>
          )}
          <Form.Item
            name="points_consumed"
            label="消耗积分"
            rules={[{ required: false, message: '请输入消耗积分' }]}
          >
            <InputNumber placeholder="请输入消耗积分" />
          </Form.Item>
          <Form.Item
            name="models"
            label="模型信息"
            rules={[{ required: false, message: '请输入模型信息' }]}
          >
            <Input placeholder="请输入模型信息（JSON数组）" />
          </Form.Item>
          <Form.Item
            name="content"
            label="创作内容"
            rules={[{ required: true, message: '请输入创作内容' }]}
          >
            <Input.TextArea placeholder="请输入创作内容" rows={4} />
          </Form.Item>
          <Form.Item
            name="extra_info"
            label="其他信息"
            rules={[{ required: false, message: '请输入其他信息' }]}
          >
            <Input.TextArea placeholder="请输入其他信息" rows={2} />
          </Form.Item>
          <Form.Item
            name="creation_type"
            label="创作类型"
            rules={[{ required: true, message: '请选择创作类型' }]}
          >
            <Select placeholder="请选择创作类型">
              <Option value="TEXT">文本</Option>
              <Option value="VIDEO">视频</Option>
              <Option value="IMAGE">图片</Option>
              <Option value="COPYWRITING">文案</Option>
              <Option value="OTHER">其他</Option>
            </Select>
          </Form.Item>
          <Form.Item
            name="status"
            label="状态"
            rules={[{ required: false, message: '请选择状态' }]}
          >
            <Select placeholder="请选择状态">
              <Option value="QUEUING">排队中</Option>
              <Option value="CREATING">创建中</Option>
              <Option value="COMPLETED">已完成</Option>
              <Option value="CANCELED">已取消</Option>
              <Option value="FAILED">失败</Option>
              <Option value="INVALID">无效</Option>
            </Select>
          </Form.Item>
          <Form.Item
            name="time_tag"
            label="时间标签"
            rules={[{ required: false, message: '请输入时间标签' }]}
          >
            <Input placeholder="请输入时间标签（格式：YYYYMMDD）" />
          </Form.Item>
          <Form.Item
            name="tags"
            label="作品标签"
            rules={[{ required: false, message: '请输入作品标签' }]}
          >
            <Input placeholder="请输入作品标签（逗号分隔）" />
          </Form.Item>
        </Form>
      </Modal>
      <Modal
        visible={previewVisible}
        footer={null}
        onCancel={() => setPreviewVisible(false)}
        width={800}
      >
        <Image 
          src={previewImage} 
          alt="预览图片"
          style={{ width: '100%' }}
        />
      </Modal>
      {/* 自定义视频预览弹窗 */}
      {videoPreviewVisible && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-4 w-full max-w-4xl">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold">视频预览</h3>
              <button 
                onClick={() => setVideoPreviewVisible(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                &times;
              </button>
            </div>
            <div className="w-full">
              <video 
                width="100%" 
                controls 
                autoPlay
              >
                <source src={previewVideo} type="video/mp4" />
                您的浏览器不支持视频播放。
              </video>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default Works;