import React from 'react';
import { FaTelegramPlane } from 'react-icons/fa';
import { IoLogoWhatsapp } from 'react-icons/io';
import { FaPhoneAlt } from 'react-icons/fa';

// styles
import './index.scss';

export default function HeaderInfo() {
  return (
    <div className='headerinfo_content'>
      <a id='button_link' href='tel:+79909999999' className='headerinfo_phone'>
        <FaPhoneAlt id='headerinfo_icon' />
        +7 (990) 999-99-99
      </a>
      <a
        target='_blank'
        rel='noopener noreferrer'
        href='https://t.me/yourTelegram'
        className='headerinfo_link'
      >
        <FaTelegramPlane id='headerinfo_icons' />
      </a>
      <a
        target='_blank'
        rel='noopener noreferrer'
        href='https://www.whatsapp.com/?lang=ru_RU'
        className='headerinfo_link'
      >
        <IoLogoWhatsapp id='headerinfo_icons' />
      </a>
    </div>
  );
}
