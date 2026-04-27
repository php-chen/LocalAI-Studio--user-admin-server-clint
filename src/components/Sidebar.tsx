import React, { useState } from 'react';
import { Layout, Menu } from 'antd';
import { HomeOutlined, UserOutlined, SettingOutlined, ApiOutlined, FileOutlined, DollarOutlined, AppstoreOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';

const { Sider } = Layout;

const Sidebar: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();

  const menuItems = [
    {
      key: 'dashboard',
      icon: <HomeOutlined />,
      label: '首页',
      onClick: () => navigate('/dashboard'),
    },
    {
      key: 'users',
      icon: <UserOutlined />,
      label: '用户管理',
      onClick: () => navigate('/users'),
    },
    {
      key: 'works',
      icon: <FileOutlined />,
      label: '作品管理',
      onClick: () => navigate('/works'),
    },
    {
      key: 'points',
      icon: <DollarOutlined />,
      label: '积分管理',
      onClick: () => navigate('/points'),
    },
    {
      key: 'tasks',
      icon: <AppstoreOutlined />,
      label: '任务管理',
      onClick: () => navigate('/tasks'),
    },
    {
      key: 'ai-models',
      icon: <ApiOutlined />,
      label: 'AI模型配置',
      onClick: () => navigate('/ai-models'),
    },
    {
      key: 'settings',
      icon: <SettingOutlined />,
      label: '系统设置',
      onClick: () => navigate('/settings'),
    },
  ];

  return (
    <Sider
      width={200}
      theme="light"
      collapsible
      collapsed={collapsed}
      onCollapse={(value) => setCollapsed(value)}
      className="bg-white border-r border-blue-200"
    >
      <div className="flex items-center justify-center h-16 border-b border-blue-200">
        <h1 className="text-xl font-bold text-blue-600">
          后台管理系统
        </h1>
      </div>
      <Menu
        mode="inline"
        defaultSelectedKeys={['dashboard']}
        items={menuItems}
        className="mt-4 text-blue-600"
        theme="light"
      />
    </Sider>
  );
};

export default Sidebar;