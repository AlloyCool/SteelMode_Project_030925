// import React from 'react';

// import './index.scss';

// import IMG1 from '../../../assets/grill/решетка.png';
// import IMG2 from '../../../assets/grill/крышка полная.png';
// import IMG4 from '../../../assets/grill/Layer 6.png';
// import IMG5 from '../../../assets/grill/жарочная поверхность.png';
// import IMG6 from '../../../assets/grill/Layer 8.png';
// import IMG7 from '../../../assets/grill/чаша конус.png';
// import IMG8 from '../../../assets/grill/bottom.png';
// import IMG9 from '../../../assets/grill/камень.png';
// import GrillAnatomy from '../../../components/common/GrillAnatomy';

// export default function AnatomiyaGrilya() {
//   return (
//     <div className='anatomiyaGrilya_empty'>
//       <div className='anatomiyaGrilya_content'>
//         <div className='anatomiyaGrilya_container container-lg'>
//           <h1 id='h1_block'>
//             Анатомия идеального <br /> <span>гриля</span>
//           </h1>
//           <div className='anatomiyaGrilya_group'>
//             <GrillAnatomy />
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// // }

// import React, { useState } from 'react';
// import './index.scss';
// import GrillAnatomy from '../../../components/common/GrillAnatomy';

// function GrillItem({ title, description }) {
//   const [open, setOpen] = useState(false);

//   return (
//     <div className='grill_item'>
//       <div className='grill_item_header' onClick={() => setOpen(!open)}>
//         <h2 className='grill_question'>{title}</h2>
//         <span className='grill_icon'>{open ? '-' : '+'}</span>
//       </div>
//       <div className={`grill_item_body ${open ? 'open' : ''}`}>
//         <p className='grill_answer'>{description}</p>
//       </div>
//     </div>
//   );
// }

// export default function AnatomiyaGrilya() {
//   return (
//     <div className='anatomiyaGrilya_empty'>
//       <div className='anatomiyaGrilya_content'>
//         <div className='anatomiyaGrilya_container container-lg'>
//           <h1 id='h1_block'>
//             <span>Анатомия </span>идеального гриля
//           </h1>
//           <div className='anatomiyaGrilya_group'>
//             <GrillAnatomy />
//             <div className='anatomiyaGrilya_faq'>
//               <GrillItem
//                 title='1. Гриль-Решетка / Подставка под шампура'
//                 description='Детальное описание для данного элемента. Здесь можно указать особенности конструкции, материалы изготовления и преимущества использования данной решетки для шампуров.'
//               />

//               <GrillItem
//                 title='1. Гриль-Решетка / Подставка под шампура'
//                 description='Детальное описание для данного элемента. Здесь можно указать особенности конструкции, материалы изготовления и преимущества использования данной решетки для шампуров.'
//               />

//               <GrillItem
//                 title='1. Гриль-Решетка / Подставка под шампура'
//                 description='Детальное описание для данного элемента. Здесь можно указать особенности конструкции, материалы изготовления и преимущества использования данной решетки для шампуров.'
//               />

//               <GrillItem
//                 title='1. Гриль-Решетка / Подставка под шампура'
//                 description='Детальное описание для данного элемента. Здесь можно указать особенности конструкции, материалы изготовления и преимущества использования данной решетки для шампуров.'
//               />

//               <GrillItem
//                 title='1. Гриль-Решетка / Подставка под шампура'
//                 description='Детальное описание для данного элемента. Здесь можно указать особенности конструкции, материалы изготовления и преимущества использования данной решетки для шампуров.'
//               />

//               <GrillItem
//                 title='1. Гриль-Решетка / Подставка под шампура'
//                 description='Детальное описание для данного элемента. Здесь можно указать особенности конструкции, материалы изготовления и преимущества использования данной решетки для шампуров.'
//               />

//               <GrillItem
//                 title='1. Гриль-Решетка / Подставка под шампура'
//                 description='Детальное описание для данного элемента. Здесь можно указать особенности конструкции, материалы изготовления и преимущества использования данной решетки для шампуров.'
//               />

//               <GrillItem
//                 title='1. Гриль-Решетка / Подставка под шампура'
//                 description='Детальное описание для данного элемента. Здесь можно указать особенности конструкции, материалы изготовления и преимущества использования данной решетки для шампуров.'
//               />

//               <GrillItem
//                 title='1. Гриль-Решетка / Подставка под шампура'
//                 description='Детальное описание для данного элемента. Здесь можно указать особенности конструкции, материалы изготовления и преимущества использования данной решетки для шампуров.'
//               />

