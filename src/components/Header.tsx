import React from 'react';
import { Layout, Dropdown, Badge, Avatar, Space } from 'antd';
import { BellOutlined, UserOutlined } from '@ant-design/icons';

const { Header: AntHeader } = Layout;

const Header: React.FC = () => {
  const user = JSON.parse(localStorage.getItem('user') || 'null');

  const menuItems = [
    {
      key: 'profile',
      label: '个人资料',
    },
    {
      key: 'settings',
      label: '设置',
    },
  ];

  return (
    <AntHeader className="flex items-center justify-between bg-white border-b border-blue-200 h-16 px-6">
      <div className="text-lg font-medium text-blue-700">
        {user ? `${user.account} - 后台管理` : '后台管理'}
      </div>
      <div className="flex items-center space-x-4">
        <Badge count={5} showZero color="blue">
          <BellOutlined className="text-xl cursor-pointer text-blue-600" />
        </Badge>
        <Dropdown menu={{ items: menuItems }} placement="bottomRight">
          <Space>
            <Avatar icon={<UserOutlined />} style={{ backgroundColor: '#3b82f6' }} />
            <span className="text-blue-700">{user ? user.account : '未登录'}</span>
          </Space>
        </Dropdown>
      </div>
    </AntHeader>
  );
};

export default Header;