# Custom Hooks

## useSearch

A custom hook for filtering items based on a search query across multiple fields.

### Usage

```jsx
import useSearch from './hooks/useSearch';

function ArtistPage() {
  const artists = [...]; // Your data
  const { query, setQuery, filteredItems } = useSearch(
    artists,
    ['name', 'country', 'style', 'description']
  );

  return (
    <div>
      <input 
        value={query} 
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search artists..."
      />
      {filteredItems.map(artist => (
        <div key={artist.id}>{artist.name}</div>
      ))}
    </div>
  );
}
```

### Parameters
- `items` (Array): Array of items to search through
- `searchFields` (Array): Array of field names to search in (supports nested fields with dot notation)

### Returns
- `query` (String): Current search query
- `setQuery` (Function): Function to update search query
- `filteredItems` (Array): Filtered items based on query

## useScrollAnimation

A custom hook for triggering fade-in animations when elements scroll into view using Intersection Observer.

### Usage

```jsx
import useScrollAnimation from './hooks/useScrollAnimation';

function AnimatedCard() {
  const { isVisible, elementRef } = useScrollAnimation(0.1, true);

  return (
    <div 
      ref={elementRef}
      className={isVisible ? 'fade-in' : ''}
    >
      Content that fades in on scroll
    </div>
  );
}
```

### Parameters
- `threshold` (Number, default: 0.1): Percentage of element visibility to trigger (0-1)
- `triggerOnce` (Boolean, default: true): Whether to trigger animation only once

### Returns
- `isVisible` (Boolean): Whether the element is visible in viewport
- `elementRef` (Ref): Ref to attach to the element you want to observe
