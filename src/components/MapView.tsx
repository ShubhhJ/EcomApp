import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Text, Platform } from 'react-native';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';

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

const MapViewComponent: React.FC<MapViewComponentProps> = ({
  latitude = 40.7128,
  longitude = -74.0060,
  markers = [],
  height = 300,
}) => {
  const [mapError, setMapError] = useState(false);
  const [mapLoaded, setMapLoaded] = useState(false);

  // Timeout to detect if map fails to load
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!mapLoaded) {
        console.warn('MapView timeout - map did not load within 10 seconds');
        setMapError(true);
      }
    }, 10000);

    return () => clearTimeout(timer);
  }, [mapLoaded]);

  const handleMapError = (error: any) => {
    console.error('MapView Error:', error);
    console.warn('MapView failed to load. This might be due to missing API key or network issues.');
    setMapError(true);
  };

  const handleMapReady = () => {
    console.log('Map is ready');
    setMapLoaded(true);
  };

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
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        }}
        showsUserLocation={false}
        showsMyLocationButton={false}
        onMapReady={handleMapReady}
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
          />
        ))}
      </MapView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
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
  },
  fallbackText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#666666',
    marginBottom: 8,
  },
  fallbackSubtext: {
    fontSize: 14,
    color: '#999999',
    textAlign: 'center',
    paddingHorizontal: 20,
  },
});

export default MapViewComponent;
