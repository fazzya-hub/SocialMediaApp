import React from 'react';
import { StyleSheet, View, Dimensions } from 'react-native';
import MapView, { Marker } from 'react-native-maps';

export default function MapWidget({ region }) {
  if (!region) return null;

  return (
    <View style={styles.mapWrapper}>
      <MapView style={styles.map} region={region}>
        <Marker coordinate={region} title="Titik Koordinat GPS Anda" />
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  mapWrapper: { width: '100%', height: 200, borderRadius: 10, overflow: 'hidden', marginVertical: 15, borderWidth: 1, borderColor: '#ddd' },
  map: { width: Dimensions.get('window').width - 40, height: 200 },
});