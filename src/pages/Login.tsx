import React, { useState, useEffect, useRef } from 'react';
import { Button, Checkbox, Form, Input, message } from 'antd';
import { LockOutlined, UserOutlined, EyeInvisibleOutlined, EyeTwoTone } from '@ant-design/icons';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';
import { passwordEncryptor } from '../utils/passwordEncryptor';

const Login: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const [captchaText, setCaptchaText] = useState('');
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [loginAttempts, setLoginAttempts] = useState(0);
  
  // 使用 ref 来跟踪登录尝试次数，避免闭包问题
  const loginAttemptsRef = useRef(0);
  
  // 同步 ref 和 state
  useEffect(() => {
    loginAttemptsRef.current = loginAttempts;
  }, [loginAttempts]);
  const [showCaptcha, setShowCaptcha] = useState(true);

  // 生成验证码
  const generateCaptcha = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    // 清空画布
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // 生成随机验证码，移除容易混淆的字符（1, l, 0, o）
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789';
    let text = '';
    for (let i = 0; i < 6; i++) {
      text += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setCaptchaText(text);
    
    // 绘制背景
    ctx.fillStyle = '#f5f5f5';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // 绘制干扰线
    for (let i = 0; i < 5; i++) {
      ctx.strokeStyle = `rgba(${Math.random() * 255}, ${Math.random() * 255}, ${Math.random() * 255}, 0.5)`;
      ctx.beginPath();
      ctx.moveTo(Math.random() * canvas.width, Math.random() * canvas.height);
      ctx.lineTo(Math.random() * canvas.width, Math.random() * canvas.height);
      ctx.stroke();
    }
    
    // 绘制验证码
    ctx.font = '20px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    
    for (let i = 0; i < text.length; i++) {
      const x = (canvas.width / text.length) * (i + 0.5);
      const y = canvas.height / 2;
      const rotate = (Math.random() - 0.5) * 0.5;
      
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotate);
      ctx.fillStyle = `rgb(${Math.random() * 100}, ${Math.random() * 100}, ${Math.random() * 100})`;
      ctx.fillText(text[i], 0, 0);
      ctx.restore();
    }
  };

  // 初始化验证码
  useEffect(() => {
    generateCaptcha();
  }, []);

  const handleSubmit = async (values: { account: string; password: string; remember: boolean; captcha?: string }) => {
    // 检查验证码
    if (showCaptcha) {
      if (!values.captcha) {
        message.error('请输入验证码');
        return;
      }
      if (values.captcha.toLowerCase() !== captchaText.toLowerCase()) {
        message.error('验证码错误，请重新输入');
        generateCaptcha();
        return;
      }
    }

    setLoading(true);
    try {
      // 获取公钥
      const res = await api.get('/auth/public-key');
      
      if (res.data.state !== 200) {
        message.error(res.data.message || '获取公钥失败，请稍后重试');
        return;
      }
      
      const publicKey = res.data.data.publicKey;
      passwordEncryptor.setPublicKey(publicKey);

      // 对密码进行加密
      const passwordResult = await passwordEncryptor.preparePasswordForLogin(values.password);

      // 准备登录请求数据
      const loginData = {
        account: values.account,
        password: passwordResult.encryptedPassword,
        encryption: passwordResult.encryptionType || 'RSA-OAEP'
      };

      // 发送登录请求
      const response = await api.post('/auth/login', loginData);

      if (response.data.state === 200) {
        const { access_token, user } = response.data.data;
        localStorage.setItem('access_token', access_token);
        localStorage.setItem('user', JSON.stringify(user));
        message.success('登录成功！正在跳转...');
        setTimeout(() => {
          navigate('/dashboard');
        }, 1000);
      } else {
        message.error(response.data.message || '账号或密码错误');
        setLoginAttempts(prev => {
          const newAttempts = prev + 1;
          if (newAttempts >= 3) {
            setShowCaptcha(true);
          }
          return newAttempts;
        });
        generateCaptcha();
      }
    } catch (error) {
      if (error.response) {
        if (error.response.status === 401) {
          message.error('账号或密码错误');
          setLoginAttempts(prev => {
            const newAttempts = prev + 1;
            if (newAttempts >= 3) {
              setShowCaptcha(true);
            }
            return newAttempts;
          });
        } else if (error.response.data?.message) {
          message.error(error.response.data.message);
        } else {
          message.error(`请求失败，状态码: ${error.response.status}`);  
        }
      } else if (error.message) {
        message.error(error.message);
      } else {
        message.error('登录失败，请稍后重试');
      }
      generateCaptcha();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100 p-6">
      <div className="p-6 max-w-md mx-auto">
        <div className="p-8 bg-white bg-opacity-90 backdrop-blur-lg rounded-2xl shadow-2xl border border-blue-200">
          {/* 品牌标识 */}
          <div className="text-center mb-10">
            <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <UserOutlined className="text-4xl text-blue-600" />
            </div>
            <h1 className="text-3xl font-bold text-blue-700 mb-2">后台管理系统</h1>
          </div>

          {/* 登录表单 */}
          <Form
            form={form}
            name="login"
            onFinish={handleSubmit}
            layout="vertical"
            size="large"
            initialValues={{ remember: true }}
            requiredMark={false}
          >
            <div className="text-left mb-2">
              <span className="text-blue-600 text-sm font-medium">账号</span>
            </div>
            <Form.Item
              name="account"
              rules={[
                { required: true, message: '请输入账号' },
              ]}
              className="mb-6"
            >
              <Input
                placeholder="请输入账号"
                prefix={<UserOutlined className="text-blue-400" />}
                className="bg-white border-blue-200 text-blue-900 placeholder:text-blue-300 rounded-lg"
              />
            </Form.Item>

            <div className="text-left mb-2">
              <span className="text-blue-600 text-sm font-medium">密码</span>
            </div>
            <Form.Item
              name="password"
              rules={[
                { required: true, message: '请输入密码' },
              ]}
              className="mb-6"
            >
              <Input.Password
                placeholder="请输入密码"
                prefix={<LockOutlined className="text-blue-400" />}
                iconRender={(visible) => (
                  visible ? <EyeTwoTone className="text-blue-400" /> : <EyeInvisibleOutlined className="text-blue-400" />
                )}
                className="bg-white border-blue-200 text-blue-900 placeholder:text-blue-300 rounded-lg"
              />
            </Form.Item>

            {/* 验证码 */}
            {showCaptcha && (
              <>
                <div className="text-left mb-2">
                  <span className="text-blue-600 text-sm font-medium">验证码</span>
                </div>
                <Form.Item
                  name="captcha"
                  rules={[
                    { required: true, message: '请输入验证码' },
                  ]}
                  className="mb-6"
                >
                  <div className="flex space-x-4">
                    <Input
                      placeholder="请输入验证码"
                      className="bg-white border-blue-200 text-blue-900 placeholder:text-blue-300 rounded-lg flex-1"
                    />
                    <div className="relative">
                      <canvas
                        ref={canvasRef}
                        width={120}
                        height={40}
                        className="rounded-lg cursor-pointer"
                        onClick={generateCaptcha}
                        style={{ border: '1px solid rgba(59, 130, 246, 0.2)' }}
                      />
                      <div className="absolute inset-0 flex items-center justify-center bg-blue-500 bg-opacity-30 opacity-0 hover:opacity-100 transition-opacity rounded-lg" onClick={generateCaptcha}>
                        <span className="text-white text-xs">点击刷新</span>
                      </div>
                    </div>
                  </div>
                </Form.Item>
              </>
            )}

            <div className="flex items-center justify-between mb-8">
              <Form.Item name="remember" valuePropName="checked" noStyle>
                <Checkbox className="text-blue-600">记住我</Checkbox>
              </Form.Item>
              <a href="#" className="text-blue-600 hover:text-blue-800 text-sm">忘记密码？</a>
            </div>

            <Form.Item className="mb-6">
              <Button
                type="primary"
                htmlType="submit"
                loading={loading}
                className="w-full py-3 bg-blue-600 text-white hover:bg-blue-700 rounded-lg font-medium"
              >
                登录
              </Button>
            </Form.Item>

            <div className="text-center mb-6">
              <span className="text-blue-600">还没有账号？</span>
              <Link to="/register" className="text-blue-600 hover:text-blue-800 text-sm ml-1 font-medium">
                立即注册
              </Link>
            </div>

            <div className="text-center text-blue-500 text-sm">
              © 2026 后台管理系统. 保留所有权利
            </div>
          </Form>
        </div>
      </div>
    </div>
  );
};

export default Login;