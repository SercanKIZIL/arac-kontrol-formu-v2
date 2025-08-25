import React, { useState, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert, Image, ActivityIndicator, Linking, Platform } from 'react-native';
import * as Haptics from 'expo-haptics';
import { Camera } from 'expo-camera';
import * as ImagePicker from 'expo-image-picker';
import * as MediaLibrary from 'expo-media-library';

export default function PhotoCapture({ onPhotoTaken, onPhotoRemoved }) {
  const [hasPermission, setHasPermission] = useState(null);
  const [type, setType] = useState(Camera.Constants.Type.back);
  const [capturedImage, setCapturedImage] = useState(null);
  const [showCamera, setShowCamera] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const cameraRef = useRef(null);
  const fileInputRef = useRef(null);

  // Web platformu kontrolü
  const isWeb = Platform.OS === 'web';

  // Kamera izni isteme
  const requestCameraPermission = async () => {
    if (isWeb) return true; // Web'de dosya yükleme kullanacağız
    
    try {
      const { status } = await Camera.requestCameraPermissionsAsync();
      setHasPermission(status === 'granted');
      return status === 'granted';
    } catch (error) {
      console.error('Kamera izni alınırken hata:', error);
      return false;
    }
  };

  // Galeri izni isteme
  const requestMediaLibraryPermission = async () => {
    if (isWeb) return true; // Web'de dosya yükleme kullanacağız
    
    try {
      const { status } = await MediaLibrary.requestPermissionsAsync();
      return status === 'granted';
    } catch (error) {
      console.error('Galeri izni alınırken hata:', error);
      return false;
    }
  };

  // Web için dosya yükleme
  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const imageUri = e.target.result;
        setCapturedImage(imageUri);
        onPhotoTaken(imageUri);
      };
      reader.readAsDataURL(file);
    }
  };

  // Kamera açma
  const openCamera = async () => {
    if (isWeb) {
      // Web'de dosya yükleme dialogunu aç
      fileInputRef.current?.click();
      return;
    }
    
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    
    const permission = await requestCameraPermission();
    if (permission) {
      setShowCamera(true);
    } else {
      Alert.alert(
        'İzin Gerekli', 
        'Kamera erişimi için izin gereklidir. Ayarlardan kamera iznini etkinleştirin.',
        [
          { text: 'Tamam', style: 'default' },
          { text: 'Ayarlar', onPress: () => Linking.openSettings() }
        ]
      );
    }
  };

  // Galeri açma
  const openGallery = async () => {
    if (isWeb) {
      // Web'de dosya yükleme dialogunu aç
      fileInputRef.current?.click();
      return;
    }
    
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setIsLoading(true);
    
    try {
      const permission = await requestMediaLibraryPermission();
      if (permission) {
        const result = await ImagePicker.launchImageLibraryAsync({
          mediaTypes: ImagePicker.MediaTypeOptions.Images,
          allowsEditing: true,
          aspect: [4, 3],
          quality: 0.8,
        });

        if (!result.canceled && result.assets[0]) {
          const imageUri = result.assets[0].uri;
          setCapturedImage(imageUri);
          onPhotoTaken(imageUri);
          await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        }
      } else {
        Alert.alert(
          'İzin Gerekli', 
          'Galeri erişimi için izin gereklidir. Ayarlardan galeri iznini etkinleştirin.',
          [
            { text: 'Tamam', style: 'default' },
            { text: 'Ayarlar', onPress: () => Linking.openSettings() }
          ]
        );
      }
    } catch (error) {
      console.error('Galeri açılırken hata:', error);
      Alert.alert('Hata', 'Galeri açılırken bir hata oluştu.');
    } finally {
      setIsLoading(false);
    }
  };

  // ... existing code ...
} 