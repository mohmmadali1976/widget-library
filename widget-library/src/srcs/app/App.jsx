import React from 'react';
import WidgetRenderer from './WidgetRenderer';

// This is a sample schema. In a real application, this would be fetched
// from a backend API based on a widget ID.
const WIDGET_SCHEMA = {
  type: 'accordion',
  props: {
    title: 'My First Accordion Widget',
    content: 'This is the content of the accordion. It can be any text or even HTML.',
  },
};

function App() {
  return (
    <div>
      <h1>Widget Library Demo</h1>
      <p>This demonstrates rendering a widget from a JSON schema:</p>
      <WidgetRenderer schema={WIDGET_SCHEMA} />
    </div>
  );
}

export default App;
