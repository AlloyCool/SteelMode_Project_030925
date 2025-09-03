// import React from 'react';

// import './index.css';

// import IMG1 from '../../../assets/grill/решетка.png';
// import IMG2 from '../../../assets/grill/крышка полная.png';
// import IMG4 from '../../../assets/grill/Layer 6.png';
// import IMG5 from '../../../assets/grill/жарочная поверхность.png';
// import IMG6 from '../../../assets/grill/Layer 8.png';
// import IMG7 from '../../../assets/grill/чаша конус.png';
// import IMG8 from '../../../assets/grill/bottom.png';
// import IMG9 from '../../../assets/grill/камень.png';

// export default function GrillAnatomy() {
//   return (
//     <div className='grill_content'>
//       <div className='grill_img_1'>
//         <img src={IMG1} alt='' />
//       </div>

//       <div className='grill_img_2'>
//         <img src={IMG2} alt='' />
//       </div>

//       <div className='grill_img_3'>
//         <img src={IMG4} alt='' />
//       </div>

//       <div className='grill_img_4'>
//         <img src={IMG5} alt='' />
//       </div>

//       <div className='grill_img_5'>
//         <img src={IMG6} alt='' />
//       </div>

//       <div className='grill_img_6'>
//         <img src={IMG7} alt='' />
//       </div>

//       <div className='grill_img_7'>
//         <img src={IMG8} alt='' />
//       </div>

//       <div className='grill_9'>
//         <img src={IMG9} alt='' />
//       </div>
//     </div>
//   );
// }

import React from 'react';
import './index.css';

import IMG1 from '../../../assets/grill/решетка.png';
import IMG2 from '../../../assets/grill/крышка полная.png';
import IMG4 from '../../../assets/grill/Layer 6.png';
import IMG5 from '../../../assets/grill/жарочная поверхность.png';
import IMG6 from '../../../assets/grill/Layer 8.png';
import IMG7 from '../../../assets/grill/чаша конус.png';
import IMG8 from '../../../assets/grill/bottom.png';
import IMG9 from '../../../assets/grill/камень.png';

export default function GrillAnatomy({ onHover }) {
  return (
    <div className='grill_content'>
      <div
        className='grill_img_1'
        onMouseEnter={() => onHover(0)}
        onMouseLeave={() => onHover(null)}
      >
        <img src={IMG1} alt='Гриль-решетка' />
      </div>

      <div
        className='grill_img_2'
        onMouseEnter={() => onHover(1)}
        onMouseLeave={() => onHover(null)}
      >
        <img src={IMG2} alt='Крышка гриля' />
      </div>

      <div
        className='grill_img_3'
        onMouseEnter={() => onHover(2)}
        onMouseLeave={() => onHover(null)}
      >
        <img src={IMG4} alt='Элемент конструкции' />
      </div>

      <div
        className='grill_img_4'
        onMouseEnter={() => onHover(3)}
        onMouseLeave={() => onHover(null)}
      >
        <img src={IMG5} alt='Жарочная поверхность' />
      </div>

      <div
        className='grill_img_5'
        onMouseEnter={() => onHover(4)}
        onMouseLeave={() => onHover(null)}
      >
        <img src={IMG6} alt='Дополнительный элемент' />
      </div>

      <div
        className='grill_img_6'
        onMouseEnter={() => onHover(5)}
        onMouseLeave={() => onHover(null)}
      >
        <img src={IMG7} alt='Чаша конус' />
      </div>

      <div
        className='grill_img_7'
        onMouseEnter={() => onHover(6)}
        onMouseLeave={() => onHover(null)}
      >
        <img src={IMG8} alt='Нижняя часть гриля' />
      </div>

      <div
        className='grill_img_8'
        onMouseEnter={() => onHover(7)}
        onMouseLeave={() => onHover(null)}
      >
        <img src={IMG9} alt='Камень гриля' />
      </div>
    </div>
  );
}
