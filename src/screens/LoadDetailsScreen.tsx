import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, Dimensions, Modal, Image } from 'react-native';

const LoadDetailsScreen = ({ route }: any) => {
  const { load } = route.params;
  const [modalVisible, setModalVisible] = useState(false);
  // Example static map image (Houston to San Antonio)
const staticMapUrl = 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80';
  return (
    <SafeAreaView style={styles.container}>
      {/* Static Map Image */}
      <Image
        source={{ uri: staticMapUrl }}
        style={styles.mapImage}
        resizeMode="cover"
      />
      {/* Price and Deadhead */}
      <View style={styles.priceSection}>
        <Text style={styles.price}>{load.price}</Text>
        <Text style={styles.deadhead}>{load.deadhead} deadhead</Text>
      </View>
      {/* Route Info */}
      <View style={styles.routeSection}>
        <View style={styles.routeColumn}>
          <View style={styles.dot} />
          <View style={styles.line} />
          <View style={styles.square} />
        </View>
        <View style={styles.routeDetails}>
          <View style={{ marginBottom: 16 }}>
            <Text style={styles.label}>Pickup</Text>
            <Text style={styles.city}>{load.origin}</Text>
            <Text style={styles.time}>{load.originTime}</Text>
          </View>
          <View>
            <Text style={styles.label}>Delivery</Text>
            <Text style={styles.city}>{load.destination}</Text>
            <Text style={styles.time}>{load.destinationTime}</Text>
          </View>
        </View>
      </View>
      {/* Mark as Delivered Button */}
      <TouchableOpacity style={styles.uploadBtn} onPress={() => setModalVisible(true)}>
        <Text style={styles.uploadBtnText}>Mark as Delivered</Text>
      </TouchableOpacity>
      {/* Delivered Modal */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.deliveredTitle}>Load delivered</Text>
            <Text style={styles.deliveredDesc}>In order to pay your carrier, we need you to upload your Proof of Delivery.</Text>
            <TouchableOpacity style={styles.uploadBtn}>
              <Text style={styles.uploadBtnText}>Upload POD</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setModalVisible(false)}>
              <Text style={styles.notNow}>Not now</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const { width } = Dimensions.get('window');
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  mapImage: {
    width: width,
    height: 180,
    backgroundColor: '#eaeaea',
  },
  priceSection: {
    backgroundColor: '#f7f7f7',
    paddingVertical: 18,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  price: {
    color: '#0056ff',
    fontSize: 26,
    fontWeight: 'bold',
    marginRight: 18,
  },
  deadhead: {
    color: '#888',
    fontSize: 15,
    fontWeight: '500',
  },
  routeSection: {
    flexDirection: 'row',
    padding: 20,
    alignItems: 'flex-start',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  routeColumn: {
    alignItems: 'center',
    marginRight: 16,
    width: 18,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#0056ff',
    marginBottom: 2,
  },
  line: {
    width: 2,
    height: 32,
    backgroundColor: '#0056ff',
    marginVertical: 2,
  },
  square: {
    width: 10,
    height: 10,
    backgroundColor: '#222',
    marginTop: 2,
    borderRadius: 2,
  },
  routeDetails: {
    flex: 1,
  },
  label: {
    fontSize: 13,
    color: '#888',
    fontWeight: '500',
    marginBottom: 2,
  },
  city: {
    fontSize: 17,
    fontWeight: '600',
    color: '#222',
  },
  time: {
    fontSize: 13,
    color: '#888',
    marginTop: 2,
  },
  // Modal styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
    padding: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: -2 },
    elevation: 8,
  },
  deliveredTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#222',
  },
  deliveredDesc: {
    fontSize: 15,
    color: '#555',
    textAlign: 'center',
    marginBottom: 18,
  },
  uploadBtn: {
    backgroundColor: '#111',
    borderRadius: 8,
    paddingVertical: 14,
    paddingHorizontal: 32,
    marginBottom: 10,
    width: '100%',
    alignItems: 'center',
  },
  uploadBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  notNow: {
    color: '#888',
    fontSize: 15,
    marginTop: 8,
    textDecorationLine: 'underline',
  },
});

export default LoadDetailsScreen;
