import { useState, useCallback } from 'react';
import { ReactFlow, applyNodeChanges, applyEdgeChanges, addEdge } from '@xyflow/react';
import { Handle, Position } from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import arduino from './assets/arduino.jpg';

function ImageNode({ data }) {
  return (
    <div style={{ border: '1px solid #999', borderRadius: 8, padding: 10, background: '#fff' }}>
      {/* Imagen dentro del nodo */}
      <img src={data.src} alt={data.label} style={{ width: 80, height: 80 }} />

      {/* Texto opcional */}
      <div style={{ marginTop: 5, textAlign: 'center' }}>{data.label}</div>

      {/* Handles personalizados */}
      <Handle type="target" position={Position.Left} style={{ top: '50%' }} />
      <Handle type="source" position={Position.Right} style={{ top: '50%' }} />
    </div>
  );
}

const nodeTypes = {imageNode: ImageNode};

const initialNodes = [
  { 
    id: 'n1', 
    position: { x: 0, y: 0 },
    data: { label: 'Node 1', src: arduino },
    type: 'input' },
  { 
    id: 'n2',
    position: { x: 0, y: 100 },
    data: { label: 'Node 2' } 
  },
];
//const initialEdges = [{ id: 'n1-n2', source: 'n1', target: 'n2' }];
 const initialEdges = [];
export default function App() {
  const [nodes, setNodes] = useState(initialNodes);
  const [edges, setEdges] = useState(initialEdges);
 
  const onNodesChange = useCallback(
    (changes) => setNodes((nodesSnapshot) => applyNodeChanges(changes, nodesSnapshot)),
    [],
  );
  const onEdgesChange = useCallback(
    (changes) => setEdges((edgesSnapshot) => applyEdgeChanges(changes, edgesSnapshot)),
    [],
  );
  const onConnect = useCallback(
    (params) => setEdges((edgesSnapshot) => addEdge(params, edgesSnapshot)),
    [],
  );
 
  return (
    <div style={{ width: '100vw', height: '100vh' }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        nodeTypes={nodeTypes}
        fitView
      />
    </div>
  );
}