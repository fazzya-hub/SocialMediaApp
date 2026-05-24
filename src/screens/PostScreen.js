import React, { useState, useContext } from 'react'; 
import { StyleSheet, Text, View, TextInput, Button, Image, Alert, ScrollView } from 'react-native';
import * as FileSystem from 'expo-file-system/legacy'; 
import { PostContext } from '../context/PostContext';
import { useImageHandler } from '../hooks/useImageHandler';
import { useDeviceLocation } from '../hooks/useDeviceLocation';
import MapWidget from '../components/MapWidget';

export default function PostScreen({ navigation }) {
  const [caption, setCaption] = useState(''); 
  
  const { addPost } = useContext(PostContext); 

  const { image, setImage, handlePickImage } = useImageHandler();
  const { locationText, region, loading, fetchLocation, setLocationText, setRegion } = useDeviceLocation();

  const cacheToLocalFileSystem = async (payload) => {
    const fileUri = FileSystem.documentDirectory + 'post_backup.json';
    try {
      await FileSystem.writeAsStringAsync(fileUri, JSON.stringify(payload));
      const text = await FileSystem.readAsStringAsync(fileUri);
      console.log("=== FILE SYSTEM VERIFIED ===", JSON.parse(text));
    } catch (err) {
      console.log("File System Error:", err);
    }
  };

  const onPublish = () => {
    if (!caption || !image) {
      Alert.alert("Error", "Caption dan gambar wajib diisi!");
      return;
    }

    const payload = {
      username: "Faraz Thifal",
      caption,
      image,
      location: locationText,
      totalLikes: Math.floor(Math.random() * 25) + 1
    };

    cacheToLocalFileSystem(payload);
    
    addPost(payload); 

    Alert.alert("Berhasil", "Postingan kamu dikirim!");
    
    setCaption('');
    setImage(null);
    setRegion(null);
    setLocationText('Lokasi belum diambil');
    
    navigation.navigate('Home');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Buat Postingan Baru</Text>
      <TextInput style={styles.input} placeholder="Tulis cerita kamu..." value={caption} onChangeText={setCaption} multiline />

      <View style={styles.rowButtons}>
        <Button title=" Kamera" onPress={() => handlePickImage(true)} color="#28a745" />
        <Button title=" Galeri" onPress={() => handlePickImage(false)} />
      </View>

      {image && <Image source={{ uri: image }} style={styles.previewImage} />}

      <View style={styles.locationContainer}>
        <Text style={styles.locationText}> {locationText}</Text>
        <Button title={loading ? "Mencari..." : "Dapatkan Titik GPS"} onPress={fetchLocation} color="#ffc107" disabled={loading} />
      </View>

      <MapWidget region={region} />

      <View style={{ marginTop: 15, marginBottom: 30 }}>
        <Button title="Publish Kiriman" onPress={onPublish} color="#2f95dc" />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: '#fff', flexGrow: 1 },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 15 },
  input: { borderBottomWidth: 1, borderBottomColor: '#ccc', padding: 8, marginBottom: 20 },
  rowButtons: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: 15 },
  previewImage: { width: '100%', height: 200, borderRadius: 10, marginVertical: 10, resizeMode: 'cover' },
  locationContainer: { backgroundColor: '#f9f9f9', padding: 15, borderRadius: 8, marginVertical: 10 },
  locationText: { marginBottom: 10, fontSize: 14, color: '#555' }
});