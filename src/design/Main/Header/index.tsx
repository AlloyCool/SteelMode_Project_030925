// import React from 'react';
// import HeaderLogo from './HeaderLogo';
// import HeaderInfo from './HeaderInfo';
// import HeaderNav from './HeaderNav';
// import HeaderBanner from './HeaderBanner';

// // styles
// import './index.scss';

// export default function Header() {
//   return (
//     <div className='header_empty'>
//       <div className='header_container '>
//         <div className='header_content  '>
//           <div className='header_group_top'>
//             <HeaderLogo />
//             <HeaderNav />
//             <HeaderInfo />
//           </div>
//         </div>
//         <HeaderBanner />
//       </div>
//     </div>
//   );
// }

import React, { useState, useEffect, useRef } from 'react';
import HeaderLogo from './HeaderLogo';
import HeaderInfo from './HeaderInfo';
import HeaderNav from './HeaderNav';
import HeaderBanner from './HeaderBanner';
import './index.scss';

export default function Header() {
  // По умолчанию, когда страница загрузилась (находясь в header), показываем его.
  const [showHeader, setShowHeader] = useState(true);
  const prevScrollY = useRef(window.scrollY);
  const headerThreshold = 1080; // Пороговый уровень (высота баннера)

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Пока мы находимся в пределах header (баннера), всегда показываем меню:
      if (currentScrollY < headerThreshold) {
        setShowHeader(true);
      } else {
        // За пределами header:
        // Если скроллим вниз (текущее положение больше предыдущего на более чем 5px) – скрываем header.
        if (currentScrollY > prevScrollY.current + 5) {
          setShowHeader(false);
        }
        // Если скроллим вверх (текущее положение меньше предыдущего на более чем 5px) – показываем header.
        else if (currentScrollY < prevScrollY.current - 5) {
          setShowHeader(true);
        }
      }
      prevScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className='header_empty'>
      <HeaderBanner />
      <div className={`header_group_top ${showHeader ? 'visible' : ''}`}>
        <HeaderLogo />
        <HeaderNav />
        <HeaderInfo />
      </div>
    </div>
  );
}
