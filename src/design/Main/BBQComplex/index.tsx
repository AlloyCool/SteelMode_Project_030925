import React from 'react';

import './index.scss';

// imgs
import BIMG1 from '../../../assets/bbqcomplex/big_bbq_1.png';
import BIMG2 from '../../../assets/bbqcomplex/big_bbq_2.png';
import BIMG3 from '../../../assets/bbqcomplex/big_bbq_3.png';

import SIMG1 from '../../../assets/bbqcomplex/min_bbq_1.png';
import SIMG2 from '../../../assets/bbqcomplex/min_bbq_2.png';
import SIMG3 from '../../../assets/bbqcomplex/min_bbq_3.png';

export default function BBQComplex() {
  return (
    <div id='modules' className='bbqComplex_empty'>
      <div className='bbqComplex_content'>
        <div className='bbqComplex_container container-lg'>
          <h1 id='h1_block'>
            Собери свой
            <span> идеальный </span>комплекс
          </h1>

          <div className='bbqComplex_group'>
            <div className='bbqComplex_group_list_big'>
              <div className='bbqComplex_group_card_big'>
                <img id='bbqComplex_big_img' src={BIMG1} alt='' />
                <div className='bbqComplex_group_card_content'>
                  <h5 id='bbqComplex_h5'>Песь барбекю Сибирь</h5>
                  <p id='bbqComplex_p'>Металл, Натуральный камень</p>
                  <span id='bbqComplex_span'>840x575x2250</span>
                </div>
              </div>

              <div className='bbqComplex_group_card_big'>
                <img id='bbqComplex_big_img' src={BIMG2} alt='' />
                <div className='bbqComplex_group_card_content'>
                  <h5 id='bbqComplex_h5'>Песь барбекю Сибирь</h5>
                  <p id='bbqComplex_p'>Металл, Натуральный камень</p>
                  <span id='bbqComplex_span'>840x575x2250</span>
                </div>
              </div>

              <div className='bbqComplex_group_card_big'>
                <img id='bbqComplex_big_img' src={BIMG3} alt='' />
                <div className='bbqComplex_group_card_content'>
                  <h5 id='bbqComplex_h5'>Песь барбекю Сибирь</h5>
                  <p id='bbqComplex_p'>Металл, Натуральный камень</p>
                  <span id='bbqComplex_span'>840x575x2250</span>
                </div>
              </div>
            </div>

            <div className='bbqComplex_group_list_small'>
              <div className='bbqComplex_group_card_small'>
                <img id='bbqComplex_small_img' src={SIMG1} alt='' />
                <div className='bbqComplex_group_card_content'>
                  <h5 id='bbqComplex_h5'>Стол, Натуральный камень</h5>
                  <p id='bbqComplex_p'>Металл, Натуральный камень</p>
                  <span id='bbqComplex_span'>840x515x740</span>
                </div>
              </div>

              <div className='bbqComplex_group_card_small'>
                <img id='bbqComplex_small_img' src={SIMG2} alt='' />
                <div className='bbqComplex_group_card_content'>
                  <h5 id='bbqComplex_h5'>Стол, Натуральный камень</h5>
                  <p id='bbqComplex_p'>Металл, Натуральный камень</p>
                  <span id='bbqComplex_span'>840x515x740</span>
                </div>
              </div>

              <div className='bbqComplex_group_card_small'>
                <img id='bbqComplex_small_img' src={SIMG3} alt='' />
                <div className='bbqComplex_group_card_content'>
                  <h5 id='bbqComplex_h5'>Стол, Натуральный камень</h5>
                  <p id='bbqComplex_p'>Металл, Натуральный камень</p>
                  <span id='bbqComplex_span'>840x515x740</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
