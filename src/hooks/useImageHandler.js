import { useState } from 'react';
import { Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import * as ImageManipulator from 'expo-image-manipulator';
import * as MediaLibrary from 'expo-media-library'; 

export function useImageHandler() {
  const [image, setImage] = useState(null);

  const handlePickImage = async (useCamera = false) => {
    let permission = useCamera 
      ? await ImagePicker.requestCameraPermissionsAsync()
      : await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      Alert.alert("Akses Gagal", "Aplikasi tidak diizinkan membuka media.");
      return;
    }

    let result = useCamera 
      ? await ImagePicker.launchCameraAsync({ quality: 1 })
      : await ImagePicker.launchImageLibraryAsync({ quality: 1 });

    if (!result.canceled) {
      const manipulated = await ImageManipulator.manipulateAsync(
        result.assets[0].uri,
        [{ resize: { width: 800 } }],
        { compress: 0.7, format: ImageManipulator.SaveFormat.JPEG }
      );
      
      setImage(manipulated.uri);

      if (useCamera) {
        const { status } = await MediaLibrary.requestPermissionsAsync();
        if (status === 'granted') {
          await MediaLibrary.createAssetAsync(manipulated.uri);
          Alert.alert("Media Library", "Foto berhasil dicadangkan ke galeri internal HP!");
        }
      }
    }
  };

  return { image, setImage, handlePickImage };
}