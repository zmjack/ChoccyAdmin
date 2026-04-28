import { Layout, Modal } from 'antd';
import React, { useEffect, useState } from 'react';
import LogoSVG from './assets/vite.svg';
import { AppConfig } from './config/AppConfig';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  AppMenu,
  AppMenuBreadcrumb
} from './!framework/AppMenu';
import { AppRouterConfig } from './config/AppRouterConfig';
import { ChoccyAdmin } from './!autogen/api';
import { TopMenu } from './!framework/TopMenu';
import { AppServer } from './!autogen/AppServer';
import UserController = ChoccyAdmin.Server.Controllers.UserController;

const { Header, Sider, Content } = Layout;

const userApi = new UserController();
const App: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);
  const [profile, setProfile] = useState<UserController.UserProfile | undefined>();

  const checkVersion = () => {
    userApi.version().then(version => {
      if (AppServer.version !== version) {
        Modal.warning({
          title: '网页缓存版本不匹配',
          content: '请刷新页面。',
          onOk() {
            checkVersion();
          },
        })
      }
    });
  };

  useEffect(() => {
    userApi.profile()
      .then(profile => {
        setProfile(profile);
      })
      .catch(() => {
        navigate(`/login?returnUrl=${location.pathname}`);
      });
  }, []);

  return <>
    {
      profile ? (
        <Layout>
          {
            AppServer.tag ? (
              <span className="app-tag">
                <b style={{ color: 'orange' }}>{AppServer.tag}</b> Assembly {AppServer.version}
              </span>
            ) : undefined
          }
          <Sider className="sidebar main-sidebar" theme="light" collapsible collapsed={collapsed} onCollapse={value => setCollapsed(value)}>
            <div className="logo-area">
              <NavLink to="/">
                <div className="logo user-select-none">
                  <img src={LogoSVG} alt={AppConfig.appName} height={32} />
                  <span className="app-name" style={{ color: 'rgb(50 101 173)' }}>
                    {AppConfig.appName}
                  </span>
                </div>
              </NavLink>
            </div>

            <AppMenu
              className="sidebar user-select-none"
              profile={profile}
              config={AppRouterConfig}
              selectedKeys={[location.pathname]}
            />
          </Sider>

          <Layout className="site-layout">
            <Header className="site-layout-background" style={{ paddingLeft: 0, paddingRight: 20, paddingTop: 14 }}>
              <TopMenu profile={profile} />
            </Header>

            <AppMenuBreadcrumb />

            <Content
              className="site-layout-background"
              style={{
                margin: '12px 16px',
                padding: 24,
                height: '100%',
              }}
            >
              <Outlet />
            </Content>
          </Layout>
        </Layout>
      ) : undefined
    }
  </>;
};

export default App;
