import { useState } from "react";
import { ChevronDown, Menu, X, Home, ClipboardList } from "lucide-react"; // <-- add ClipboardList here
import { motion } from "framer-motion";
import { CheckSquare, Trophy, MessageCircle, Bot, Target, Dumbbell, ListTodo, Book } from "lucide-react";
import { Link } from "react-router-dom";

// Navigation menu data
export const Menus = [
  {
    name: "Main",
    link: "/main",
    icon: Home, // Home icon for Main
  },
  {
    name: "Task",
    link: "/task",
    icon: ClipboardList, // <-- add ClipboardList icon for Task
    subMenu: [
      {
        name: "Notebook",
        desc: "Competitive challenges",
        icon: Book, // <-- use Book icon here
        link: "/task/notebook",
      },
      {
        name: "Contest",
        desc: "Competitive challenges",
        icon: Target,
        link: "/task/contest",
      },
      {
        name: "Gym",
        desc: "Practice problems",
        icon: Dumbbell,
        link: "/task/gym",
      },
      {
        name: "To-Do List",
        desc: "Daily tasks",
        icon: ListTodo,
        link: "/task/todo-list",
      },
    ],
    gridCols: 1,
  },
  {
    name: "Stats",
    icon: CheckSquare,
    link: "/stats",
  },
  {
    name: "Achievements",
    icon: Trophy,
    link: "/achievements",
  },
  {
    name: "Chat",
    icon: MessageCircle,
    link: "/chat",
  },
  {
    name: "AI",
    icon: Bot,
    link: "/ai",
  },
];


function DesktopMenu({ menu }) {
  const [isHover, toggleHover] = useState(false);
  
  const toggleHoverMenu = () => {
    toggleHover(!isHover);
  };

  const subMenuAnimate = {
    enter: {
      opacity: 1,
      rotateX: 0,
      transition: {
        duration: 0.3,
      },
      display: "block",
    },
    exit: {
      opacity: 0,
      rotateX: -15,
      transition: {
        duration: 0.3,
      },
      transitionEnd: {
        display: "none",
      },
    },
  };

  const hasSubMenu = menu?.subMenu?.length;

  return (
    <motion.li
      className="group/link relative"
      onHoverStart={toggleHoverMenu}
      onHoverEnd={toggleHoverMenu}
      key={menu.name}
    >
      {hasSubMenu ? (
        <span className="flex items-center gap-2 hover:bg-white/10 cursor-pointer px-4 py-2 rounded-lg text-white transition-colors duration-200">
          {menu.icon && <menu.icon size={18} />}
          {menu.name}
          <ChevronDown className="w-4 h-4 group-hover/link:rotate-180 duration-200" />
        </span>
      ) : (
        <Link 
          to={menu.link} 
          className="flex items-center gap-2 hover:bg-white/10 cursor-pointer px-4 py-2 rounded-lg text-white transition-colors duration-200"
        >
          {menu.icon && <menu.icon size={18} />}
          {menu.name}
        </Link>
      )}
      
      {hasSubMenu && (
        <motion.div
          className="absolute top-12 left-0 bg-gray-800/95 backdrop-blur-sm border border-gray-700 rounded-lg p-4 min-w-[250px] shadow-xl"
          initial="exit"
          animate={isHover ? "enter" : "exit"}
          variants={subMenuAnimate}
        >
          <div className="space-y-2">
            {menu.subMenu.map((submenu, i) => (
              <Link
                key={i}
                to={submenu.link}
                className="flex items-center gap-3 p-3 hover:bg-white/10 rounded-lg cursor-pointer transition-colors duration-200 group/submenu"
              >
                <div className="bg-white/10 p-2 rounded-md group-hover/submenu:bg-blue-500 group-hover/submenu:text-white transition-colors duration-200">
                  <submenu.icon size={16} />
                </div>
                <div>
                  <h6 className="font-semibold text-white">{submenu.name}</h6>
                  <p className="text-sm text-gray-400">{submenu.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </motion.div>
      )}
    </motion.li>
  );
}

// Mobile Menu Component
function MobileMenu({ Menus }) {
  const [isOpen, setIsOpen] = useState(false);
  const [clicked, setClicked] = useState(null);
  
  const toggleDrawer = () => {
    setIsOpen(!isOpen);
    setClicked(null);
  };

  const subMenuDrawer = {
    enter: {
      height: "auto",
      overflow: "hidden",
    },
    exit: {
      height: 0,
      overflow: "hidden",
    },
  };

  return (
    <div>
      <button
        className="lg:hidden z-50 relative text-white"
        onClick={toggleDrawer}
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      <motion.div
        className="fixed left-0 right-0 top-16 h-screen bg-black/30 backdrop-blur-xl text-white p-6 z-40 rounded-lg"
        initial={{ x: "-100%" }}
        animate={{ x: isOpen ? "0%" : "-100%" }}
        transition={{ duration: 0.3 }}
      >
        <ul className="space-y-2">
          {Menus.map(({ name, subMenu, icon: Icon, link }, i) => {
            const isClicked = clicked === i;
            const hasSubMenu = subMenu?.length;
            
            return (
              <li key={name}>
                {hasSubMenu ? (
                  <span
                    className="flex items-center justify-between p-4 hover:bg-white/10 rounded-lg cursor-pointer"
                    onClick={() => setClicked(isClicked ? null : i)}
                  >
                    <div className="flex items-center gap-3">
                      {Icon && <Icon size={20} />}
                      {name}
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        isClicked ? "rotate-180" : ""
                      }`}
                    />
                  </span>
                ) : (
                  <Link
                    to={link}
                    className="flex items-center gap-3 p-4 hover:bg-white/10 rounded-lg cursor-pointer"
                  >
                    {Icon && <Icon size={20} />}
                    {name}
                  </Link>
                )}
                
                {hasSubMenu && (
                  <motion.ul
                    initial="exit"
                    animate={isClicked ? "enter" : "exit"}
                    variants={subMenuDrawer}
                    className="ml-6 mt-2 space-y-1"
                  >
                    {subMenu.map(({ name, icon: SubIcon, link }) => (
                      <li key={name}>
                        <Link
                          to={link}
                          className="flex items-center gap-3 p-3 hover:bg-white/10 rounded-lg cursor-pointer"
                        >
                          <SubIcon size={16} />
                          {name}
                        </Link>
                      </li>
                    ))}
                  </motion.ul>
                )}
              </li>
            );
          })}
        </ul>
      </motion.div>
    </div>
  );
}

// Main Navbar Component
export default function Navbar() {
  return (
    <header className="h-16 fixed top-0 left-0 right-0 bg-white/5 backdrop-blur-lg border-b border-white/10 z-30 shadow-lg">
      <nav className="px-4 flex items-center justify-between w-full max-w-7xl mx-auto h-full">
        {/* Logo */}
        <div className="flex items-center gap-3 z-50">
          <h3 className="text-lg font-semibold text-white">ProductivityApp</h3>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden lg:flex items-center gap-2">
          {Menus.map((menu) => (
            <DesktopMenu menu={menu} key={menu.name} />
          ))}
        </ul>

        {/* Mobile Menu */}
        <MobileMenu Menus={Menus} />
      </nav>
    </header>
  );
}
