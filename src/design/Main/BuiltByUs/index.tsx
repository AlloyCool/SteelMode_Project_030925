import React, { useState } from 'react';
import { useSpring, animated } from '@react-spring/web';
import './index.scss';

import BIMG from '../../../assets/production/sushka.jpg';

import MIMG1 from '../../../assets/production/kak_varit_svarochnym_apparatom_01.jpg';
import MIMG2 from '../../../assets/production/luchshie-sklady-otvetstvennogo-hraneniya-v-moskve-1.jpg';
import MIMG3 from '../../../assets/production/osnovy-staleplavilnogo-proizvodstva-405_o.jpg';
import MIMG4 from '../../../assets/production/povyshenie-kachestva-stali-411_o.jpg';
import MIMG5 from '../../../assets/production/sklad2jpg.jpg';
import MIMG6 from '../../../assets/production/stroitelstvo_skladov_klassa_aa.jpg';

export default function BuiltByUs() {
  const images = [BIMG, MIMG1, MIMG2, MIMG3, MIMG4, MIMG5, MIMG6]; // 7 изображений
  const [activeImg, setActiveImg] = useState(0);
  const [showMore, setShowMore] = useState(false);

  // Настраиваем анимацию для плавной смены изображения (например, fade)
  const animationProps = useSpring({
    opacity: 1,
    from: { opacity: 0 },
    reset: true,
    // При смене activeImg будет запускаться перерисовка с анимацией
    // Можно подстроить скорость через config, если нужно
  });

  return (
    <div id='production' className='builtbyUs_empty'>
      <div className='builtbyUs_content'>
        <div className='builtbyUs_container container-lg'>
          <div className='builtbyUs_headers'>
            <h1 id='h1_block'>
              Производим сами <br /> <span> - отвечаем за качество</span>
            </h1>
            <small id='builtbyUs_top_small'>
              Следим за качеством и сроками на каждом этапе, используем только
              лучшие материалы
            </small>
          </div>

          <main className='builtbyUs_group'>
            {/* Основной баннер с анимацией */}
            <animated.img
              id='builtbyUs_demo_img'
              style={animationProps}
              src={images[activeImg]}
              alt='Banner'
            />

            {/* Слайдер с миниатюрами */}
            <div className='builtbyUs_group-sliders'>
              {!showMore ? (
                <>
                  {images.slice(0, 5).map((img, idx) => (
                    <img
                      key={idx}
                      id='builtbyUs_small_img'
                      src={img}
                      alt=''
                      onClick={() => setActiveImg(idx)}
                      style={{
                        boxShadow:
                          activeImg === idx
                            ? '0 4px 10px rgba(0, 0, 0, 0.2)'
                            : 'none',
                        transition: 'box-shadow 0.3s ease',
                      }}
                    />
                  ))}
                  {images.length > 5 && (
                    <div
                      className='more-thumbs'
                      onClick={() => setShowMore(true)}
                      style={{
                        width: '220px',
                        height: '221px',
                        borderRadius: '16px',
                        background: '#EEF0F0',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                      }}
                    >
                      +{images.length - 5}
                    </div>
                  )}
                </>
              ) : (
                images.map((img, idx) => (
                  <img
                    key={idx}
                    id='builtbyUs_small_img'
                    src={img}
                    alt=''
                    onClick={() => setActiveImg(idx)}
                    style={{
                      boxShadow:
                        activeImg === idx
                          ? '0 4px 10px rgba(0, 0, 0, 0.2)'
                          : 'none',
                      transition: 'box-shadow 0.3s ease',
                    }}
                  />
                ))
              )}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
