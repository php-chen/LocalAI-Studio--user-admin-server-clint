import React from 'react';
import { Card, Statistic, Row, Col } from 'antd';
import Layout from '../components/Layout';

const Dashboard: React.FC = () => {
  return (
    <Layout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold mb-4 text-blue-700">仪表盘</h1>
        <Row gutter={[16, 16]}>
          <Col span={6}>
            <Card className="border-blue-200 hover:shadow-lg transition-shadow">
              <Statistic title="用户总数" value={1000} styles={{ content: { color: '#3b82f6' } }} />
            </Card>
          </Col>
          <Col span={6}>
            <Card className="border-blue-200 hover:shadow-lg transition-shadow">
              <Statistic title="今日活跃" value={120} styles={{ content: { color: '#3b82f6' } }} />
            </Card>
          </Col>
          <Col span={6}>
            <Card className="border-blue-200 hover:shadow-lg transition-shadow">
              <Statistic title="作品数量" value={500} styles={{ content: { color: '#3b82f6' } }} />
            </Card>
          </Col>
          <Col span={6}>
            <Card className="border-blue-200 hover:shadow-lg transition-shadow">
              <Statistic title="积分总额" value={10000} styles={{ content: { color: '#3b82f6' } }} />
            </Card>
          </Col>
        </Row>
      </div>
      <div>
        <Card title="系统状态" className="border-blue-200">
          <p className="text-blue-700">服务器运行正常</p>
          <p className="text-blue-700">数据库连接正常</p>
          <p className="text-blue-700">API响应时间: 120ms</p>
        </Card>
      </div>
    </Layout>
  );
};

export default Dashboard;