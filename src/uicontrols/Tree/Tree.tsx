import React from 'react';
import { Tree } from 'antd';

const { TreeNode } = Tree;

const MyTreeComponent: React.FC = () => {
  const treeData = [
    {
      title: 'Parent Node 1',
      key: '0-0',
      children: [
        {
          title: 'Child Node 1',
          key: '0-0-0',
        },
        {
          title: 'Child Node 2',
          key: '0-0-1',
        },
      ],
    },
    {
      title: 'Parent Node 2',
      key: '0-1',
      children: [
        {
          title: 'Child Node 3',
          key: '0-1-0',
        },
        {
          title: 'Child Node 4',
          key: '0-1-1',
        },
      ],
    },
  ];

  const onSelect = (selectedKeys: React.Key[], info: any) => {
    console.log('Selected:', selectedKeys, info);
  };

  const onExpand = (expandedKeys: React.Key[], info: any) => {
    console.log('Expanded:', expandedKeys, info);
  };

  return (
    <div style={{ marginTop: 20 }}>
      <Tree
        treeData={treeData}
        onSelect={onSelect}
        onExpand={onExpand}
        defaultExpandAll // Automatically expands all nodes
      />
    </div>
  );
};

export default MyTreeComponent;
