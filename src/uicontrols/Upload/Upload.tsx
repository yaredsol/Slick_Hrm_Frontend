import React from 'react';
import { Upload, Button, message } from 'antd';
import { UploadOutlined } from '@ant-design/icons';

const MyUploadComponent: React.FC = () => {
  // Function to handle file upload
  const handleUpload = (file: any) => {
    const isImage = file.type.startsWith('image/');
    if (!isImage) {
      message.error('You can only upload image files!');
    }
    return isImage;
  };

  return (
    <div style={{ marginTop: 20 }}>
      <Upload
        action="https://www.mocky.io/v2/5cc8019d300000980a055e76" // Your server URL for file upload
        beforeUpload={handleUpload} // File validation function
        showUploadList={false} // Hide the default list of uploaded files
      >
        <Button icon={<UploadOutlined />}>Click to Upload</Button>
      </Upload>
    </div>
  );
};

export default MyUploadComponent;
