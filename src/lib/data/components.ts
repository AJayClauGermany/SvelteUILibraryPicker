/**
 * Canonical component taxonomy.
 *
 * Libraries name things differently ("Dialog", "Modal", "Popup"...). Every library
 * component maps to ONE canonical id here so we can line them up side by side.
 *
 * Adding a new id is fine — keep it generic (not library-specific), kebab-case,
 * and put it in the most fitting category. `pnpm validate` rejects unknown ids.
 */

export const categories = {
	actions: 'Actions',
	forms: 'Forms & Inputs',
	overlays: 'Overlays',
	navigation: 'Navigation',
	layout: 'Layout',
	feedback: 'Feedback',
	'data-display': 'Data Display',
	'date-time': 'Date & Time',
	utilities: 'Utilities',
} as const

export type CategoryId = keyof typeof categories

export interface ComponentDefinition {
	name: string
	category: CategoryId
	/** Neutral one-line description, own words. */
	description: string
	/** Other names libraries use, helps contributors find the right id. */
	aliases?: string[]
}

export const components = {
	// Actions
	button: { name: 'Button', category: 'actions', description: 'Triggers an action.' },
	'button-group': { name: 'Button Group', category: 'actions', description: 'Groups related buttons.' },
	toggle: { name: 'Toggle', category: 'actions', description: 'A two-state pressable button.', aliases: ['Toggle Button'] },
	'toggle-group': { name: 'Toggle Group', category: 'actions', description: 'A set of toggles, single or multiple selection.', aliases: ['Segmented Control', 'Segment'] },
	'dropdown-menu': { name: 'Dropdown Menu', category: 'actions', description: 'A menu of actions opened from a trigger.', aliases: ['Menu'] },
	'context-menu': { name: 'Context Menu', category: 'actions', description: 'A menu opened by right-click / long-press.' },
	menubar: { name: 'Menubar', category: 'actions', description: 'A horizontal bar of persistent menus.' },
	'floating-action-button': { name: 'Floating Action Button', category: 'actions', description: 'A prominent floating primary action.', aliases: ['FAB', 'Speed Dial'] },
	'split-button': { name: 'Split Button', category: 'actions', description: 'A primary action with an attached menu of alternatives.', aliases: ['Combo Button'] },
	chip: { name: 'Chip', category: 'actions', description: 'Compact interactive element for a choice, a filter or a removable value.', aliases: ['Chips', 'Filter Chip', 'Selectable Tag'] },

	// Forms & Inputs
	input: { name: 'Text Input', category: 'forms', description: 'Single-line text field.', aliases: ['TextField', 'Input'] },
	textarea: { name: 'Textarea', category: 'forms', description: 'Multi-line text field.' },
	checkbox: { name: 'Checkbox', category: 'forms', description: 'Binary or indeterminate choice.' },
	'radio-group': { name: 'Radio Group', category: 'forms', description: 'Single choice from a set.', aliases: ['Radio'] },
	switch: { name: 'Switch', category: 'forms', description: 'On/off toggle styled as a switch.' },
	select: { name: 'Select', category: 'forms', description: 'Pick one or more values from a list.' },
	combobox: { name: 'Combobox', category: 'forms', description: 'Text input with a filterable list of options.', aliases: ['Autocomplete', 'Typeahead'] },
	slider: { name: 'Slider', category: 'forms', description: 'Pick a value from a range.', aliases: ['Range'] },
	'number-input': { name: 'Number Input', category: 'forms', description: 'Numeric field with increment/decrement.', aliases: ['Number Field', 'Stepper'] },
	'pin-input': { name: 'PIN Input', category: 'forms', description: 'Segmented input for codes.', aliases: ['OTP', 'Pin Input'] },
	'tags-input': { name: 'Tags Input', category: 'forms', description: 'Enter multiple values as chips.', aliases: ['Chips Input', 'Multi Select'] },
	'file-upload': { name: 'File Upload', category: 'forms', description: 'Pick or drop files.', aliases: ['Dropzone', 'File Input', 'File Dropzone'] },
	'color-picker': { name: 'Color Picker', category: 'forms', description: 'Choose a color.' },
	'rating': { name: 'Rating', category: 'forms', description: 'Pick a score, usually with stars.', aliases: ['Rating Group'] },
	label: { name: 'Label', category: 'forms', description: 'Accessible label for a control.' },
	form: { name: 'Form', category: 'forms', description: 'Form helpers: fields, validation, errors.', aliases: ['Field', 'Fieldset'] },
	search: { name: 'Search', category: 'forms', description: 'Text input tailored for searching, often with a clear button.', aliases: ['Search Input'] },
	'password-input': { name: 'Password Input', category: 'forms', description: 'Text field with a show/hide toggle.' },
	editable: { name: 'Editable', category: 'forms', description: 'Text that becomes an input when activated.', aliases: ['Inline Edit'] },
	'signature-pad': { name: 'Signature Pad', category: 'forms', description: 'Draw a signature with pointer or touch.' },
	'angle-slider': { name: 'Angle Slider', category: 'forms', description: 'Pick an angle on a circular control.' },
	'image-cropper': { name: 'Image Cropper', category: 'forms', description: 'Crop and resize an image.' },
	'rich-text-editor': { name: 'Rich Text Editor', category: 'forms', description: 'Edits formatted text, HTML or Markdown.', aliases: ['WYSIWYG', 'Markdown Editor'] },
	'code-editor': { name: 'Code Editor', category: 'forms', description: 'Editable source code with syntax highlighting and editor keybindings.', aliases: ['Code Input', 'Code Mirror'] },
	'phone-input': { name: 'Phone Input', category: 'forms', description: 'Phone number field with a country picker and formatting.', aliases: ['Tel Input', 'Telephone Input'] },
	'emoji-picker': { name: 'Emoji Picker', category: 'forms', description: 'Search and pick an emoji.' },
	'wheel-picker': { name: 'Wheel Picker', category: 'forms', description: 'Pick a value by spinning one or more scrolling columns.', aliases: ['Picker', 'Drum Picker'] },
	'places-autocomplete': { name: 'Places Autocomplete', category: 'forms', description: 'Address field that suggests real places as you type.', aliases: ['Address Autocomplete'] },

	// Overlays
	dialog: { name: 'Dialog', category: 'overlays', description: 'Modal window over the page.', aliases: ['Modal'] },
	'alert-dialog': { name: 'Alert Dialog', category: 'overlays', description: 'Modal that interrupts to require a response.', aliases: ['Confirm'] },
	drawer: { name: 'Drawer', category: 'overlays', description: 'Panel sliding in from a screen edge.', aliases: ['Sheet', 'Offcanvas', 'Side Panel'] },
	popover: { name: 'Popover', category: 'overlays', description: 'Floating content anchored to a trigger.' },
	tooltip: { name: 'Tooltip', category: 'overlays', description: 'Short hint on hover/focus.' },
	'hover-card': { name: 'Hover Card', category: 'overlays', description: 'Rich preview shown on hover.', aliases: ['Link Preview'] },
	'command-palette': { name: 'Command Palette', category: 'overlays', description: 'Searchable list of commands.', aliases: ['Command'] },
	'floating-panel': { name: 'Floating Panel', category: 'overlays', description: 'Draggable, resizable window-like panel.', aliases: ['Window', 'App Window'] },
	tour: { name: 'Tour', category: 'overlays', description: 'Step-by-step walkthrough highlighting parts of the page.', aliases: ['Onboarding', 'Walkthrough'] },
	lightbox: { name: 'Lightbox', category: 'overlays', description: 'Full-screen viewer for images or media, with zoom and swipe.', aliases: ['Image Viewer', 'Gallery Viewer'] },
	overlay: { name: 'Overlay', category: 'overlays', description: 'Layer that covers the page or a region, for example to dim it or block input.', aliases: ['Backdrop', 'Scrim'] },

	// Navigation
	tabs: { name: 'Tabs', category: 'navigation', description: 'Switch between panels of content.' },
	breadcrumb: { name: 'Breadcrumb', category: 'navigation', description: 'Shows the current location in a hierarchy.' },
	pagination: { name: 'Pagination', category: 'navigation', description: 'Navigate between pages of content.' },
	'navigation-menu': { name: 'Navigation Menu', category: 'navigation', description: 'Site navigation links with optional flyouts.', aliases: ['Navbar', 'App Bar', 'Navigation'] },
	sidebar: { name: 'Sidebar', category: 'navigation', description: 'Vertical app navigation.', aliases: ['Navigation Rail', 'Side Nav'] },
	stepper: { name: 'Steps', category: 'navigation', description: 'Progress through a multi-step flow.', aliases: ['Stepper', 'Wizard'] },
	link: { name: 'Link', category: 'navigation', description: 'Styled anchor.' },
	'table-of-contents': { name: 'Table of Contents', category: 'navigation', description: 'In-page links that track the visible heading.', aliases: ['TOC', 'On this page'] },
	'bottom-navigation': { name: 'Bottom Navigation', category: 'navigation', description: 'Fixed bar of primary destinations at the bottom of the screen.', aliases: ['Bottom Nav', 'Tab Bar'] },

	// Layout
	accordion: { name: 'Accordion', category: 'layout', description: 'Stacked, expandable sections.' },
	collapsible: { name: 'Collapsible', category: 'layout', description: 'A single section that expands/collapses.' },
	card: { name: 'Card', category: 'layout', description: 'Container grouping related content.' },
	separator: { name: 'Separator', category: 'layout', description: 'Visual divider.', aliases: ['Divider'] },
	'scroll-area': { name: 'Scroll Area', category: 'layout', description: 'Custom-styled scrollable region.' },
	'aspect-ratio': { name: 'Aspect Ratio', category: 'layout', description: 'Keeps content at a ratio.' },
	resizable: { name: 'Resizable', category: 'layout', description: 'Panels resized by dragging.', aliases: ['Splitter', 'Pane Group'] },
	toolbar: { name: 'Toolbar', category: 'layout', description: 'A container of grouped controls.' },
	grid: { name: 'Grid', category: 'layout', description: 'Layout grid helpers.' },
	stack: { name: 'Stack', category: 'layout', description: 'Lays children out in a row or column with consistent spacing.', aliases: ['Flex', 'Layout'] },
	footer: { name: 'Footer', category: 'layout', description: 'Page footer with links and legal text.' },

	// Feedback
	alert: { name: 'Alert', category: 'feedback', description: 'Inline, non-modal status message.', aliases: ['Callout', 'Banner', 'Notification'] },
	toast: { name: 'Toast', category: 'feedback', description: 'Transient notification.', aliases: ['Snackbar', 'Sonner'] },
	progress: { name: 'Progress', category: 'feedback', description: 'Shows completion of a task.', aliases: ['Progress Bar', 'Progress Ring'] },
	spinner: { name: 'Spinner', category: 'feedback', description: 'Indeterminate loading indicator.', aliases: ['Loading', 'Loader'] },
	skeleton: { name: 'Skeleton', category: 'feedback', description: 'Placeholder while content loads.', aliases: ['Placeholder'] },
	'empty-state': { name: 'Empty State', category: 'feedback', description: 'Placeholder shown when there is nothing to display.', aliases: ['Empty'] },
	confetti: { name: 'Confetti', category: 'feedback', description: 'Celebratory burst of particles.', aliases: ['Celebration', 'Fireworks'] },

	// Data display
	avatar: { name: 'Avatar', category: 'data-display', description: 'Image or initials for a user.' },
	badge: { name: 'Badge', category: 'data-display', description: 'Small status or count label.', aliases: ['Tag', 'Pill'] },
	table: { name: 'Table', category: 'data-display', description: 'Tabular data.', aliases: ['Data Table', 'DataGrid'] },
	list: { name: 'List', category: 'data-display', description: 'Styled list of items.', aliases: ['List Group', 'Listbox'] },
	carousel: { name: 'Carousel', category: 'data-display', description: 'Cycle through slides.', aliases: ['Gallery'] },
	'tree-view': { name: 'Tree View', category: 'data-display', description: 'Hierarchical, expandable list.', aliases: ['Tree'] },
	kbd: { name: 'Kbd', category: 'data-display', description: 'Keyboard key hint.' },
	image: { name: 'Image', category: 'data-display', description: 'Image helpers.' },
	meter: { name: 'Meter', category: 'data-display', description: 'A scalar value within a known range.' },
	chart: { name: 'Chart', category: 'data-display', description: 'Data visualisation.' },
	typography: { name: 'Typography', category: 'data-display', description: 'Styled headings, paragraphs and text helpers.', aliases: ['Heading', 'Text', 'Prose'] },
	'code-block': { name: 'Code Block', category: 'data-display', description: 'Displays source code, usually with copy or highlighting.', aliases: ['Code Snippet', 'Code'] },
	timeline: { name: 'Timeline', category: 'data-display', description: 'Events laid out along a vertical or horizontal line.' },
	marquee: { name: 'Marquee', category: 'data-display', description: 'Content that scrolls continuously.' },
	'qr-code': { name: 'QR Code', category: 'data-display', description: 'Renders a QR code from a value.' },
	'virtual-list': { name: 'Virtual List', category: 'data-display', description: 'Renders only the visible rows of a long list.', aliases: ['Virtual Scroll', 'Infinite Scroll'] },
	map: { name: 'Map', category: 'data-display', description: 'Interactive geographic map with layers and markers.' },
	icon: { name: 'Icon', category: 'data-display', description: 'Renders an icon from a set or an SVG path.' },
	'node-editor': { name: 'Node Editor', category: 'data-display', description: 'Interactive graph of nodes and edges for flowcharts, diagrams and visual editors.', aliases: ['Flow', 'Diagram', 'Node Graph'] },
	'scene-3d': { name: '3D Scene', category: 'data-display', description: 'Interactive 3D scene rendered with WebGL or WebGPU.', aliases: ['3D', 'WebGL', 'Three.js'] },
	'animated-value': { name: 'Animated Value', category: 'data-display', description: 'Number or value that animates when it changes.', aliases: ['Number Flow', 'Counter', 'Ticker'] },
	markdown: { name: 'Markdown', category: 'data-display', description: 'Renders Markdown text as HTML or components.', aliases: ['Markdown Renderer'] },
	chat: { name: 'Chat', category: 'data-display', description: 'Building blocks for a conversation: messages, bubbles, attachments and a composer.', aliases: ['Message', 'Chat Bubble', 'Chat Log', 'AI Chat'] },

	// Date & Time
	calendar: { name: 'Calendar', category: 'date-time', description: 'Inline month view for picking dates.' },
	'date-picker': { name: 'Date Picker', category: 'date-time', description: 'Field + popup for choosing a date.', aliases: ['Datepicker'] },
	'range-calendar': { name: 'Range Calendar', category: 'date-time', description: 'Inline month view for picking a date range.' },
	'date-range-picker': { name: 'Date Range Picker', category: 'date-time', description: 'Choose a start and end date.' },
	'time-picker': { name: 'Time Picker', category: 'date-time', description: 'Choose a time.', aliases: ['Time Field'] },
	'date-field': { name: 'Date Field', category: 'date-time', description: 'Segmented keyboard-editable date input.' },
	'date-range-field': { name: 'Date Range Field', category: 'date-time', description: 'Segmented keyboard-editable start and end date input.' },
	'time-range-field': { name: 'Time Range Field', category: 'date-time', description: 'Segmented keyboard-editable start and end time input.' },
	timer: { name: 'Timer', category: 'date-time', description: 'Counts up or down, or shows a relative time.', aliases: ['Countdown', 'Relative Time'] },
	'event-calendar': { name: 'Event Calendar', category: 'date-time', description: 'Day, week or month views of scheduled events.', aliases: ['Scheduler', 'Agenda', 'Planner'] },
	gantt: { name: 'Gantt Chart', category: 'date-time', description: 'Tasks laid out on a timeline with durations and dependencies.', aliases: ['Gantt', 'Project Timeline'] },

	// Utilities
	portal: { name: 'Portal', category: 'utilities', description: 'Render content elsewhere in the DOM.' },
	'visually-hidden': { name: 'Visually Hidden', category: 'utilities', description: 'Hidden visually, available to screen readers.' },
	'focus-trap': { name: 'Focus Trap', category: 'utilities', description: 'Keep focus inside a region.' },
	'theme-switcher': { name: 'Theme Switcher', category: 'utilities', description: 'Toggle light/dark or themes.', aliases: ['Dark Mode', 'Light Switch'] },
	'drag-and-drop': { name: 'Drag and Drop', category: 'utilities', description: 'Reorder or move items by dragging them.', aliases: ['Sortable', 'Draggable', 'DnD'] },
	clipboard: { name: 'Clipboard', category: 'utilities', description: 'Copy to clipboard helpers.' },
	'locale-provider': { name: 'Locale Provider', category: 'utilities', description: 'Sets locale, direction or environment for descendant components.', aliases: ['Locale', 'Environment Provider', 'Settings'] },
	i18n: { name: 'Internationalization', category: 'utilities', description: 'Translates interface text and formats messages per locale.', aliases: ['i18n', 'Translations', 'Localization'] },
	hotkeys: { name: 'Hotkeys', category: 'utilities', description: 'Binds keyboard shortcuts to actions.', aliases: ['Keyboard Shortcuts', 'Shortcut'] },
	gestures: { name: 'Gestures', category: 'utilities', description: 'Recognises swipe, pinch, pan or long-press gestures.', aliases: ['Swipe', 'Touch', 'Pinch'] },
	animation: { name: 'Animation', category: 'utilities', description: 'Animates elements as they enter, leave or move.', aliases: ['Motion', 'Auto Animate'] },
	effects: { name: 'Visual Effects', category: 'utilities', description: 'Decorative effects such as tilt, shine or shimmer.', aliases: ['Shine', 'Tilt', 'Shimmer'] },
	'deferred-render': { name: 'Deferred Render', category: 'utilities', description: 'Renders its children later: only in the browser, or once they are needed or in view.', aliases: ['Client Only', 'Lazy', 'Lazy Mount'] },
	format: { name: 'Format', category: 'utilities', description: 'Formats a number, size, date or time for the current locale.', aliases: ['Format Number', 'Format Byte', 'Format Time'] },
	storage: { name: 'Storage', category: 'utilities', description: 'Keeps a value in sync with localStorage or sessionStorage.', aliases: ['Local Storage', 'Session Storage'] },
	'cookie-consent': { name: 'Cookie Consent', category: 'utilities', description: 'Asks visitors for tracking consent and remembers the choice.', aliases: ['Cookie Banner', 'Consent Manager'] },
} as const satisfies Record<string, ComponentDefinition>

export type ComponentId = keyof typeof components

export const componentIds = Object.keys(components) as ComponentId[]
