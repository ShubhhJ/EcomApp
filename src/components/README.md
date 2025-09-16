# Reusable Components

This folder contains reusable React Native components for the EcomApp project.

## Components

### MapView
A reusable map component with geolocation functionality.

**Props:**
- `latitude?: number` - Initial latitude (default: 40.7128)
- `longitude?: number` - Initial longitude (default: -74.0060)
- `markers?: Array` - Array of marker objects with latitude, longitude, title, description
- `height?: number` - Map height in pixels (default: 300)

**Usage:**
```tsx
import { MapView } from '../components';

<MapView
  latitude={40.7128}
  longitude={-74.0060}
  markers={[
    {
      latitude: 40.7128,
      longitude: -74.0060,
      title: 'Location',
      description: 'Description'
    }
  ]}
  height={300}
/>
```

### Button
A customizable button component with multiple variants and sizes.

**Props:**
- `title: string` - Button text
- `onPress: () => void` - Press handler
- `variant?: 'primary' | 'secondary' | 'outline'` - Button style variant
- `size?: 'small' | 'medium' | 'large'` - Button size
- `disabled?: boolean` - Disabled state
- `style?: ViewStyle` - Custom styles
- `textStyle?: TextStyle` - Custom text styles
- `icon?: React.ReactNode` - Icon component

**Usage:**
```tsx
import { Button } from '../components';

<Button
  title="Start trip →"
  onPress={handleStartTrip}
  variant="primary"
  size="large"
/>
```

### Card
A reusable card container with shadow and customizable padding.

**Props:**
- `children: React.ReactNode` - Card content
- `style?: ViewStyle` - Custom styles
- `padding?: number` - Card padding (default: 16)
- `margin?: number` - Card margin (default: 0)
- `shadow?: boolean` - Show shadow (default: true)

**Usage:**
```tsx
import { Card } from '../components';

<Card padding={16} margin={8}>
  <Text>Card content</Text>
</Card>
```

### InfoRow
A row component for displaying label-value pairs with optional icons and actions.

**Props:**
- `label: string` - Row label
- `value: string` - Row value
- `icon?: string` - Material icon name
- `onPress?: () => void` - Press handler
- `isLink?: boolean` - Style as link
- `showNewTag?: boolean` - Show "new" tag

**Usage:**
```tsx
import { InfoRow } from '../components';

<InfoRow
  label="Shipment number"
  value="4521095623"
  showNewTag={true}
/>
```

### Header
A customizable header component with back button and title.

**Props:**
- `title?: string` - Header title
- `showBackButton?: boolean` - Show back button
- `onBackPress?: () => void` - Back button handler
- `rightComponent?: React.ReactNode` - Right side component
- `backgroundColor?: string` - Header background color
- `textColor?: string` - Text color

**Usage:**
```tsx
import { Header } from '../components';

<Header
  title="Shipment Details"
  showBackButton
  onBackPress={() => navigation.goBack()}
/>
```

### Divider
A simple divider component for separating content.

**Props:**
- `color?: string` - Divider color (default: '#E5E7EB')
- `thickness?: number` - Divider thickness (default: 1)
- `margin?: number` - Vertical margin (default: 0)
- `style?: ViewStyle` - Custom styles

**Usage:**
```tsx
import { Divider } from '../components';

<Divider color="#E5E7EB" thickness={1} margin={8} />
```

## Installation Requirements

Make sure to install the required dependencies:

```bash
npm install react-native-maps react-native-geolocation-service @react-native-community/geolocation react-native-vector-icons
```

For iOS, you'll need to add the following to your `Info.plist`:

```xml
<key>NSLocationWhenInUseUsageDescription</key>
<string>This app needs access to location when open.</string>
<key>NSLocationAlwaysAndWhenInUseUsageDescription</key>
<string>This app needs access to location when open and in the background.</string>
```

For Android, add the following permissions to your `AndroidManifest.xml`:

```xml
<uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />
<uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION" />
```
