import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TextInput,
  FlatList,
  TouchableOpacity,
  ScrollView,
  Dimensions
} from 'react-native';

const dates = [
  { key: 'M', date: 28 },
  { key: 'T', date: 29 },
  { key: 'W', date: 30 },
  { key: 'T', date: 31 },
  { key: 'F', date: 1 },
  { key: 'S', date: 2 },
  { key: 'S', date: 3 },
];

const loads = [
  {
    id: '1',
    price: '$455',
    deadhead: '6 mi',
    origin: 'Houston, TX',
    originTime: 'Mon Jan 28, 14:30 CST',
    destination: 'San Antonio, TX',
    destinationTime: 'Jan 29, 18:00 CST',
    weight: '42k lbs',
    totalMiles: '197 mi',
  },
  {
    id: '2',
    price: '$465',
    deadhead: '5 mi',
    origin: 'Houston, TX',
    originTime: 'Mon Jan 28, 14:30 CST',
    destination: 'San Antonio, TX',
    destinationTime: 'Jan 29, 18:00 CST',
    weight: '46.3k lbs',
    totalMiles: '197 mi',
  },
  {
    id: '3',
    price: '$470',
    deadhead: '5 mi',
    origin: 'Houston, TX',
    originTime: 'Mon Jan 28, 14:30 CST',
    destination: 'San Antonio, TX',
    destinationTime: 'Jan 29, 18:00 CST',
    weight: '48.5k lbs',
    totalMiles: '206 mi',
  },
];

const HomeScreen = ({ navigation }: any) => {
  const [selectedDate, setSelectedDate] = useState(1);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Book</Text>
        <View style={styles.headerButtons}>
          <TouchableOpacity 
            style={styles.shipmentButton}
            onPress={() => navigation.navigate('ShipmentDetails')}
          >
            <Text style={styles.shipmentButtonText}>Shipment</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.heartIconContainer}>
            <Text style={styles.heartIcon}>♥</Text>
          </TouchableOpacity>
        </View>
      </View>
      <View style={styles.dateSelectorContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {dates.map((d, idx) => (
            <TouchableOpacity
              key={idx}
              style={[styles.dateItem, selectedDate === idx && styles.dateItemSelected]}
              onPress={() => setSelectedDate(idx)}
            >
              <Text style={[styles.dateDay, selectedDate === idx && styles.dateDaySelected]}>{d.key}</Text>
              <View style={selectedDate === idx ? styles.dateNumWrapperSelected : styles.dateNumWrapper}>
                <Text style={[styles.dateNum, selectedDate === idx && styles.dateNumSelected]}>{d.date}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
      <FlatList
        data={loads}
        keyExtractor={item => item.id}
        contentContainerStyle={{ paddingBottom: 16 }}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('LoadDetails', { load: item })}>
            <View style={styles.cardHeader}>
              <Text style={styles.price}>{item.price}</Text>
              <Text style={styles.deadhead}>{item.deadhead} deadhead</Text>
              <Text style={styles.weight}>{item.weight} • {item.totalMiles} total</Text>
            </View>
            <View style={styles.cardBody}>
              <View style={styles.routeColumn}>
                <View style={styles.dot} />
                <View style={styles.line} />
                <View style={styles.square} />
              </View>
              <View style={styles.routeDetails}>
                <View style={{ marginBottom: 8 }}>
                  <Text style={styles.city}>{item.origin}</Text>
                  <Text style={styles.time}>{item.originTime}</Text>
                </View>
                <View>
                  <Text style={styles.city}>{item.destination}</Text>
                  <Text style={styles.time}>{item.destinationTime}</Text>
                </View>
              </View>
            </View>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
};

const { width } = Dimensions.get('window');
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  dateSelectorContainer: {
    flexDirection: 'row',
    paddingVertical: 12,
    paddingHorizontal: 8,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  dateItem: {
    alignItems: 'center',
    marginHorizontal: 10,
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 8,
  },
  dateItemSelected: {
    // backgroundColor: '#e6f0ff',
  },
  dateDay: {
    fontSize: 13,
    color: '#888',
    fontWeight: '500',
  },
  dateDaySelected: {
    color: '#0056ff',
    fontWeight: 'bold',
  },
  dateNum: {
    fontSize: 16,
    color: '#222',
    fontWeight: '600',
  },
  dateNumSelected: {
    color: '#fff',
    fontWeight: 'bold',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 14,
    marginHorizontal: 16,
    marginTop: 18,
    padding: 18,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    justifyContent: 'space-between',
  },
  price: {
    color: '#0056ff',
    fontSize: 22,
    fontWeight: 'bold',
  },
  deadhead: {
    color: '#888',
    fontSize: 13,
    marginLeft: 8,
    fontWeight: '500',
  },
  weight: {
    color: '#888',
    fontSize: 13,
    marginLeft: 8,
    fontWeight: '500',
  },
  cardBody: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  routeColumn: {
    alignItems: 'center',
    marginRight: 12,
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
    height: 24,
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
  city: {
    fontSize: 16,
    fontWeight: '600',
    color: '#222',
  },
  time: {
    fontSize: 13,
    color: '#888',
    marginTop: 2,
  },
  dateNumWrapper: {
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 26,
  },

  dateNumWrapperSelected: {
    backgroundColor: '#0056ff',
    paddingVertical: 4,
    paddingHorizontal: 5,
    borderRadius: 46,

  },
  header: {
  height: 60,
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'center',
  borderBottomWidth: 1,
  borderBottomColor: '#eee',
  position: 'relative',
  backgroundColor: '#fff',
  marginTop:40
},

headerTitle: {
  fontSize: 20,
  fontWeight: 'bold',
  color: '#222',
},

headerButtons: {
  position: 'absolute',
  right: 16,
  flexDirection: 'row',
  alignItems: 'center',
},
shipmentButton: {
  backgroundColor: '#1E3A8A',
  paddingHorizontal: 12,
  paddingVertical: 6,
  borderRadius: 6,
  marginRight: 8,
},
shipmentButtonText: {
  color: '#FFFFFF',
  fontSize: 14,
  fontWeight: '600',
},
heartIconContainer: {
  padding: 8,
},
heartIcon: {
  fontSize: 20,
  color: '#000',
  tintColor:'#000',
},

});

export default HomeScreen;
