import React from 'react';

import { FaTelegram } from 'react-icons/fa';
import { FaWhatsapp } from 'react-icons/fa';
import { FaLongArrowAltRight } from 'react-icons/fa';

import IMGLOGO from '../../../assets/images/logos/main_logo.png';

import './index.scss';

export default function Footer() {
  return (
    <div className='footer_empty'>
      <div className='footer_content'>
        <div className='footer_container container-lg'>
          <div className='footer_top'>
            <div className='footer_top_logo'>
              <img src={IMGLOGO} alt='' />
              <p>SteelMod</p>
            </div>
            <div className='footer_group'>
              <div className='footer_top_info'>
                <a href=''>8 (990) 999-99-99</a>
              </div>
              <div className='footer_top_media'>
                <a
                  target='_blank'
                  rel='noopener noreferrer'
                  id='footer_top_media_icons'
                  href='https://web.telegram.org/'
                >
                  <FaTelegram id='footer_top_media_icons_inner' />
                </a>
                <a
                  target='_blank'
                  rel='noopener noreferrer'
                  id='footer_top_media_icons'
                  href='https://www.whatsapp.com/?lang=ru_RU'
                >
                  <FaWhatsapp id='footer_top_media_icons_inner' />
                </a>
              </div>
            </div>
            <div className='footer_top_discuss'>
              <a
                target='_blank'
                rel='noopener noreferrer'
                href='https://web.telegram.org/'
              >
                <FaLongArrowAltRight id='footer_top_discuss_inner' />
                Обсудить проект
              </a>
            </div>
          </div>

          <div className='footer_bottom'>
            <small>@ 2025 Все права защищены</small>
            <small>
              Информация размещенная на сайте не я вляется публичной аффертой
            </small>
            <small>Политика конфиденциальности</small>
          </div>
        </div>
      </div>
    </div>
  );
}
