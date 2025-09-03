import React from 'react';

// imgs
import IMG from '../../../../assets/images/backgrounds/banner.jpg';
import { FaFire } from 'react-icons/fa';

// styles
import './index.scss';

export default function HeaderBanner() {
  return (
    <div className='headerbanner_content'>
      <div className='headerbanner_group'>
        <h1>
          Создайте идеальное пространство для отдыха с семьей и друзьями !
        </h1>
        <p>Модульные барбекю комплексы для загородного дома и дачи</p>
        <a
          target='_blank'
          rel='noopener noreferrer'
          href='https://web.telegram.org/'
        >
          <FaFire id='headerbanner_group_icons' />
          Рассчитать стоимость
        </a>
      </div>
    </div>
  );
}
