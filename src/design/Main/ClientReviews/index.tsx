import React, { useState } from 'react';
import { useSpring, animated, config } from '@react-spring/web';
import { IoStarSharp } from 'react-icons/io5';

import { IoIosArrowForward } from 'react-icons/io';
import { IoIosArrowBack } from 'react-icons/io';

import './index.scss';

import IMG2 from '../../../assets/feedback/scs-8vc1986.jpg';
import IMG1 from '../../../assets/feedback/e-offer-3.jpg';
import IMG3 from '../../../assets/feedback/fsdfsdsdfsd.jpg';
import IMG4 from '../../../assets/feedback/cd55bed98ccd1085d0c5eae0ac929c3d.jpg';
import IMG5 from '../../../assets/feedback/ssssssssss.jpg';

export default function ClientReviews() {
  // Массив с отзывами: теперь всего 5 отзывов
  const feedbacks = [
    {
      id: 3,
      img: IMG3,
      name: 'Алиса',
      rating: 5,
      text: '«Я влюбилась в этот гриль с первого взгляда! Он не только стильный, но и невероятно удобный в использовании. Каждый выходной я собираю друзей и готовлю вкуснейшие шашлыки — все в восторге, а гриль делает процесс настоящим праздником. Благодарю компанию «Люди» за такое чудо техники, теперь наши семейные застолья стали еще теплее и уютнее!»',
    },
    {
      id: 4,
      img: IMG4,
      name: 'Александр',
      rating: 5,
      text: 'Гриль от «Люди» — это технически продуманное устройство, отвечающее всем современным требованиям. Прочная конструкция, равномерное распределение жара и высококлассные материалы делают его надежным партнером в приготовлении блюд. После нескольких сезонов использования могу с уверенностью сказать, что эта техника оправдывает свои инвестиции и позволяет достигать кулинарного совершенства в домашних условиях.',
    },
    {
      id: 5,
      img: IMG5,
      name: 'Макс',
      rating: 5,
      text: 'Короче, этот гриль — просто огонь! Когда захочется устроить вечеринку на природе, он тут как тут: быстро разогревается, готовит даже самые экзотические рецепты, а дизайн настолько крутой, что все соседи залипают глазами. Если хочешь превращать простой уик-энд в настоящий праздник, гриль «Люди» — твой выбор. Респект за качество и атмосферу, братцы!',
    },
    {
      id: 1,
      img: IMG1,
      name: 'Любовь',
      rating: 5,
      text: 'Установили комплекс за один день — всё аккарато и добротно. Теперь каждые выходные собираемся с семьёй — отличное вложение.',
    },
    {
      id: 2,
      img: IMG2,
      name: 'Любовь',
      rating: 5,
      text: '«Очень довольны! Выбрали модули под себя — получилось красиво и функционально. Готоаим плов, шашлыки, даже пиццу пробовали!»',
    },
  ];

  // Число отзывов, которые одновременно видны в слайдере
  const visibleCount = 2;

  // Максимальный индекс смещения равен (общее число отзывов - visibleCount)
  const maxIndex =
    feedbacks.length > visibleCount ? feedbacks.length - visibleCount : 0;

  // Текущий индекс сдвига (сдвиг происходит по одному отзыву)
  const [index, setIndex] = useState(0);

  // Каждый отзыв занимает 1/visibleCount от ширины viewport-а
  // Сдвиг равен index * (100/visibleCount)% ширины
  const slideAnimation = useSpring({
    transform: `translate3d(-${index * (100 / visibleCount)}%, 0, 0)`,
    config: config.gentle,
  });

  // Переход к следующему отзыву (циклично)
  const nextSlide = () => {
    setIndex((prev) => (prev === maxIndex ? 0 : prev + 1));
  };

  // Переход к предыдущему отзыву (циклично)
  const prevSlide = () => {
    setIndex((prev) => (prev === 0 ? maxIndex : prev - 1));
  };

  const renderStars = () => {
    return Array.from({ length: 5 }, (_, i) => (
      <IoStarSharp key={i} id='clientReviews_icons' />
    ));
  };

  return (
    <div id='reviews' className='clientReviews_empty'>
      <div className='clientReviews_content'>
        <div className='clientReviews_container container-lg'>
          <div>
            <h1 id='h1_block'>
              Что говорят<span> наши клиенты </span>
            </h1>
            <div className='clientReviews_slider_block'>
              <button className='slider_btn left' onClick={prevSlide}>
                <IoIosArrowBack />
              </button>
              <div className='slider_viewport'>
                <animated.div
                  className='slider_container'
                  style={slideAnimation}
                >
                  {feedbacks.map((feedback) => (
                    <div key={feedback.id} className='clientReviews_feedback'>
                      <div className='clientReviews_feedback_inner'>
                        <img
                          id='clientReviews_img'
                          src={feedback.img}
                          alt={feedback.name}
                        />
                        <div className='clientReviews_feedback_info'>
                          <h6 id='clientReviews_h6'>{feedback.name}</h6>
                          <div className='clientReviews_start'>
                            {renderStars()}
                          </div>
                        </div>
                      </div>
                      <p id='clientReviews_p'>{feedback.text}</p>
                    </div>
                  ))}
                </animated.div>
              </div>
              <button className='slider_btn right' onClick={nextSlide}>
                <IoIosArrowForward />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
