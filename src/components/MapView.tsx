import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Text, Platform } from 'react-native';

interface MapViewComponentProps {
  latitude?: number;
  longitude?: number;
  markers?: Array<{
    latitude: number;
    longitude: number;
    title?: string;
    description?: string;
  }>;
  height?: number;
}

let MapView: any;
let Marker: any;
let PROVIDER_GOOGLE: any;

try {
  const mapsModule = require('react-native-maps');
  MapView = mapsModule.default;
  Marker = mapsModule.Marker;
  PROVIDER_GOOGLE = mapsModule.PROVIDER_GOOGLE;
} catch (error) {
  console.error('Failed to load react-native-maps:', error);
}

const MapViewComponent: React.FC<MapViewComponentProps> = ({
  latitude = 40.7128,
  longitude = -74.0060,
  markers = [],
  height = 300,
}) => {
  const [mapError, setMapError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [mapLoaded, setMapLoaded] = useState(false);

  // Timeout to detect if map fails to load
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!mapLoaded && MapView) {
        console.warn('MapView timeout - map did not load within 10 seconds');
        setMapError(true);
        setErrorMessage('Map failed to load within timeout period');
      }
    }, 10000);

    return () => clearTimeout(timer);
  }, [mapLoaded]);

  const handleMapError = (error: any) => {
    console.error('MapView Error:', error);
    setMapError(true);
    setErrorMessage(error?.message || 'Unknown map error');
  };

  const handleMapReady = () => {
    console.log('Map is ready');
    setMapLoaded(true);
  };

  if (!MapView) {
    return (
      <View style={[styles.container, styles.fallbackContainer, { height }]}>
        <Text style={styles.fallbackText}>🗺️ Map Library Not Loaded</Text>
        <Text style={styles.fallbackSubtext}>
          React Native Maps module failed to load. Check installation.
        </Text>
      </View>
    );
  }

  // Fallback component when map fails to load
  if (mapError) {
    return (
      <View style={[styles.container, styles.fallbackContainer, { height }]}>
        <Text style={styles.fallbackText}>🗺️ Map Unavailable</Text>
        <Text style={styles.fallbackSubtext}>
          {Platform.OS === 'android' 
            ? 'Please check your Google Maps API key configuration'
            : 'Map service temporarily unavailable'
          }
        </Text>
        {errorMessage ? (
          <Text style={styles.errorText}>Error: {errorMessage}</Text>
        ) : null}
      </View>
    );
  }

  return (
    <View style={[styles.container, { height }]}>
      <MapView
        provider={PROVIDER_GOOGLE}
        style={styles.map}
        region={{
          latitude: latitude,
          longitude: longitude,
          latitudeDelta: 0.0922,
          longitudeDelta: 0.0421,
        }}
        initialRegion={{
          latitude: latitude,
          longitude: longitude,
          latitudeDelta: 0.0922,
          longitudeDelta: 0.0421,
        }}
        showsUserLocation={false}
        showsMyLocationButton={false}
        onMapReady={handleMapReady}
        onError={handleMapError}
        loadingEnabled={true}
        loadingIndicatorColor="#666666"
        loadingBackgroundColor="#eeeeee"
      >
        {markers.map((marker, index) => (
          <Marker
            key={index}
            coordinate={{
              latitude: marker.latitude,
              longitude: marker.longitude,
            }}
            title={marker.title}
            description={marker.description}
            pinColor={index === 0 ? 'red' : 'blue'}
          />
        ))}
      </MapView>
      
      {!mapLoaded && !mapError && (
        <View style={styles.loadingOverlay}>
          <Text style={styles.loadingText}>Loading map...</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    position: 'relative',
  },
  map: {
    flex: 1,
  },
  fallbackContainer: {
    backgroundColor: '#f5f5f5',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    padding: 20,
  },
  fallbackText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#666666',
    marginBottom: 8,
    textAlign: 'center',
  },
  fallbackSubtext: {
    fontSize: 14,
    color: '#999999',
    textAlign: 'center',
    marginBottom: 8,
  },
  errorText: {
    fontSize: 12,
    color: '#ff0000',
    textAlign: 'center',
    marginTop: 8,
  },
  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 16,
    color: '#666666',
    fontWeight: '500',
  },
});

export default MapViewComponent;