import React from 'react';

import LOGO_IMG from '../../../../assets/images/logos/main_logo.png';

// styles
import './index.scss';

export default function HeaderLogo() {
  return (
    <div className='headerlogo_content'>
      <img src={LOGO_IMG} alt='' />
      <a id='a_base' href='#'>
        SteelMod
      </a>
    </div>
  );
}
