'use client';

import { useState } from 'react';
import NavbarVertical from '@/admin/layouts/navbars/NavbarVertical';
import NavbarTop from '@/admin/layouts/navbars/NavbarTop';

export default function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [showMenu, setShowMenu] = useState(true);
  const toggleMenu = () => setShowMenu((prev) => !prev);

  return (
    <div id="db-wrapper" className={showMenu ? '' : 'toggled'}>
      <div className="navbar-vertical navbar">
        <NavbarVertical showMenu={showMenu} onClick={setShowMenu} />
      </div>
      <div id="page-content">
        <div className="header">
          <NavbarTop
            data={{
              showMenu,
              SidebarToggleMenu: toggleMenu,
            }}
          />
        </div>
        {children}
      </div>
    </div>
  );
}
