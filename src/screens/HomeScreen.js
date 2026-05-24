import React, { useState, useContext } from 'react'; 
import { StyleSheet, Text, View, FlatList, Image, Alert, ActivityIndicator } from 'react-native';
import { PostContext } from '../context/PostContext'; 
import { useAccelerometer } from '../hooks/useAccelerometer';
import { formatRupiah } from '../utils/formatCurrency';

export default function HomeScreen() {
  const { posts } = useContext(PostContext); 
  const [refreshing, setRefreshing] = useState(false);

  useAccelerometer(() => {
    setRefreshing(true);
    Alert.alert("Sensor Aktif 🚀", "Merespon guncangan perangkat: Memperbarui kiriman feed...");
    setTimeout(() => setRefreshing(false), 1500);
  });

  return (
    <View style={styles.container}>
      <Text style={styles.headerTitle}>Social Feed</Text>
      {refreshing && <ActivityIndicator size="small" color="#2f95dc" style={{ marginBottom: 10 }} />}
      
      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.username}>{item.username}</Text>
            <Text style={styles.location}>📍 {item.location}</Text>
            {item.image && <Image source={{ uri: item.image }} style={styles.imagePost} />}
            <Text style={styles.caption}>{item.caption}</Text>
            <Text style={styles.fund}>Interaksi: {formatRupiah(item.totalLikes * 2000)}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', padding: 10 },
  headerTitle: { fontSize: 22, fontWeight: 'bold', marginBottom: 10 },
  card: { backgroundColor: '#fff', padding: 15, borderRadius: 10, marginBottom: 15 },
  username: { fontWeight: 'bold', fontSize: 16 },
  location: { fontSize: 12, color: 'gray', marginBottom: 5 },
  imagePost: { width: '100%', height: 250, borderRadius: 8, marginVertical: 8, resizeMode: 'cover' },
  caption: { fontSize: 14, color: '#444' },
  fund: { fontSize: 13, fontWeight: '600', color: '#2f95dc', marginTop: 5 },
});