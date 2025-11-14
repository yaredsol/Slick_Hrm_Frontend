// import React from 'react';
// import { Image } from 'antd';

// const MyImageComponent: React.FC = () => (
//   <div style={{ marginTop: 20 }}>
//     <Image
//       width={200}
//       src="https://via.placeholder.com/150"
//       alt="Example Image"
//       preview={false} // Disable preview on click
//     />
//   </div>
// );

// export default MyImageComponent;


import React from 'react';
import { Image as AntImage } from 'antd';

const Image: React.FC<any> = (props) => {
  return <AntImage {...props} />;
};

export default Image;
