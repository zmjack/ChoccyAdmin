import {
  UploadOutlined,
  VideoCameraOutlined,
} from '@ant-design/icons';
import { createRouterConfig, RouterConfig } from '../!autogen/Router';
import Home from '../pages/Home';
import WeatherAdminPanel from '../pages/main/WeatherAdminPanel';
import WeatherAnyPanel from '../pages/main/WeatherAnyPanel';
import WeatherUserPanel from '../pages/main/WeatherUserPanel';

export const AppRouterConfig: RouterConfig = createRouterConfig({
  '/': {
    label: 'Home',
    icon: <VideoCameraOutlined />,
    element: <Home />
  },
  '/weather': {
    label: 'Weather',
    icon: <UploadOutlined />
  },
  '/weather/admin': {
    label: 'Admin',
    element: <WeatherAdminPanel />
  },
  '/weather/user': {
    label: 'User',
    element: <WeatherUserPanel />
  },
  '/weather/any': {
    label: 'Any',
    element: <WeatherAnyPanel />
  },
});