//               <GrillItem
//                 title='1. Гриль-Решетка / Подставка под шампура'
//                 description='Детальное описание для данного элемента. Здесь можно указать особенности конструкции, материалы изготовления и преимущества использования данной решетки для шампуров.'
//               />
//             </div>
//             {/* При необходимости добавьте другие GrillItem */}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

import React, { useState } from 'react';
import './index.scss';
import GrillAnatomy from '../../../components/common/GrillAnatomy';

function GrillItem({ title, description, active }) {
  const [open, setOpen] = useState(false);

  return (
    <div className={`grill_item ${active ? 'active' : ''}`}>
      <div className='grill_item_header' onClick={() => setOpen(!open)}>
        <h2 className='grill_question'>{title}</h2>
        <span className='grill_icon'>{open ? '-' : '+'}</span>
      </div>
      <div className={`grill_item_body ${open ? 'open' : ''}`}>
        <p className='grill_answer'>{description}</p>
      </div>
    </div>
  );
}

export default function AnatomiyaGrilya() {
  // activeIndex – индекс изображения, над которым находится курсор (null если ни одно не активно)
  const [activeIndex, setActiveIndex] = useState(null);

  // Данные FAQ элементов в порядке, соответствующем порядку картинок
  const grillItemsData = [
    {
      title: '1. Гриль-Решетка / Подставка под шампура',
      description:
        'Проектирована для оптимальной поддержки шампуров, эта решетка обеспечивает равномерное распределение жара и повышает надёжность конструкции. Идеальное сочетание прочных материалов и эргономичного дизайна гарантирует, что каждый ингредиент получит именно ту прожарку, которая сделает блюдо незабываемым.',
    },
    {
      title: '2. Крышка гриля',
      description:
        'Специально разработанная крышка гриля не только сохраняет тепло, но и создает равномерную циркуляцию воздуха. Ее эргономичная форма помогает закрыть все важные участки, способствуя томлению и насыщению блюд естественными ароматами.',
    },
    {
      title: '3. Элемент конструкции',
      description:
        'Основной структурный элемент, объединяющий все составляющие гриля, выполнен из высокопрочных материалов. Он обеспечивает стабильность всей конструкции и способствует эффективному распределению тепла, что критически важно для равномерной готовки.',
    },
    {
      title: '4. Жарочная поверхность',
      description:
        'Жарочная поверхность – сердце гриля. Уникальное покрытие и специальная текстура позволяют достичь идеального эффекта карамелизации, одновременно обеспечивая равномерное распределение температуры для подчеркивания натурального вкуса продуктов.',
    },
    {
      title: '5. Дополнительный элемент',
      description:
        'Этот универсальный модуль расширяет функциональные возможности гриля, предоставляя дополнительное рабочее пространство. Он идеально интегрируется в общую систему, делая процесс приготовления более комфортным и гибким.',
    },
    {
      title: '6. Чаша конус',
      description:
        'Чаша-конус сконцентрирует тепло, создавая оптимальные условия для жарки. Благодаря продуманной конструкции и использованию современного утеплителя, она обеспечивает быстрый нагрев и равномерное распределение температуры, что особенно важно при приготовлении деликатных блюд.',
    },
    {
      title: '7. Нижняя часть гриля',
      description:
        'Нижняя часть гриля – опора всей конструкции, выполненная из термостойких материалов. Она эффективно отводит избыточное тепло, обеспечивая стабильность и долговечность устройства даже при самых интенсивных режимах готовки.',
    },
    {
      title: '8. Камень гриля',
      description:
        'Специально подобранный камень для гриля аккумулирует и равномерно распределяет тепло, что позволяет достичь оптимального баланса между прожаркой и томлением. Благодаря этому, каждое блюдо приобретает неповторимый вкус и аромат, подчеркивая мастерство приготовления.',
    },
  ];

  return (
    <div className='anatomiyaGrilya_empty'>
      <div className='anatomiyaGrilya_content'>
        <div className='anatomiyaGrilya_container container-lg'>
          <h1 id='h1_block'>
            <span>Анатомия </span>идеального гриля
          </h1>
          <div className='anatomiyaGrilya_group'>
            {/* Левая колонка — изображение гриля с обработчиками наведения */}
            <GrillAnatomy onHover={setActiveIndex} />
            {/* Правая колонка — FAQ элементы */}
            <div className='anatomiyaGrilya_faq'>
              {grillItemsData.map((item, index) => (
                <GrillItem
                  key={index}
                  title={item.title}
                  description={item.description}
                  active={activeIndex === index}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
