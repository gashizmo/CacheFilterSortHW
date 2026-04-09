import React, { useRef } from 'react';

const RenderCounter = () => {
  const renderCount = useRef(0);

  renderCount.current += 1;

  return (
    <div>
      <h2>Render Counter</h2>
      <p>This component has rendered {renderCount.current} times.</p>
    </div>
  );
};

export default RenderCounter;
