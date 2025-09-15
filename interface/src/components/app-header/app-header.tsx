import { useNavigate } from 'react-router-dom';
import { Menubar } from 'primereact/menubar';
import './app-header.css';
import {SiGithub, SiLinkedin} from "react-icons/si";

export default function AppHeader() {
  const navigate = useNavigate();

  /** top‑level nav items */
  const items = [
    { label: 'Dashboard', icon: 'pi pi-home',    command: () => navigate('/') },
    { label: 'Projects', icon: 'pi pi-chart-line', command: () => navigate('/projects') },
    { label: 'About',      icon: 'pi pi-info-circle', command: () => navigate('/about') },
  ];

  /** optional right‑side actions */

  const end=(
    <div className={'socials'}>
      <a href={'https://github.com/tstost'}><SiGithub/> Github</a>
      <a href={'www.linkedin.com/in/tom-stromer'}><SiLinkedin/> Linkedin</a>
    </div>
  )

  return (
    <Menubar
      model={items}
      end={end}
      className="app-menubar"
    />
  );
}
