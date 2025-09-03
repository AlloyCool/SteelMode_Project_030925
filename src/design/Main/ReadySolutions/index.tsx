// import React from 'react';

// // style
// import './index.scss';

// // icons
// import { MdOutlineKeyboardDoubleArrowLeft } from 'react-icons/md';
// import { MdOutlineKeyboardDoubleArrowRight } from 'react-icons/md';
// import { IoIosCheckmarkCircle } from 'react-icons/io';

// // imgs
// import B1IMG1 from '../../../assets/bbqcomplex2/1619567272_4-p-na-uchastke-modulnie-barbekyu-4.jpg';
// import B1IMG2 from '../../../assets/bbqcomplex2/1619567306_2-p-na-uchastke-modulnie-barbekyu-2.jpg';
// import B1IMG3 from '../../../assets/bbqcomplex2/1619567317_6-p-na-uchastke-modulnie-barbekyu-6.jpg';
// import B1IMG4 from '../../../assets/bbqcomplex2/1619567332_47-p-na-uchastke-modulnie-barbekyu-47.jpg';

// import B2IMG1 from '../../../assets/bbqcomplex2/famillydinner/46c3865e926fcccb75c5b6239e8b4434.jpg';
// import B2IMG2 from '../../../assets/bbqcomplex2/famillydinner/c7227df9040cef3ba068a8a78de6176f.jpg';
// import B2IMG3 from '../../../assets/bbqcomplex2/famillydinner/istockphoto-1127170520-612x612.jpg';
// import B2IMG4 from '../../../assets/bbqcomplex2/famillydinner/istockphoto-1320053834-612x612.jpg';

// export default function ReadySolutions() {
//   return (
//     <div className='readysolutions_empty'>
//       <div className='readysolutions_content'>
//         <div className='readysolutions_container container-lg'>
//           <h1 id='h1_block'>
//             <span>Готовые </span>решения для вашего участка
//           </h1>
//           <div className='readysolutions_group'>
//             <div className='readysolutions_group-box_1'>
//               <div className='readysolutions_group-slider_1'>
//                 <img id='readysolutions_group_demo_img' src={B2IMG1} alt='' />
//                 <div className='readysolutions_group_img_slider_1'>
//                   <img
//                     id='readysolutions_group_slider_img'
//                     src={B2IMG2}
//                     alt=''
//                   />
//                   <img
//                     id='readysolutions_group_slider_img'
//                     src={B2IMG3}
//                     alt=''
//                   />
//                   <img
//                     id='readysolutions_group_slider_img'
//                     src={B2IMG4}
//                     alt=''
//                   />
//                 </div>
//               </div>
//               <div className='readysolutions_group-content'>
//                 <h4 id='readysolutions_h4'>
//                   <MdOutlineKeyboardDoubleArrowLeft id='readysolutions_arrows_icon' />
//                   Смейный ужин
//                   <MdOutlineKeyboardDoubleArrowRight id='readysolutions_arrows_icon' />
//                 </h4>
//                 <p id='readysolutions_p'>
//                   Идеальный барбекю-комплекс для душевных вечеров в кругу
//                   близких. Удобная рабочая зона, полноценный мангал, место под
//                   казан и отделение для дров — всё, что нужно для семейного
//                   отдыха. Компактный, но функциональный: легко разместится на
//                   дачном участке и станет центром притяжения для всей семьи.
//                 </p>
//                 <div className='readysolutions_group_list'>
//                   <div className='readysolutions_group_list-inside'>
//                     <IoIosCheckmarkCircle id='readysolutions_checkmark' />
//                     <p id='readysolutions_text_lists'>
//                       Комплекс открытого типа
//                     </p>
//                   </div>

//                   <div className='readysolutions_group_list-inside'>
//                     <IoIosCheckmarkCircle id='readysolutions_checkmark' />
//                     <p id='readysolutions_text_lists'>Ключевое приемущество</p>
//                   </div>

//                   <div className='readysolutions_group_list-inside'>
//                     <IoIosCheckmarkCircle id='readysolutions_checkmark' />
//                     <p id='readysolutions_text_lists'>Еще одно приемущество</p>
//                   </div>
//                 </div>

