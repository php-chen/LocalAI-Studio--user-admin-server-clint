import { Routes, Route, Navigate } from 'react-router-dom';
import Login from '../pages/Login';
import Dashboard from '../pages/Dashboard';
import Users from '../pages/Users';
import Settings from '../pages/Settings';

// 私有路由组件
const PrivateRoute = ({ children }: { children: React.ReactNode }) => {
  // 直接检查 localStorage 中的 token，确保每次渲染都能获取最新状态
  const token = localStorage.getItem('access_token');

  return token ? children : <Navigate to="/login" replace />;
};

// 公共路由组件（非登录用户可以访问）
const PublicRoute = ({ children }: { children: React.ReactNode }) => {
  // 直接检查 localStorage 中的 token，确保每次渲染都能获取最新状态
  const token = localStorage.getItem('access_token');

  return token ? <Navigate to="/dashboard" replace /> : children;
};

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
      <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
      <Route path="/users" element={<PrivateRoute><Users /></PrivateRoute>} />
      <Route path="/settings" element={<PrivateRoute><Settings /></PrivateRoute>} />
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
};

export default AppRoutes;