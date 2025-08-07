import React, { useState, useEffect } from 'react';
import { ChevronDown, Globe, Smartphone, Monitor, Chrome, ArrowRight } from 'lucide-react';
import './LayoutSelectionModal.css';

// Layout data exactly matching the Figma design
const LAYOUT_DATA = [
  {
    id: 1,
    name: 'New release announcement',
    subtitle: 'Subtitle',
    category: 'all'
  },
  {
    id: 2,
    name: 'Service alert',
    subtitle: 'Subtitle',
    category: 'all'
  },
  {
    id: 3,
    name: 'Two-factor notice',
    subtitle: 'Subtitle',
    category: 'all'
  },
  {
    id: 4,
    name: 'Walkthrough intro',
    subtitle: 'Subtitle',
    category: 'all'
  },
  {
    id: 5,
    name: 'Walkthrough step',
    subtitle: 'Subtitle',
    category: 'all'
  },
  {
    id: 6,
    name: 'New feature annoucement',
    subtitle: 'Subtitle',
    category: 'all'
  },
  {
    id: 7,
    name: 'Action Card Title',
    subtitle: 'Subtitle',
    category: 'all'
  },
  {
    id: 8,
    name: 'Action Card Title',
    subtitle: 'Subtitle',
    category: 'all'
  },
  {
    id: 9,
    name: 'Action Card Title',
    subtitle: 'Subtitle',
    category: 'all'
  }
];

const CATEGORIES = [
  { id: 'all', name: 'All layouts', count: 9 },
  { id: 'my', name: 'My layouts', count: 0 },
  { id: 'org', name: 'Organization layouts', count: 0 },
  { id: 'sub', name: 'Subscription layouts', count: 0 },
  { id: 'defaults', name: 'Deafults', count: 9 }
];

