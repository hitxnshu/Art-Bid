# Common Components

This directory contains reusable UI components used throughout the ArtBid application.

## Button Component

A versatile button component with multiple variants and hover effects.

### Usage

```jsx
import Button from './components/common/Button';

// Primary button (default)
<Button variant="primary" onClick={handleClick}>
  Click Me
</Button>

// Outline button
<Button variant="outline">
  Learn More
</Button>

// Secondary button
<Button variant="secondary">
  Cancel
</Button>

// Submit button
<Button type="submit" variant="primary">
  Submit Form
</Button>

// Disabled button
<Button disabled>
  Disabled
</Button>
```

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `children` | `ReactNode` | - | Button content |
| `variant` | `'primary' \| 'outline' \| 'secondary'` | `'primary'` | Button style variant |
| `onClick` | `function` | - | Click handler |
| `type` | `'button' \| 'submit' \| 'reset'` | `'button'` | Button type |
| `className` | `string` | `''` | Additional CSS classes |
| `disabled` | `boolean` | `false` | Disabled state |

### Variants

- **Primary**: Red gradient background (#e94560), white text
- **Outline**: Transparent background with red border, fills on hover
- **Secondary**: Dark background (#1a1a2e), white text

### Features

- Smooth hover animations (translateY and box-shadow)
- 0.3s transition effects
- Disabled state styling
- Fully accessible with keyboard navigation
- Responsive design

## Card Component

A flexible card container with optional hover lift effect.

### Usage

```jsx
import Card from './components/common/Card';

// Basic card
<Card>
  <div style={{ padding: '20px' }}>
    <h3>Card Title</h3>
    <p>Card content goes here</p>
  </div>
</Card>

// Hoverable card with lift effect
<Card hoverable>
  <img src="image.jpg" alt="Card image" />
  <div style={{ padding: '20px' }}>
    <h3>Hoverable Card</h3>
    <p>This card lifts on hover</p>
  </div>
</Card>

// Card with custom styling
<Card hoverable className="custom-card">
  <div>Custom styled card</div>
</Card>
```

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `children` | `ReactNode` | - | Card content |
| `hoverable` | `boolean` | `false` | Enable hover lift effect |
| `className` | `string` | `''` | Additional CSS classes |

### Features

- White background with subtle shadow
- Rounded corners (10px border-radius)
- Optional hover lift effect (translateY -10px)
- Smooth transitions (0.3s ease)
- Overflow hidden for clean image display
- Flexible content layout

## Styling

Both components use CSS Modules for scoped styling and CSS custom properties (variables) for consistent theming.

### CSS Variables Used

- `--primary-color`: #e94560
- `--primary-hover`: #d63553
- `--secondary-color`: #1a1a2e
- `--white`: #fff
- `--radius-pill`: 30px (buttons)
- `--radius-md`: 10px (cards)
- `--shadow-md`: 0 5px 15px rgba(0, 0, 0, 0.1)
- `--transition-normal`: 0.3s ease

## Examples

### Auction Item Card

```jsx
<Card hoverable>
  <img src={auctionImage} alt={title} />
  <div style={{ padding: '20px' }}>
    <h3>{title}</h3>
    <p>Current Bid: ${currentBid}</p>
    <Button variant="primary">Place Bid</Button>
  </div>
</Card>
```

### Artist Profile Card

```jsx
<Card hoverable>
  <img src={artistImage} alt={artistName} />
  <div style={{ padding: '20px' }}>
    <h3>{artistName}</h3>
    <p>{specialty}</p>
    <Button variant="outline">View Profile</Button>
  </div>
</Card>
```

### Call-to-Action Section

```jsx
<div className="cta-section">
  <h2>Ready to Start Bidding?</h2>
  <div className="button-group">
    <Button variant="primary">Sign Up Now</Button>
    <Button variant="outline">Learn More</Button>
  </div>
</div>
```

## Testing

Both components include unit tests. Run tests with:

```bash
npm test Button.test.jsx
npm test Card.test.jsx
```

## Accessibility

- Buttons are keyboard accessible and support focus states
- Proper semantic HTML elements used
- ARIA attributes can be passed via props
- Color contrast meets WCAG AA standards
