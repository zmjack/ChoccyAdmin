import { Button, Card, Form, Input } from 'antd';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { LockOutlined, UserOutlined } from '@ant-design/icons';
import { StarrySky } from './!framework/StarrySky';
import { WindowEvent } from './!framework/WindowEvent';
import { AppConfig } from './config/AppConfig';
import { useLocation } from 'react-router-dom';
import { FpsCounter } from './!framework/FpsCounter';
import { ChoccyAdmin } from './!autogen/api';
import LoginError = ChoccyAdmin.Server.Controllers.AccountController.LoginError;
import { AppServer } from './!autogen/AppServer';

const LoginApp: React.FC = () => {
  const location = useLocation();
  const err = useMemo(() => new URLSearchParams(location.search).get('err'), [location]);
  const form = useRef<HTMLFormElement>(null);

  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [login, setLogin] = useState(false);

  const [bgWidth, setBgWidth] = useState(window.innerWidth);
  const [bgHeight, setBgHeight] = useState(window.innerHeight);
  const [stars, setStars] = useState(Math.round(Math.sqrt(window.innerWidth * window.innerHeight) / 5));
  const [hue, setHue] = useState(222);
  const [fps, setFps] = useState(0);

  useEffect(() => {
    document.getElementById('userName')?.focus();
  }, []);

  return <div style={{ width: '100%', height: '100%' }}>
    <div className="login-background">
      <WindowEvent onResize={() => {
        setBgWidth(window.innerWidth);
        setBgHeight(window.innerHeight);
        setStars(Math.round(Math.sqrt(window.innerWidth * window.innerHeight) / 5));
      }} />
      <StarrySky width={bgWidth} height={bgHeight} hue={hue} stars={stars}></StarrySky>
    </div>
    {
      AppConfig.debug ? (<>
        <div style={{ color: 'white', position: 'fixed' }}>
          <FpsCounter onFpsChange={fps => setFps(fps)} />
          <div>FPS: {fps}</div>
          <div>Stars:
            <input type="number" step="100" value={stars} onChange={e => setStars(parseInt(e.target.value))} />
          </div>
          <div>Hue:
            <input type="number" step="1" value={hue} onChange={e => setHue(parseInt(e.target.value))} />
          </div>
        </div>
      </>) : undefined
    }
    <div className="login-background-light" style={{ left: -300 }}></div>

    <div className="form-login-main">
      <div className="login-logo user-select-none">
        {AppConfig.loginLogo}
      </div>

      <form ref={form} method="post" action={`/Account/Login${location.search}`} style={{ display: 'none' }}>
        <input type="text" name="userName" value={userName} readOnly />
        <input type="text" name="password" value={password} readOnly />
      </form>

      <Card className="login-card">
        <Form
          autoComplete="off"
          onFinish={() => {
            form.current?.submit();
            setLogin(true);
          }}
        >
          <Form.Item>
            <div className="login-text user-select-none">
              {AppConfig.appName}
              {
                AppServer.tag ? (
                  <span className="login-tag">
                    {AppServer.tag}
                  </span>
                ) : undefined
              }
            </div>
            <div className="login-err-text">
              {err == LoginError.Fail.toString() ? <span style={{ color: 'red' }}>登录失败</span> : ''}
            </div>
          </Form.Item>

          <Form.Item
            name="userName"
            rules={[{ required: true, message: '请输入用户名' }]}
          >
            <Input
              name="userName"
              size="large"
              prefix={<UserOutlined style={{ marginRight: 6 }} />}
              placeholder="用户名"
              onChange={e => setUserName(e.target.value)}
            />
          </Form.Item>

          <Form.Item
            name="password"
            rules={[{ required: true, message: '请输入密码' }]}
          >
            <Input.Password
              name="password"
              size="large"
              prefix={<LockOutlined style={{ marginRight: 6 }} />}
              placeholder="密码"
              onChange={e => setPassword(e.target.value)}
            />
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              size="large"
              htmlType="submit"
              loading={login}
              style={{ width: '100%' }}
            >
              登录
            </Button>
          </Form.Item>
        </Form>
      </Card>

      {
        AppConfig.version ? (
          <Card size="small" className="login-card">
            <div className="login-version user-select-none">
              {AppConfig.version}
            </div>
          </Card>
        ) : undefined
      }
    </div>
  </div>;
};

export default LoginApp;