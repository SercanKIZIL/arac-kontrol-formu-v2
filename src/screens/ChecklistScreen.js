import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { globalStyles } from '../styles/global';
import { checkItems, categories } from '../data/checkItems';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function ChecklistScreen() {
  const [driverName, setDriverName] = useState('');
  const [vehiclePlate, setVehiclePlate] = useState('');
  const [checkedItems, setCheckedItems] = useState(new Set());

  const toggleItem = (itemId) => {
    const newCheckedItems = new Set(checkedItems);
    if (newCheckedItems.has(itemId)) {
      newCheckedItems.delete(itemId);
    } else {
      newCheckedItems.add(itemId);
    }
    setCheckedItems(newCheckedItems);
  };

  const handleSave = async () => {
    // Veri kontrolü
    if (!driverName.trim()) {
      Alert.alert('Hata', 'Lütfen şoför adını girin');
      return;
    }
    
    if (!vehiclePlate.trim()) {
      Alert.alert('Hata', 'Lütfen araç plakasını girin');
      return;
    }
    
    if (checkedItems.size === 0) {
      Alert.alert('Hata', 'Lütfen en az bir kontrol maddesi seçin');
      return;
    }

    try {
      // Mevcut kayıtları al
      const existingRecords = await AsyncStorage.getItem('checklist_records');
      const records = existingRecords ? JSON.parse(existingRecords) : [];

      // Yeni kayıt oluştur
      const newRecord = {
        id: Date.now().toString(),
        driverName: driverName.trim(),
        vehiclePlate: vehiclePlate.trim(),
        date: new Date().toISOString(),
        items: checkItems.map(item => ({
          id: item.id,
          name: item.name,
          category: item.category,
          checked: checkedItems.has(item.id)
        }))
      };

      // Kayıtları güncelle
      const updatedRecords = [newRecord, ...records];
      await AsyncStorage.setItem('checklist_records', JSON.stringify(updatedRecords));

      // Başarı mesajı
      Alert.alert(
        'Başarılı',
        'Kontrol listesi kaydedildi!',
        [
          {
            text: 'Tamam',
            onPress: () => {
              // Formu temizle
              setDriverName('');
              setVehiclePlate('');
              setCheckedItems(new Set());
            }
          }
        ]
      );

    } catch (error) {
      console.error('Kaydetme hatası:', error);
      Alert.alert('Hata', 'Kaydetme sırasında bir hata oluştu');
    }
  };

  const getCategoryColor = (category) => {
    const colors = {
      'Görüş': '#4CAF50',
      'Motor': '#FF9800',
      'Frenler': '#F44336',
      'Lastikler': '#2196F3',
      'İç Mekan': '#9C27B0',
      'Güvenlik': '#FF5722',
      'Belgeler': '#607D8B'
    };
    return colors[category] || '#757575';
  };

  return (
    <ScrollView style={globalStyles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Otobüs Kontrol Listesi</Text>
      </View>

      <View style={styles.inputSection}>
        <Text style={styles.label}>Şoför Adı:</Text>
        <TextInput
          style={styles.input}
          value={driverName}
          onChangeText={setDriverName}
          placeholder="Şoför adını girin"
        />

        <Text style={styles.label}>Araç Plakası:</Text>
        <TextInput
          style={styles.input}
          value={vehiclePlate}
          onChangeText={setVehiclePlate}
          placeholder="Araç plakasını girin"
        />
      </View>

      <View style={styles.checklistSection}>
        <Text style={styles.sectionTitle}>Kontrol Listesi</Text>
        
        {/* Progress Bar */}
        <View style={styles.progressContainer}>
          <Text style={styles.progressText}>
            Tamamlanan: {checkedItems.size}/{checkItems.length} (%{Math.round((checkedItems.size / checkItems.length) * 100)})
          </Text>
          <View style={styles.progressBar}>
            <View 
              style={[
                styles.progressFill, 
                { width: `${(checkedItems.size / checkItems.length) * 100}%` }
              ]} 
            />
          </View>
        </View>
        
        <View style={styles.checklistContainer}>
          {checkItems.map((item) => (
            <View key={item.id} style={styles.checklistItem}>
              <TouchableOpacity
                style={styles.checkbox}
                onPress={() => toggleItem(item.id)}
              >
                <View style={[
                  styles.checkboxInner,
                  checkedItems.has(item.id) && styles.checkboxChecked
                ]}>
                  {checkedItems.has(item.id) && (
                    <Text style={styles.checkmark}>✓</Text>
                  )}
                </View>
              </TouchableOpacity>
              
              <View style={styles.itemContent}>
                <Text style={styles.itemName}>{item.name}</Text>
                <View style={[
                  styles.categoryTag,
                  { backgroundColor: getCategoryColor(item.category) }
                ]}>
                  <Text style={styles.categoryText}>{item.category}</Text>
                </View>
              </View>
            </View>
          ))}
        </View>
      </View>

      <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
        <Text style={styles.saveButtonText}>Kaydet</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  header: {
    padding: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
  },
  inputSection: {
    padding: 20,
    backgroundColor: '#fff',
    marginBottom: 10,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#fff',
    marginBottom: 16,
  },
  checklistSection: {
    backgroundColor: '#fff',
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  checklistContainer: {
    padding: 10,
  },
  checklistItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  checkbox: {
    marginRight: 15,
  },
  checkboxInner: {
    width: 24,
    height: 24,
    borderWidth: 2,
    borderColor: '#007AFF',
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxChecked: {
    backgroundColor: '#007AFF',
  },
  checkmark: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  itemContent: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  itemName: {
    fontSize: 16,
    color: '#333',
    flex: 1,
  },
  categoryTag: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginLeft: 10,
  },
  categoryText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  saveButton: {
    backgroundColor: '#4CAF50',
    padding: 15,
    borderRadius: 8,
    margin: 20,
    alignItems: 'center',
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  progressContainer: {
    padding: 15,
    backgroundColor: '#f8f9fa',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  progressText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
    textAlign: 'center',
  },
  progressBar: {
    height: 8,
    backgroundColor: '#e0e0e0',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#4CAF50',
  },
}); 