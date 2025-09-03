import React from 'react';

// styles
import './index.scss';

import { IoIosArrowForward } from 'react-icons/io';

// imgs
import IMG1 from '../../../assets/fast/39904b6a3d9d56d88628df21899a6199.jpg';
import IMG2 from '../../../assets/fast/banner-slajder-lyuks.jpg';
import IMG3 from '../../../assets/fast/fdhgej-min.jpg';

import LOADER from '../../../assets/ui/loader.png';
import ARROW from '../../../assets/ui/next.png';

export default function FastPriceEstimator() {
  return (
    <div className='fastpriceEstimator_empty'>
      <div className='fastpriceEstimator_content'>
        <div className='fastpriceEstimator_content container-lg'>
          <h1 id='h1_block'>
            Рассчитайте стоимость комплекса <span>за 1 минуту</span>
          </h1>
          <div className='fastpriceEstimator_inner'>
            <h2>Где хотите разместить комплекс?</h2>
            <div className='fastpriceEstimator_inner_group'>
              <div className='fastpriceEstimator_complex_1'>
                <img src={IMG1} alt='' />
                <p>Открытая беседка</p>
              </div>

              <div className='fastpriceEstimator_complex_1'>
                <img src={IMG2} alt='' />
                <p>Закрытая беседка</p>
              </div>

              <div className='fastpriceEstimator_complex_1'>
                <img src={IMG3} alt='' />
                <p>На улице</p>
              </div>
            </div>

            <div className='fastpriceEstimator_group_two_bottom'>
              <div className='fastpriceEstimator_progressBar'>
                <img src={LOADER} alt='' />
                <h3>Вопрос</h3>
                <div className='fastpriceEstimator_progressBar_group'>
                  <p>1</p>
                  <p>из</p>
                  <p>5</p>
                </div>
              </div>
              <div className='fastpriceEstimator_buttons'>
                <button className='fastpriceEstimator_btn_prev'>
                  <IoIosArrowForward />
                </button>
                <button className='fastpriceEstimator_btn_next'>
                  Далее <IoIosArrowForward />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
