import React, { useState } from 'react';
import { StyleSheet, Text, View, Button, FlatList, Alert } from 'react-native';
import * as Contacts from 'expo-contacts';
import * as Sharing from 'expo-sharing';
import * as Notifications from 'expo-notifications';
import * as FileSystem from 'expo-file-system/legacy'; 

export default function ProfileScreen() {
  const [contacts, setContacts] = useState([]);

  const triggerNotification = async () => {
    const { status } = await Notifications.requestPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert("Ditolak", "Aplikasi butuh izin notifikasi lokal.");
      return;
    }

    Alert.alert("Simulasi Berjalan", "Tunggu 2 detik, simulasi chat masuk akan muncul...");

    await Notifications.scheduleNotificationAsync({
      content: {
        title: "💬 Pesan Masuk Baru!",
        body: "Yohan: 'Faraz, lo jadi ikut kumpul angkatan besok gak?'",
        sound: true,
      },
      trigger: { seconds: 2 },
    });
  };

  const loadDeviceContacts = async () => {
    const { status } = await Contacts.requestPermissionsAsync();
    if (status === 'granted') {
      const { data } = await Contacts.getContactsAsync({
        fields: [Contacts.Fields.PhoneNumbers],
      });
      if (data.length > 0) setContacts(data.slice(0, 5));
    } else {
      Alert.alert("Izin Ditolak", "Gagal membaca daftar kontak ponsel.");
    }
  };

  const openShareDialog = async () => {
    try {
      const isAvailable = await Sharing.isAvailableAsync();
      if (!isAvailable) {
        Alert.alert("Error", "Fitur sharing bawaan tidak didukung di sistem ini.");
        return;
      }

      const path = FileSystem.cacheDirectory + 'ShareProfile.txt';
      
      await FileSystem.writeAsStringAsync(path, "Halo! Ini lampiran dokumen profil dari aplikasi Faraz Thifal.");
      
      await Sharing.shareAsync(path, { dialogTitle: 'Bagikan Profil Mahasiswa Informatika' });
    } catch (error) {
      console.log("Sharing Error:", error);
      Alert.alert("Gagal Share", "Terjadi kesalahan saat memproses dokumen.");
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.profileHeader}>
        <View style={styles.avatar}><Text style={{color:'#fff', fontWeight:'bold', fontSize: 18}}>FT</Text></View>
        <Text style={styles.name}>Faraz Thifal</Text>
        <Text style={styles.bio}>D3 Sistem Informasi | UPNVJ</Text>
      </View>

      <View style={styles.btnGroup}>
        <Button title=" Picu Simulasi Chat (Notif)" onPress={triggerNotification} color="#28a745" />
        <View style={{ marginVertical: 5 }} />
        <Button title=" Buka Dialog Share Berkas" onPress={openShareDialog} color="#17a2b8" />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Buku Telepon Internal</Text>
        <Button title="Muat Kontak HP" onPress={loadDeviceContacts} color="#6c757d" />
        <FlatList
          data={contacts}
          keyExtractor={(item) => item.id}
          style={{ marginTop: 10 }}
          renderItem={({ item }) => (
            <View style={styles.item}>
              <Text style={{fontWeight:'600'}}>{item.name}</Text>
              <Text style={{color:'gray'}}>{item.phoneNumbers ? item.phoneNumbers[0].number : '-'}</Text>
            </View>
          )}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  profileHeader: { alignItems: 'center', marginBottom: 20 },
  avatar: { width: 70, height: 70, borderRadius: 35, backgroundColor: '#2f95dc', justifyContent: 'center', alignItems: 'center', marginBottom: 10 },
  name: { fontSize: 20, fontWeight: 'bold' },
  bio: { color: 'gray' },
  btnGroup: { marginVertical: 15 },
  section: { flex: 1, marginTop: 10 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 8 },
  item: { paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#eee' }
});