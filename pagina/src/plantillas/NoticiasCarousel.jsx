// src/components/NoticiasCarousel.jsx
import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';

export default function NoticiasCarousel() {
  function WithStyles({ image, headline, description }) {
    return (
      <div className='blog-info' style={{ padding: 10}}>
        <img src={image} alt={headline} style={{ width: '100%', borderRadius: 8 }} />
        <div className='blog-text'>
        <h3>{headline}</h3>
        <p>{description}</p>
        </div>
      </div>
    );
  }
  const responsive = {
    desktop: {
      breakpoint: { max: 3000, min: 1024 },
      items: 3,
      partialVisibilityGutter: 40,
    },
    tablet: {
      breakpoint: { max: 1024, min: 464 },
      items: 2,
      partialVisibilityGutter: 30,
    },
    mobile: {
      breakpoint: { max: 464, min: 0 },
      items: 1,
      partialVisibilityGutter: 30,
    },
  };

  return (
        <Carousel
        
        responsive={responsive}
        additionalTransfrom={0}
        arrows
        autoPlaySpeed={3000}
        centerMode={false}
        className=""
        containerClass="container car-cont"
        dotListClass=""
        draggable={false}
        focusOnSelect={false}
        infinite={false}
        itemClass=""
        keyBoardControl
        minimumTouchDrag={80}
        pauseOnHover
        renderArrowsWhenDisabled={false}
        renderButtonGroupOutside={false}
        renderDotsOutside={false}
        rewind={false}
        rewindWithAnimation={false}
        rtl={false}
        shouldResetAutoplay
        showDots={false}
        sliderClass=""
        slidesToSlide={1}
        swipeable
    >
      <WithStyles
        description="Fecha: 16/04/2025"
        headline="¡Celebremos la Semana Santa con renovada fe y esperanza!"
        image="/src/assets/not-semanasanta.png"
      />
      <WithStyles
        description="Fecha: 09/04/2025"
        headline="📢 Aviso Importante – Modalidad Virtual por Paro de Transportistas"
        image="/src/assets/not-paro.png"
      />
      <WithStyles
        description="Fecha: 07/08/2024"
        headline="Visita de Estudios 2024 (Sedes: Los Olivos - Carabayllo - Virtual)"
        image="/src/assets/not-visita.jpeg"
      />
      <WithStyles
        description="Fecha: 05/12/2023"
        headline="¡PROMOCIÓN DE SEXTO GRADO EN UNIVERSITY SCHOOLS!"
        image="/src/assets/not-promo.png"
      />
      <WithStyles
        description="Fecha: 28/11/2023"
        headline="¡VISITA DE ESTUDIO!"
        image="/src/assets/not-visitaa.jpeg"
      />
      <WithStyles
        description="Fecha: 24/11/2023"
        headline="¡RENOVACIÓN DE MATRICULA 2024!"
        image="/src/assets/not-mod.jpeg"
      />
      <WithStyles
        description="Fecha: 24/11/2023"
        headline="¡RENOVACIÓN DE MATRÍCULA 2024!"
        image="/src/assets/not-modv.jpeg"
      />
      <WithStyles
        description="Fecha: 03/04/2023"
        headline="Ingresar al Google Classrroom"
        image="/src/assets/not-class.png"
      />
    </Carousel>
  );
}
