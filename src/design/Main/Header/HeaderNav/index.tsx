import React from 'react';

import LOGO_IMG from '../../../../assets/images/logos/main_logo.png';

// styles
import './index.scss';

export default function HeaderNav() {
  return (
    <div className='headernav_content'>
      <a id='a_base' href='#readysolutions_nav'>
        Готовые решения
      </a>
      <a id='a_base' href='#modules'>
        Модули
      </a>
      <a id='a_base' href='#production'>
        Производство
      </a>
      <a id='a_base' href='#reviews'>
        Отзывы
      </a>
    </div>
  );
}
