import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  BrainCircuit,
  History,
  User,
  LogOut,
  Menu,
  X,
} from "lucide-react";

import { useState } from "react";


function AppLayout({ children }) {

  const location = useLocation();

  const [mobileMenu, setMobileMenu] =
    useState(false);


  const menuItems = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "Prediction",
      path: "/prediction",
      icon: BrainCircuit,
    },
    {
      name: "History",
      path: "/history",
      icon: History,
    },
    {
      name: "Profile",
      path: "/profile",
      icon: User,
    },
  ];


  return (

    <div className="min-h-screen bg-slate-950 text-white flex">


      {/* Desktop Sidebar */}

      <aside className="hidden md:flex w-64 border-r border-slate-800 bg-slate-900 flex-col">

        <SidebarContent
          menuItems={menuItems}
          location={location}
        />

      </aside>


      {/* Mobile Sidebar */}

      {mobileMenu && (

        <div className="fixed inset-0 z-50 md:hidden">

          <div
            className="absolute inset-0 bg-black/60"
            onClick={() => setMobileMenu(false)}
          />

          <aside className="relative w-72 h-full bg-slate-900">

            <button
              onClick={() => setMobileMenu(false)}
              className="absolute top-5 right-5"
            >
              <X />
            </button>

            <SidebarContent
              menuItems={menuItems}
              location={location}
            />

          </aside>

        </div>

      )}


      {/* Main */}

      <main className="flex-1 min-w-0">


        {/* Mobile Header */}

        <div className="md:hidden h-16 border-b border-slate-800 flex items-center px-5">

          <button
            onClick={() => setMobileMenu(true)}
          >
            <Menu />
          </button>

          <span className="ml-4 font-bold">
            PlacePredict
          </span>

        </div>


        {children}

      </main>

    </div>
  );
}


function SidebarContent({
  menuItems,
  location,
}) {

  const logout = () => {

    localStorage.removeItem("isLoggedIn");

    window.location.href = "/login";

  };


  return (

    <div className="flex flex-col h-full p-5">


      {/* Logo */}

      <Link
        to="/dashboard"
        className="flex items-center gap-3 mb-10"
      >

        <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center font-bold">
          AI
        </div>

        <div>

          <p className="font-bold text-lg">
            PlacePredict
          </p>

          <p className="text-xs text-slate-500">
            AI Placement System
          </p>

        </div>

      </Link>


      {/* Navigation */}

      <nav className="space-y-2">

        {menuItems.map((item) => {

          const Icon = item.icon;

          const active =
            location.pathname === item.path;

          return (

            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition ${
                active
                  ? "bg-indigo-600 text-white"
                  : "text-slate-400 hover:bg-slate-800 hover:text-white"
              }`}
            >

              <Icon size={20} />

              {item.name}

            </Link>

          );

        })}

      </nav>


      <div className="mt-auto">

        <button
          onClick={logout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-red-500/10 hover:text-red-400"
        >

          <LogOut size={20} />

          Logout

        </button>

      </div>

    </div>
  );
}


export default AppLayout;