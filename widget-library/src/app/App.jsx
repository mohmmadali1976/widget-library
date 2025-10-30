import React from 'react';
import WidgetRenderer from './WidgetRenderer';

function App({ schema }) {
  // The schema is now passed in as a prop by the mount function.
  return (
    <div>
      <WidgetRenderer schema={schema} />
    </div>
  );
}

export default App;
