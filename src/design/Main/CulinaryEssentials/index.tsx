import React from 'react';

// imgs icons
import ICONS1 from '../../../assets/images/icons/Layer 1.png';
import ICONS2 from '../../../assets/images/icons/Layer 2.png';
import ICONS3 from '../../../assets/images/icons/Layer 3.png';
import ICONS4 from '../../../assets/images/icons/Layer 4.png';
import ICONS5 from '../../../assets/images/icons/Layer 5.png';
import ICONS6 from '../../../assets/images/icons/Layer 6.png';
import ICONS7 from '../../../assets/images/icons/Layer 7.png';

import IMG1 from '../../../assets/images/backgrounds/Модерн Бокс низкий.jpg';
import IMG2 from '../../../assets/images/backgrounds/background_1.png';
import IMG3 from '../../../assets/images/backgrounds/lists.jpg';
import IMG4 from '../../../assets/images/backgrounds/Maxime2-oven-feature.jpg';
import IMG5 from '../../../assets/images/backgrounds/banner-slajder-lyuks.jpg';
import IMG6 from '../../../assets/images/backgrounds/street.jpg';

// styles
import './index.scss';

export default function CulinaryEssentials() {
  return (
    <div className='culinaryEssentials_empty'>
      <div className='culinaryEssentials_content'>
        <div className='culinaryEssentials_container container-lg'>
          <h1 id='h1_block'>
            Все для кулинарии <span>на свежем воздухе</span>
          </h1>

          <div className='culinaryEssentials_row_1'>
            <img className='culinaryEssentials_row_1-img_1' src={IMG2} alt='' />
            <img className='culinaryEssentials_row_1-img_2' src={IMG1} alt='' />
            <div className='culinaryEssentials_row_box'>
              <img
                className='culinaryEssentials_row_1-icon'
                src={ICONS1}
                alt=''
              />
              <div className='culinaryEssentials_row_1_inner_box'>
                <h4 id='culinary_h4'>Полноценная уличная кухня</h4>
                <p id='culinary_text_p'>
                  Выдвижные ящики, удобные зоны хранения, эргономичные рабочие
                  поверхности. Удобство и функциональность, недоступные бетонным
                  и кирпичным аналогам
                </p>
              </div>
            </div>
          </div>

          <div className='culinaryEssentials_row_2'>
            <img className='culinaryEssentials_row_2-img_1' src={IMG3} alt='' />
            <div className='culinaryEssentials_row_2_box_1'>
              <img
                id='culinaryEssentials_icons'
                className=''
                src={ICONS3}
                alt=''
              />
              <h4 id='culinary_h4'>Легкость и мобильность</h4>
              <p id='culinary_text_p'>
                Вес значительно ниже бетонных и кирпичных барбекю - легко
                устанавливать в любом месте без фундамента и спецтехники
              </p>
            </div>
            <div className='culinaryEssentials_row_2_box_2'>
              <img id='culinaryEssentials_icons' src={ICONS2} alt='' />
              <h4 id='culinary_h4'>Уснановка за 2 часа</h4>
              <p id='culinary_text_p'>
                Простая сборка по инструкции без грязи и специальных навыков
              </p>
            </div>
          </div>

          <div className='culinaryEssentials_row_3'>
            <img className='culinaryEssentials_row_3-img_1' src={IMG4} alt='' />
            <div className='culinaryEssentials_row_box'>
              <img id='culinaryEssentials_icons' src={ICONS5} alt='' />
              <h4 id='culinary_h4'>
                Современный дизайн, подходящий любому участку
              </h4>
              <p id='culinary_text_p'>
                Гармоничное сочетание металла и натурального дерева впишется в
                любой фрхитектурный стиль
              </p>
            </div>
            <img className='culinaryEssentials_row_3-img_2' src={IMG5} alt='' />
          </div>

          <div className='culinaryEssentials_row_4'>
            <img className='culinaryEssentials_row_4-img_1' src={IMG6} alt='' />
            <div className='culinaryEssentials_row_4_box_1'>
              <img id='culinaryEssentials_icons' src={ICONS6} alt='' />
              <h4 id='culinary_h4'>Устойчивость к погоде и долговечность</h4>
              <p id='culinary_text_p'>
                Экологичное защитное покрытие всех материалов от дождя, снега и
                солнца
              </p>
            </div>
            <div className='culinaryEssentials_row_4_box_2'>
              <img id='culinaryEssentials_icons' src={ICONS7} alt='' />
              <h4 id='culinary_h4'>Бесплатная доставка по РФ</h4>
              <p id='culinary_text_p'>Без дополнительных условий и переплат</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
