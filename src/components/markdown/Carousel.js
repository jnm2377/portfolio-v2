import React, { useState, useRef } from 'react';
import { RadioButtonGroup, RadioButton } from '@carbon/react';
import Image from 'next/image';
import Translator from '../Translator';

const CarouselImage = ({ src, alt }) => {
  const [loading, setLoading] = useState(true);
  const finishLoading = () => setLoading(false);

  return (
    <Image
      draggable="false"
      src={src}
      alt={alt}
      height={714}
      width={552}
      className={loading ? 'carousel-image-loading' : undefined}
      onLoadingComplete={finishLoading}
      onError={finishLoading}
    />
  );
};

const Carousel = ({ children, id, count }) => {
  const stringArr = count.split(' ');
  const numArr = stringArr.map((i) => Number(i));
  const [checkedRadio, setCheckedRadio] = useState(1);
  const slideRef = useRef();

  let initialX = null;
  let initialY = null;

  //updating radio btn
  const onChange = (e) => {
    // eslint-disable-next-line valid-typeof
    if (typeof document !== undefined) {
      const images = slideRef.current.querySelectorAll('span');

      setCheckedRadio(e);

      images.forEach((img) => {
        img.style.transform = `translate(${e * -100 + 100}%, 0)`;
      });
    }
  };

  // touch events
  const touchStart = (e) => {
    initialX = e.touches[0].clientX;
    initialY = e.touches[0].clientY;
  };

  const touchMove = (e) => {
    if (initialX === null) {
      return;
    }

    if (initialY === null) {
      return;
    }

    const currentX = e.touches[0].clientX;
    const currentY = e.touches[0].clientY;
    const diffX = initialX - currentX;
    const diffY = initialY - currentY;

    if (Math.abs(diffX) > Math.abs(diffY)) {
      if (diffX > 0) {
        // swiped left
        if (checkedRadio === numArr.length) {
          onChange(numArr[0]);
        } else {
          onChange(checkedRadio + 1);
        }
      } else {
        // swiped right
        if (checkedRadio === numArr[0]) {
          onChange(numArr.length);
        } else {
          onChange(checkedRadio - 1);
        }
      }
    }

    initialX = null;
    initialY = null;
    e.preventDefault();
  };

  // mouse events
  const mouseStart = (e) => {
    initialX = e.clientX;
    initialY = e.clientY;
  };

  const mouseMove = (e) => {
    if (initialX === null) {
      return;
    }

    if (initialY === null) {
      return;
    }
    const finalX = e.clientX;
    const finalY = e.clientY;
    const diffX = initialX - finalX;
    const diffY = initialY - finalY;

    if (Math.abs(diffX) > Math.abs(diffY)) {
      if (diffX > 0) {
        // swiped left
        if (checkedRadio === numArr.length) {
          onChange(numArr[0]);
        } else {
          onChange(checkedRadio + 1);
        }
      } else {
        // swiped right
        if (checkedRadio === numArr[0]) {
          onChange(numArr.length);
        } else {
          onChange(checkedRadio - 1);
        }
      }
      initialX = null;
      initialY = null;
      e.preventDefault();
    }
  };

  return (
    <div className={`carousel ${id}`}>
      <Translator>
        <p className="carousel-helper-text">
          click and drag to swipe or click buttons and use arrow keys
        </p>
        <p className="carousel-helper-text">
          haz clic y arrastra para deslizar o haz clic en los botones y utiliza
          las teclas de flecha
        </p>
      </Translator>
      <RadioButtonGroup
        className={'carousel-nav-wrapper'}
        name={`Carousel navigation ${id}`}
        valueSelected={checkedRadio}
        onChange={onChange}
      >
        {numArr.map((i) => {
          return (
            <RadioButton
              className="carousel-nav-item"
              value={i}
              key={i}
              labelText=""
            />
          );
        })}
      </RadioButtonGroup>
      <div className="carousel-slide-wrapper">
        {/* eslint-disable-next-line jsx-a11y/no-static-element-interactions*/}
        <div
          className={`carousel-slide ${id}`}
          ref={slideRef}
          onTouchStart={touchStart}
          onTouchMove={touchMove}
          onMouseDown={mouseStart}
          onMouseMove={mouseMove}
        >
          {children.map((item, i) => {
            const { src, alt } = item.props.children.props;
            return (
              <span key={`img-${i}`}>
                <CarouselImage key={src} src={src} alt={alt} />
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Carousel;
