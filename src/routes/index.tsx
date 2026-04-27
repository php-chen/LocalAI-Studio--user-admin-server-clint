import { Routes, Route, Navigate } from 'react-router-dom';
import Login from '../pages/Login';
import Register from '../pages/Register';
import Dashboard from '../pages/Dashboard';
import Users from '../pages/Users';
import Works from '../pages/Works';
import Points from '../pages/Points';
import Tasks from '../pages/Tasks';
import Settings from '../pages/Settings';
import AIModels from '../pages/AIModels';

// 私有路由组件
const PrivateRoute = ({ children }: { children: React.ReactNode }) => {
  // 直接检查 localStorage 中的 token，确保每次渲染都能获取最新状态
  const token = localStorage.getItem('access_token');

  return token ? children : <Navigate to="/login" replace />;
};

// 公共路由组件（非登录用户可以访问）
const PublicRoute = ({ children }: { children: React.ReactNode }) => {
  // 始终显示子组件，无论用户是否有 token
  // 这样用户没有 token 时可以访问登录和注册页面
  // 同时登录用户也可以访问这些页面
  return children;
};

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
      <Route path="/register" element={<PublicRoute><Register /></PublicRoute>} />
      <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
      <Route path="/users" element={<PrivateRoute><Users /></PrivateRoute>} />
      <Route path="/works" element={<PrivateRoute><Works /></PrivateRoute>} />
      <Route path="/points" element={<PrivateRoute><Points /></PrivateRoute>} />
      <Route path="/tasks" element={<PrivateRoute><Tasks /></PrivateRoute>} />
      <Route path="/ai-models" element={<PrivateRoute><AIModels /></PrivateRoute>} />
      <Route path="/settings" element={<PrivateRoute><Settings /></PrivateRoute>} />
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
};

export default AppRoutes;