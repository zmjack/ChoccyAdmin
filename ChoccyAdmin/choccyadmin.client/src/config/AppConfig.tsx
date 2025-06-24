import { AppServer } from '../!autogen/AppServer';
import { ReactNode } from 'react';
import LogoSrc from '../assets/vite.svg';

type AppConfig = {
  debug: boolean,
  appName: string,
  loginLogo: ReactNode,
  version: string,
}

export const AppConfig: AppConfig =
{
  debug: true,
  appName: "ChoccyAdmin",
  loginLogo: <img src={LogoSrc} height={60} alt="" />,
  version: `Powered by ChoccyAdmin v${AppServer.version}`,
};
