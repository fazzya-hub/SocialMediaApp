import { useState } from 'react';
import { Alert } from 'react-native';
import * as Location from 'expo-location';

export function useDeviceLocation() {
  const [locationText, setLocationText] = useState('Lokasi belum diambil');
  const [region, setRegion] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchLocation = async () => {
    setLoading(true);
    let { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert("Izin Ditolak", "Gagal mendapatkan akses koordinat GPS.");
      setLoading(false);
      return;
    }

    let currentPos = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.High });
    
    const newRegion = {
      latitude: currentPos.coords.latitude,
      longitude: currentPos.coords.longitude,
      latitudeDelta: 0.005,
      longitudeDelta: 0.005,
    };
    setRegion(newRegion);

    let geocode = await Location.reverseGeocodeAsync({
      latitude: currentPos.coords.latitude,
      longitude: currentPos.coords.longitude
    });

    if (geocode.length > 0) {
      let addr = geocode[0];
      setLocationText(`${addr.street || 'Jl. Umum'}, ${addr.city || addr.subregion}`);
    } else {
      setLocationText(`Lat: ${currentPos.coords.latitude}, Lon: ${currentPos.coords.longitude}`);
    }
    setLoading(false);
  };

  return { locationText, region, loading, fetchLocation, setLocationText, setRegion };
}