const LayoutSelectionModal = ({ isOpen, onClose, onSelectLayout }) => {
  const [activeTab, setActiveTab] = useState('layouts');
  const [selectedLayout, setSelectedLayout] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    app: 'My web app',
    pattern: 'Pattern: Any',
    useCase: 'Use case: Any',
    appearance: 'Appearance: Any'
  });
  
  const [openDropdown, setOpenDropdown] = useState(null);
  const [selectedPatterns, setSelectedPatterns] = useState(['Lightbox', 'Banner', 'Tool tip']);
  const [selectedUseCases, setSelectedUseCases] = useState(['Alert', 'Announcement', 'Helper text', 'Onboarding', 'Poll', 'Walkthrough']);
  const [selectedAppearances, setSelectedAppearances] = useState([]);
  const [selectedApp, setSelectedApp] = useState('My web app');
  const [promptText, setPromptText] = useState('');
  
  const patternOptions = [
    'Lightbox',
    'Banner', 
    'Tool tip',
    'Modal',
    'Slide-out',
    'Pop-over'
  ];

  const useCaseOptions = [
    'Alert',
    'Announcement',
    'Helper text',
    'Onboarding',
    'Poll',
    'Walkthrough',
    'Upsell'
  ];

  const appearanceOptions = [
    'Overlaid',
    'Embedded'
  ];

  const appOptions = [
    { name: 'My web app', icon: Globe },
    { name: 'Mobile app', icon: Smartphone },
    { name: 'Desktop app', icon: Monitor },
    { name: 'Chrome extension', icon: Chrome }
  ];

  const quickStartTemplates = [
    {
      title: 'General announcement',
      description: 'Inform users about an update, important information, or other key details.'
    },
    {
      title: 'Feature announcement', 
      description: 'Inform users about an update, important information, or other key details.'
    },
    {
      title: 'Walkthrough',
      description: 'Inform users about an update, important information, or other key details.'
    },
    {
      title: 'Poll',
      description: 'Inform users about an update, important information, or other key details.'
    },
    {
      title: 'Important update / alert',
      description: 'Inform users about an update, important information, or other key details.'
    },
    {
      title: 'Upsell',
      description: 'Inform users about an update, important information, or other key details.'
    },
    {
      title: 'Policy update',
      description: 'Inform users about an update, important information, or other key details.'
    },
    {
      title: 'Helper text / info',
      description: 'Inform users about an update, important information, or other key details.'
    }
  ];

  // Handle keyboard events and click outside
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        if (openDropdown) {
          setOpenDropdown(null);
        } else {
          onClose();
        }
      }
    };

    const handleClickOutside = (event) => {
      if (openDropdown && !event.target.closest('.dropdown-container')) {
        setOpenDropdown(null);
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      document.addEventListener('click', handleClickOutside);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('click', handleClickOutside);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, openDropdown, onClose]);

  const handleLayoutSelect = (layout) => {
    setSelectedLayout(layout);
    if (onSelectLayout) {
      onSelectLayout(layout);
    }
  };

  const toggleDropdown = (dropdownName) => {
    setOpenDropdown(openDropdown === dropdownName ? null : dropdownName);
  };

  const togglePatternOption = (option) => {
    setSelectedPatterns(prev => {
      if (prev.includes(option)) {
        return prev.filter(item => item !== option);
      } else {
        return [...prev, option];
      }
    });
  };

  const clearPatternSelection = () => {
    setSelectedPatterns([]);
  };

  const toggleUseCaseOption = (option) => {
    setSelectedUseCases(prev => {
      if (prev.includes(option)) {
        return prev.filter(item => item !== option);
      } else {
        return [...prev, option];
      }
    });
  };

  const clearUseCaseSelection = () => {
    setSelectedUseCases([]);
  };

  const toggleAppearanceOption = (option) => {
    setSelectedAppearances(prev => {
      if (prev.includes(option)) {
        return prev.filter(item => item !== option);
      } else {
        return [...prev, option];
      }
    });
  };

  const clearAppearanceSelection = () => {
    setSelectedAppearances([]);
  };

  const selectApp = (appName) => {
    setSelectedApp(appName);
    setOpenDropdown(null); // Close dropdown after selection
  };

  const filteredLayouts = LAYOUT_DATA.filter(layout => {
    const matchesCategory = selectedCategory === 'all' || layout.category === selectedCategory;
    const matchesSearch = layout.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  if (!isOpen) return null;

  return (
    <div className="layout-modal-overlay" onClick={onClose}>
      <div className="layout-modal" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="layout-modal-header">
          <h2>Create Guide</h2>
          <button 
            className="layout-modal-close" 
            onClick={onClose}
            aria-label="Close modal"
          >
            ×
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="layout-modal-tabs">
          <button
            className={`tab-button ${activeTab === 'layouts' ? 'active' : ''}`}
            onClick={() => setActiveTab('layouts')}
          >
            Layouts
          </button>
          <button
            className={`tab-button ${activeTab === 'ai' ? 'active' : ''}`}
            onClick={() => setActiveTab('ai')}
          >
            Create with AI
          </button>
        </div>



        {/* Content */}
        <div className="layout-modal-content">
          {activeTab === 'layouts' && (
            <div className="layout-content-wrapper">
              {/* Sidebar */}
              <div className="layout-sidebar">
                {CATEGORIES.map((category) => (
                  <button
                    key={category.id}
                    className={`sidebar-item ${selectedCategory === category.id ? 'active' : ''}`}
                    onClick={() => setSelectedCategory(category.id)}
                  >
                    {category.name}
                  </button>
                ))}
              </div>

              {/* Main Content */}
              <div className="layout-main-content">
                {/* Filters and Search */}
                <div className="layout-content-header">
                  <div className="layout-filters">
                    <div className="dropdown-container">
                      <div 
                        className="filter-dropdown"
                        onClick={() => toggleDropdown('app')}
                      >
                        <span className="dropdown-text">
                          {selectedApp}
                        </span>
                        <ChevronDown size={14} className="dropdown-chevron" />
                      </div>
                      {openDropdown === 'app' && (
                        <div className="dropdown-menu app-dropdown-menu">
                          <div className="dropdown-options">
                            {appOptions.map((option) => {
                              const IconComponent = option.icon;
                              return (
                                <div 
                                  key={option.name}
                                  className={`dropdown-option app-option ${selectedApp === option.name ? 'selected' : ''}`}
                                  onClick={() => selectApp(option.name)}
                                >
                                  <IconComponent size={16} className="app-icon" />
                                  <span className="option-text">{option.name}</span>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                    <div className="dropdown-container">
                      <div 
                        className="filter-dropdown"
                        onClick={() => toggleDropdown('pattern')}
                      >
                        <span className="dropdown-text">
                          {selectedPatterns.length > 0 ? `Pattern: ${selectedPatterns.length} selected` : 'Pattern: Any'}
                        </span>
                        <ChevronDown size={14} className="dropdown-chevron" />
                      </div>
                      {openDropdown === 'pattern' && (
                        <div className="dropdown-menu">
                          <div className="dropdown-header">
                            <span className="selected-count">SELECTED ({selectedPatterns.length})</span>
                            <button className="clear-button" onClick={clearPatternSelection}>Clear</button>
                          </div>
                          <div className="dropdown-options">
                            {patternOptions.map((option) => (
                              <div 
                                key={option}
                                className="dropdown-option"
                                onClick={() => togglePatternOption(option)}
                              >
                                <div className={`checkbox ${selectedPatterns.includes(option) ? 'checked' : ''}`}>
                                  {selectedPatterns.includes(option) && <span className="checkmark">✓</span>}
                                </div>
                                <span className="option-text">{option}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                    <div className="dropdown-container">
                      <div 
                        className="filter-dropdown"
                        onClick={() => toggleDropdown('useCase')}
                      >
                        <span className="dropdown-text">
                          {selectedUseCases.length > 0 ? `Use case: ${selectedUseCases.length} selected` : 'Use case: Any'}
                        </span>
                        <ChevronDown size={14} className="dropdown-chevron" />
                      </div>
                      {openDropdown === 'useCase' && (
                        <div className="dropdown-menu">
                          <div className="dropdown-header">
                            <span className="selected-count">SELECTED ({selectedUseCases.length})</span>
                            <button className="clear-button" onClick={clearUseCaseSelection}>Clear</button>
                          </div>
                          <div className="dropdown-options">
                            {useCaseOptions.map((option) => (
                              <div 
                                key={option}
                                className="dropdown-option"
                                onClick={() => toggleUseCaseOption(option)}
                              >
                                <div className={`checkbox ${selectedUseCases.includes(option) ? 'checked' : ''}`}>
                                  {selectedUseCases.includes(option) && <span className="checkmark">✓</span>}
                                </div>
                                <span className="option-text">{option}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                    <div className="dropdown-container">
                      <div 
                        className="filter-dropdown"
                        onClick={() => toggleDropdown('appearance')}
                      >
                        <span className="dropdown-text">
                          {selectedAppearances.length > 0 ? `Appearance: ${selectedAppearances.length} selected` : 'Appearance: Any'}
                        </span>
                        <ChevronDown size={14} className="dropdown-chevron" />
                      </div>
                      {openDropdown === 'appearance' && (
                        <div className="dropdown-menu">
                          <div className="dropdown-header">
                            <span className="selected-count">SELECTED ({selectedAppearances.length})</span>
                            <button className="clear-button" onClick={clearAppearanceSelection}>Clear</button>
                          </div>
                          <div className="dropdown-options">
                            {appearanceOptions.map((option) => (
                              <div 
                                key={option}
                                className="dropdown-option"
                                onClick={() => toggleAppearanceOption(option)}
                              >
                                <div className={`checkbox ${selectedAppearances.includes(option) ? 'checked' : ''}`}>
                                  {selectedAppearances.includes(option) && <span className="checkmark">✓</span>}
                                </div>
                                <span className="option-text">{option}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="layout-search">
                    <input
                      type="text"
                      placeholder="Search layouts"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="search-input"
                    />
                  </div>
                </div>

                {/* Grid */}
                <div className="layouts-grid">
                  {filteredLayouts.map((layout) => (
                    <div
                      key={layout.id}
                      className={`layout-card ${selectedLayout?.id === layout.id ? 'selected' : ''}`}
                      onClick={() => handleLayoutSelect(layout)}
                    >
                      <div className="layout-card-preview">
                        <div className="layout-card-preview-content">
                          <div className="layout-card-preview-image"></div>
                        </div>
                      </div>
                      <div className="layout-card-info">
                        <div className="layout-card-header">
                          <h3>{layout.name}</h3>
                          <p>{layout.subtitle}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'ai' && (
            <div className="ai-content">
              <div className="ai-content-wrapper">
                <div className="ai-sidebar-space"></div>
                <div className="ai-main-content">
                  <div className="create-ai-controls">
                  <div className="create-ai-filters">
                    <div className="dropdown-container">
                      <div 
                        className="filter-dropdown ai-app-dropdown"
                        onClick={() => toggleDropdown('app')}
                      >
                        <Globe size={16} className="dropdown-icon" />
                        <span className="dropdown-text">
                          {selectedApp}
                        </span>
                        <ChevronDown size={14} className="dropdown-chevron" />
                      </div>
                      {openDropdown === 'app' && (
                        <div className="dropdown-menu app-dropdown-menu">
                          <div className="dropdown-options">
                            {appOptions.map((option) => {
                              const IconComponent = option.icon;
                              return (
                                <div 
                                  key={option.name}
                                  className={`dropdown-option app-option ${selectedApp === option.name ? 'selected' : ''}`}
                                  onClick={() => selectApp(option.name)}
                                >
                                  <IconComponent size={16} className="app-icon" />
                                  <span className="option-text">{option.name}</span>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                    <div className="dropdown-container">
                      <div 
                        className="filter-dropdown"
                        onClick={() => toggleDropdown('pattern')}
                      >
                        <span className="dropdown-text">
                          {selectedPatterns.length > 0 ? `Pattern: ${selectedPatterns.length} selected` : 'Pattern: Any'}
                        </span>
                        <ChevronDown size={14} className="dropdown-chevron" />
                      </div>
                      {openDropdown === 'pattern' && (
                        <div className="dropdown-menu">
                          <div className="dropdown-header">
                            <span className="selected-count">SELECTED ({selectedPatterns.length})</span>
                            <button className="clear-button" onClick={clearPatternSelection}>Clear</button>
                          </div>
                          <div className="dropdown-options">
                            {patternOptions.map((option) => (
                              <div 
                                key={option}
                                className="dropdown-option"
                                onClick={() => togglePatternOption(option)}
                              >
                                <div className={`checkbox ${selectedPatterns.includes(option) ? 'checked' : ''}`}>
                                  {selectedPatterns.includes(option) && <span className="checkmark">✓</span>}
                                </div>
                                <span className="option-text">{option}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                    <div className="dropdown-container">
                      <div 
                        className="filter-dropdown"
                        onClick={() => toggleDropdown('useCase')}
                      >
                        <span className="dropdown-text">
                          {selectedUseCases.length > 0 ? `Use case: ${selectedUseCases.length} selected` : 'Use case: Any'}
                        </span>
                        <ChevronDown size={14} className="dropdown-chevron" />
                      </div>
                      {openDropdown === 'useCase' && (
                        <div className="dropdown-menu">
                          <div className="dropdown-header">
                            <span className="selected-count">SELECTED ({selectedUseCases.length})</span>
                            <button className="clear-button" onClick={clearUseCaseSelection}>Clear</button>
                          </div>
                          <div className="dropdown-options">
                            {useCaseOptions.map((option) => (
                              <div 
                                key={option}
                                className="dropdown-option"
                                onClick={() => toggleUseCaseOption(option)}
                              >
                                <div className={`checkbox ${selectedUseCases.includes(option) ? 'checked' : ''}`}>
                                  {selectedUseCases.includes(option) && <span className="checkmark">✓</span>}
                                </div>
                                <span className="option-text">{option}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                    <div className="dropdown-container">
                      <div 
                        className="filter-dropdown"
                        onClick={() => toggleDropdown('appearance')}
                      >
                        <span className="dropdown-text">
                          {selectedAppearances.length > 0 ? `Appearance: ${selectedAppearances.length} selected` : 'Appearance: Any'}
                        </span>
                        <ChevronDown size={14} className="dropdown-chevron" />
                      </div>
                      {openDropdown === 'appearance' && (
                        <div className="dropdown-menu">
                          <div className="dropdown-header">
                            <span className="selected-count">SELECTED ({selectedAppearances.length})</span>
                            <button className="clear-button" onClick={clearAppearanceSelection}>Clear</button>
                          </div>
                          <div className="dropdown-options">
                            {appearanceOptions.map((option) => (
                              <div 
                                key={option}
                                className="dropdown-option"
                                onClick={() => toggleAppearanceOption(option)}
                              >
                                <div className={`checkbox ${selectedAppearances.includes(option) ? 'checked' : ''}`}>
                                  {selectedAppearances.includes(option) && <span className="checkmark">✓</span>}
                                </div>
                                <span className="option-text">{option}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div className="prompt-box">
                    <div className="prompt-content">
                      <div className="prompt-input-container">
                        <textarea
                          className="prompt-textarea"
                          value={promptText}
                          onChange={(e) => setPromptText(e.target.value)}
                          placeholder="Simply describe what you'd like to communicate, ask, or show your users or choose one of the templates below."
                          rows={4}
                        />
                      </div>
                      <div className="prompt-actions">
                        <button className="generate-button" disabled={!promptText.trim()}>
                          <ArrowRight size={16} />
                        </button>
                      </div>
                    </div>
                    <div className="ai-disclaimer">
                      <p>Generative AI features may produce inaccurate or incomplete content. You are responsible for reviewing and verifying all AI-generated output before use.</p>
                    </div>
                  </div>
                  </div>
                  
                  <div className="quick-start-section">
                    <h3 className="quick-start-title">Quick start templates</h3>
                    <div className="template-grid">
                      {quickStartTemplates.map((template, index) => (
                        <div key={index} className="template-card">
                          <div className="template-header">
                            <h4 className="template-title">{template.title}</h4>
                          </div>
                          <p className="template-description">{template.description}</p>
                          <div className="template-actions">
                            <button className="use-template-button">Use</button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LayoutSelectionModal; 