//                 <b id='readysolutions_price' className='readysolutions_group'>
//                   от 250.000 ₽
//                 </b>

//                 <button
//                   id='readysolutions_button'
//                   className='readysolutions_group_button'
//                 >
//                   Рассчитать стоимость
//                 </button>
//               </div>
//             </div>

//             <div className='readysolutions_group-box_1'>
//               <div className='readysolutions_group-slider_1'>
//                 <img id='readysolutions_group_demo_img' src={B1IMG1} alt='' />
//                 <div className='readysolutions_group_img_slider_1'>
//                   <img
//                     id='readysolutions_group_slider_img'
//                     src={B1IMG2}
//                     alt=''
//                   />
//                   <img
//                     id='readysolutions_group_slider_img'
//                     src={B1IMG3}
//                     alt=''
//                   />
//                   <img
//                     id='readysolutions_group_slider_img'
//                     src={B1IMG4}
//                     alt=''
//                   />
//                 </div>
//               </div>
//               <div className='readysolutions_group-content'>
//                 <h4 id='readysolutions_h4'>
//                   <MdOutlineKeyboardDoubleArrowLeft id='readysolutions_arrows_icon' />
//                   Тепло дома
//                   <MdOutlineKeyboardDoubleArrowRight id='readysolutions_arrows_icon' />
//                 </h4>
//                 <p id='readysolutions_p'>
//                   Создан для тех, кто ценит атмосферу загородного уюта и любит
//                   собирать родных за вкусным ужином на свежем воздухе. Массивная
//                   отделка, продуманная эргономика и классическая архитектура
//                   делают <b>Тепло дома</b> не просто местом для готовки, а
//                   настоящим сердцем участка.
//                 </p>
//                 <div className='readysolutions_group_list'>
//                   <div className='readysolutions_group_list-inside'>
//                     <IoIosCheckmarkCircle id='readysolutions_checkmark' />
//                     <p id='readysolutions_text_lists'>
//                       Комплекс открытого типа
//                     </p>
//                   </div>

//                   <div className='readysolutions_group_list-inside'>
//                     <IoIosCheckmarkCircle id='readysolutions_checkmark' />
//                     <p id='readysolutions_text_lists'>Ключевое приемущество</p>
//                   </div>

//                   <div className='readysolutions_group_list-inside'>
//                     <IoIosCheckmarkCircle id='readysolutions_checkmark' />
//                     <p id='readysolutions_text_lists'>Еще одно приемущество</p>
//                   </div>
//                 </div>

//                 <b id='readysolutions_price' className='readysolutions_group'>
//                   от 180.000 ₽
//                 </b>

//                 <button
//                   id='readysolutions_button'
//                   className='readysolutions_group_button'
//                 >
//                   Рассчитать стоимость
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

import React, { useState } from 'react';
import { useSpring, animated } from '@react-spring/web';

// style
import './index.scss';

// icons
import { MdOutlineKeyboardDoubleArrowLeft } from 'react-icons/md';
import { MdOutlineKeyboardDoubleArrowRight } from 'react-icons/md';
import { IoIosCheckmarkCircle } from 'react-icons/io';

// imgs
import B1IMG1 from '../../../assets/bbqcomplex2/1619567272_4-p-na-uchastke-modulnie-barbekyu-4.jpg';
import B1IMG2 from '../../../assets/bbqcomplex2/1619567306_2-p-na-uchastke-modulnie-barbekyu-2.jpg';
import B1IMG3 from '../../../assets/bbqcomplex2/1619567317_6-p-na-uchastke-modulnie-barbekyu-6.jpg';
import B1IMG4 from '../../../assets/bbqcomplex2/1619567332_47-p-na-uchastke-modulnie-barbekyu-47.jpg';

import B2IMG1 from '../../../assets/bbqcomplex2/famillydinner/46c3865e926fcccb75c5b6239e8b4434.jpg';
import B2IMG2 from '../../../assets/bbqcomplex2/famillydinner/c7227df9040cef3ba068a8a78de6176f.jpg';
import B2IMG3 from '../../../assets/bbqcomplex2/famillydinner/istockphoto-1127170520-612x612.jpg';
import B2IMG4 from '../../../assets/bbqcomplex2/famillydinner/istockphoto-1320053834-612x612.jpg';

