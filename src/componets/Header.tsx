import { useState } from "react";

const menus = [
  {
    key: "movies",
    label: "영화",
    sub: [
      { key: "home", label: "영화 홈" },
      { key: "now-playing", label: "현재 상영작" },
      { key: "coming-soon", label: "상영 예정작" },
      { key: "mega-only", label: "MEGA ONLY" },
      { key: "mega-society", label: "메가 소사이어티" },
    ],
  },
  {
    key: "booking",
    label: "예매",
    sub: [
      { key: "quick", label: "빠른예매" },
      { key: "timetable", label: "상영시간표" },
      { key: "boutique-private", label: "더 부티크 프라이빗 예매" },
    ],
  },
  {
    key: "theaters",
    label: "극장",
    sub: [
      { key: "all", label: "전체극장" },
      { key: "special", label: "특별관" },
    ],
  },
  {
    key: "events",
    label: "이벤트",
    sub: [
      { key: "ongoing", label: "진행중 이벤트" },
      { key: "past", label: "지난 이벤트" },
      { key: "winners", label: "당첨자발표" },
    ],
  },
  {
    key: "store",
    label: "스토어",
  },
  {
    key: "benefit",
    label: "혜택",
    sub: [{ key: "membership", label: "메가박스 멤버쉽" }],
  },
];
const Header = () => {
  const [activeMenu, setActiveMenu] = useState(false);
  return (
    <header>
      <div className="header-wrap">
        <ul className="main-menu">
          {menus.map((menu) => (
            <li
              key={menu.key}
              onMouseEnter={() => menu.sub && setActiveMenu(menu.key)}
              onMouseLeave={() => menu.sub && setActiveMenu(null)}
            ></li>
          ))}
        </ul>
      </div>
    </header>
  );
};

export default Header;
