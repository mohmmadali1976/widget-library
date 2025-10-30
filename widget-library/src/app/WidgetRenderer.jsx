import React from 'react';
import Accordion from '../widgets/Accordion';

// In a real app, you would dynamically import components
// or have a more robust mapping solution.
const WIDGET_COMPONENTS = {
  accordion: Accordion,
};

const WidgetRenderer = ({ schema }) => {
  if (!schema || !schema.type) {
    return <div>Invalid widget schema</div>;
  }

  const Component = WIDGET_COMPONENTS[schema.type];

  if (!Component) {
    return <div>Widget type "{schema.type}" not found</div>;
  }

  return <Component {...schema.props} />;
};

export default WidgetRenderer;
