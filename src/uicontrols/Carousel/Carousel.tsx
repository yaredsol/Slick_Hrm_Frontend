import React from 'react';
import { Carousel } from 'antd';

const MyCarouselComponent: React.FC = () => (
  <Carousel autoplay style={{ marginTop: 20 }}>
    <div>
      <h3>Slide 1</h3>
    </div>
    <div>
      <h3>Slide 2</h3>
    </div>
    <div>
      <h3>Slide 3</h3>
    </div>
    <div>
      <h3>Slide 4</h3>
    </div>
  </Carousel>
);

export default MyCarouselComponent;
