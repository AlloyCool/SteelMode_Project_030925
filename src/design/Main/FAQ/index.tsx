// import React from 'react';

// export default function FAQ() {
//   return (
//     <div className='faq_empty'>
//       <div className='faq_content'>
//         <div className='faq_container container-lg'>
//           <h1 id='h1_block'>
//             Часто задаваемые <span>вопросы</span>
//           </h1>
//           <div className='faq_group'>
//             <div className=''></div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

import React, { useState } from 'react';

import './index.scss';

function FAQItem({ question, answer }) {
  const [open, setOpen] = useState(false);

  return (
    <div className='faq_item'>
      <div className='faq_item_header' onClick={() => setOpen(!open)}>
        <h2 className='faq_question'>{question}</h2>
        <span className='faq_icon'>{open ? '-' : '+'}</span>
      </div>
      <div className={`faq_item_body ${open ? 'open' : ''}`}>
        <p className='faq_answer'>{answer}</p>
      </div>
    </div>
  );
}

export default function FAQ() {
  return (
    <div className='faq_empty'>
      <div className='faq_content'>
        <div className='faq_container container-lg'>
          <h1 id='h1_block'>
            Часто задаваемые <span>вопросы</span>
          </h1>
          <div className='faq_group'>
            <FAQItem
              question='Можно ли установить комплекс самостоятельно?'
              answer='Да, наш комплекс разработан таким образом, что его установка возможна самостоятельно при соблюдении всех инструкций. При возникновении вопросов консультируйтесь с нашими специалистами.'
            />
            <FAQItem
              question='Подходит ли комплекс для установки на террасе или газоне?'
              answer='Да, наш комплекс специально разработан для работы как в закрытых помещениях, так и на открытых площадках. При условии соблюдения рекомендаций по подготовке поверхности (например, выравнивание грунта или установка соответствующего основания) комплекс будет стабилен и функционирует надежно даже на террасе или газоне.'
            />
            <FAQItem
              question='Что включает бесплатная доставка?'
              answer='Бесплатная доставка подразумевает транспортировку вашего заказа до указанного адреса в пределах регионов, оговоренных в условиях. Обычно это доставка «от двери до двери». Дополнительно следует учитывать, что услуги по разгрузке или установке, если они не входят в стандартный пакет, могут оплачиваться отдельно. Рекомендуем уточнять подробности при оформлении заказа.'
            />
            <FAQItem
              question='Можно ли докупить модули позже?'
              answer='Да, вы можете докупить дополнительные модули в любое время. Наш комплекс спроектирован с учетом возможности расширения, поэтому добавление новых компонентов проходит легко и без существенных усилий. Для этого достаточно связаться с нашей службой поддержки или менеджером, который подробно расскажет о доступных опциях и процедурах подключения новых модулей.'
            />
          </div>
        </div>
      </div>
    </div>
  );
}