function SliderGroup({ images, title, description, list, price }) {
  // Составляем массив изображений: [главное, миниатюры...]
  const [slide, setSlide] = useState(0);

  // Анимация появления для главного изображения
  const animation = useSpring({
    opacity: 1,
    from: { opacity: 0 },
    reset: true,
    config: { duration: 300 },
  });

  // Функции для перехода к предыдущему/следующему слайду
  const nextSlide = () => {
    setSlide((prevIndex) => (prevIndex + 1) % images.length);
  };

  const prevSlide = () => {
    setSlide((prevIndex) => (prevIndex - 1 + images.length) % images.length);
  };

  return (
    <div id='readysolutions_nav' className='readysolutions_group-box_1'>
      <div className='readysolutions_group-slider_1'>
        {/* Главное изображение с анимацией */}
        <animated.img
          style={animation}
          id='readysolutions_group_demo_img'
          src={images[slide]}
          alt=''
        />
        <div className='readysolutions_group_img_slider_1'>
          {images.slice(1).map((img, i) => (
            <img
              key={i}
              id='readysolutions_group_slider_img'
              src={img}
              alt=''
              className={slide === i + 1 ? 'active-thumbnail' : ''}
              onClick={() => setSlide(i + 1)}
            />
          ))}
        </div>
      </div>
      <div className='readysolutions_group-content'>
        <h4 id='readysolutions_h4'>
          <MdOutlineKeyboardDoubleArrowLeft
            id='readysolutions_arrows_icon'
            onClick={prevSlide}
          />
          {title}
          <MdOutlineKeyboardDoubleArrowRight
            id='readysolutions_arrows_icon'
            onClick={nextSlide}
          />
        </h4>
        <p id='readysolutions_p'>{description}</p>
        <div className='readysolutions_group_list'>
          {list.map((item, index) => (
            <div key={index} className='readysolutions_group_list-inside'>
              <IoIosCheckmarkCircle id='readysolutions_checkmark' />
              <p id='readysolutions_text_lists'>{item}</p>
            </div>
          ))}
        </div>
        <b id='readysolutions_price' className='readysolutions_group'>
          {price}
        </b>
        <a
          href='https://web.telegram.org/k/'
          target='_blank'
          rel='noopener noreferrer'
          id='readysolutions_button'
          className='readysolutions_group_button'
        >
          Рассчитать стоимость
        </a>
      </div>
    </div>
  );
}

export default function ReadySolutions() {
  // Для каждой группы формируем массивы: первым элементом идёт большое изображение, далее миниатюры
  const sliderGroup1Images = [B2IMG1, B2IMG2, B2IMG3, B2IMG4];
  const sliderGroup2Images = [B1IMG1, B1IMG2, B1IMG3, B1IMG4];

  return (
    <div className='readysolutions_empty'>
      <div className='readysolutions_content'>
        <div className='readysolutions_container container-lg'>
          <h1 id='h1_block'>
            <span>Готовые </span>решения для вашего участка
          </h1>
          <div className='readysolutions_group'>
            <SliderGroup
              images={sliderGroup1Images}
              title='Смейный ужин'
              description='Идеальный барбекю-комплекс для душевных вечеров в кругу близких. Удобная рабочая зона, полноценный мангал, место под казан и отделение для дров — всё, что нужно для семейного отдыха. Компактный, но функциональный: легко разместится на дачном участке и станет центром притяжения для всей семьи.'
              list={[
                'Комплекс открытого типа',
                'Ключевое приемущество',
                'Еще одно приемущество',
              ]}
              price='от 250.000 ₽'
            />
            <SliderGroup
              images={sliderGroup2Images}
              title='Тепло дома'
              description='Создан для тех, кто ценит атмосферу загородного уюта и любит собирать родных за вкусным ужином на свежем воздухе. Массивная отделка, продуманная эргономика и классическая архитектура делают Тепло дома не просто местом для готовки, а настоящим сердцем участка.'
              list={[
                'Комплекс открытого типа',
                'Ключевое приемущество',
                'Еще одно приемущество',
              ]}
              price='от 180.000 ₽'
            />
          </div>
        </div>
      </div>
    </div>
  );
}
