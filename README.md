# Layout Chooser

A React component for selecting layouts with a beautiful full-screen modal interface. This project implements a layout selection modal based on Figma designs with modern UI patterns and responsive design.

## Features

✨ **Full-Screen Modal**: Elegant overlay modal that takes up the full viewport
🎨 **Modern Design**: Clean, professional interface with smooth animations
📱 **Responsive**: Works perfectly on desktop, tablet, and mobile (768px+)
⌨️ **Keyboard Accessible**: Full keyboard navigation support
🔄 **Tab Navigation**: Switch between "Choose Existing Layout" and "Create with AI" tabs
🎯 **Layout Selection**: Click to select layouts with visual feedback
🚀 **Ready to Use**: Drop-in component ready for integration

## Components

### LayoutSelectionModal

The main modal component that handles layout selection.

**Props:**
- `isOpen` (boolean): Controls modal visibility
- `onClose` (function): Called when modal should close
- `onSelectLayout` (function): Called when a layout is selected

**Features:**
- Tab navigation between layout selection and AI creation
- Grid of selectable layout cards
- Visual selection feedback with checkmarks
- Responsive design for all screen sizes
- Keyboard accessibility (ESC to close, Tab navigation)
- Smooth animations and transitions

## Getting Started

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

### Usage

```jsx
import React, { useState } from 'react';
import LayoutSelectionModal from './components/LayoutSelectionModal';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const handleSelectLayout = (layout) => {
    console.log('Selected layout:', layout);
    // Handle layout selection
  };

  return (
    <div>
      <button onClick={() => setIsModalOpen(true)}>
        Choose Layout
      </button>
      
      <LayoutSelectionModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSelectLayout={handleSelectLayout}
      />
    </div>
  );
}
```

## Project Structure

```
src/
├── components/
│   ├── LayoutSelectionModal.jsx    # Main modal component
│   └── LayoutSelectionModal.css    # Modal styles
├── App.js                          # Demo application
├── App.css                         # Demo styles
└── index.js                        # React entry point
```

## Customization

### Layout Data

The modal uses dummy data for layouts. Replace the `DUMMY_LAYOUTS` array in `LayoutSelectionModal.jsx` with your actual layout data:

```javascript
const LAYOUTS = [
  {
    id: 1,
    name: 'Your Layout Name',
    description: 'Layout description',
    thumbnail: '/path/to/thumbnail.jpg',
    category: 'Category'
  },
  // ... more layouts
];
```

### Styling

The component uses CSS custom properties for easy theming. Key variables include:

- Primary color: `#3b82f6` (blue)
- Border color: `#e5e7eb` (gray)
- Text colors: `#111827` (dark), `#6b7280` (medium)
- Background: `white`

### Responsive Breakpoints

- Desktop: 1024px+
- Tablet: 768px - 1024px
- Mobile: 480px - 768px
- Small mobile: < 480px

## Browser Support

- Chrome 60+
- Firefox 60+
- Safari 12+
- Edge 79+

## Future Enhancements

- [ ] Implement "Create with AI" functionality
- [ ] Add layout categories/filtering
- [ ] Add search functionality
- [ ] Add layout preview on hover
- [ ] Add custom layout upload
- [ ] Add layout favorites/bookmarking

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details. 