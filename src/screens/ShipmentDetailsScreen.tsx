import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Dimensions,
  TouchableOpacity,
  Linking,
  Image,
} from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { SafeAreaView } from 'react-native-safe-area-context';
// import MapViewComponent from '../components/MapView';
import Button from '../components/Button';
import Card from '../components/Card';
import InfoRow from '../components/InfoRow';
import Header from '../components/Header';
import Divider from '../components/Divider';
// import Icon from 'react-native-vector-icons/MaterialIcons';

const { width } = Dimensions.get('window');

const ShipmentDetailsScreen: React.FC = () => {
  const handleStartTrip = () => {
    console.log('Start trip pressed');
  };

  const handlePickup = () => {
    console.log('Pickup pressed');
  };

  const handlePhoneCall = (phoneNumber: string) => {
    Linking.openURL(`tel:${phoneNumber}`);
  };

  const handleEmail = (email: string) => {
    Linking.openURL(`mailto:${email}`);
  };

  // Map markers removed for now

  return (
    <SafeAreaView style={styles.container}>
      <Header showBackButton onBackPress={() => console.log('Back pressed')} />
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Map Section */}
        <View style={styles.mapContainer}>
          <View style={styles.mapPlaceholder}>
            <Text style={styles.mapPlaceholderText}>🗺️ Map View</Text>
            <View style={styles.mapRouteContainer}>
              <Text style={styles.mapPlaceholderSubtext}>The Brownstone School</Text>
              <Image source={require('../asset/rightArrow.png')} style={styles.arrowIcon} />
              <Text style={styles.mapPlaceholderSubtext}>Clifton House</Text>
            </View>
          </View>
        </View>

        {/* Start Trip Button */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.startTripButton} onPress={handleStartTrip}>
            <Text style={styles.startTripButtonText}>Start trip</Text>
            <Image source={require('../asset/rightArrow.png')} style={styles.startTripArrow} />
          </TouchableOpacity>
        </View>

        {/* Shipment Details Card */}
        <Card style={styles.shipmentCard}>
          {/* Shipment Number Header */}
          <View style={styles.shipmentHeader}>
            <View style={styles.shipmentNumberContainer}>
              <Text style={styles.shipmentNumberLabel}>Shipment number</Text>
              <View style={styles.newTag}>
                <Text style={styles.newTagText}>new</Text>
              </View>
            </View>
            <View style={styles.shipmentIdButton}>
              <Text style={styles.shipmentIdText}>4521895623</Text>
            </View>
          </View>
          
          {/* Route */}
          <View style={styles.routeContainer}>
            <View style={styles.routeTextContainer}>
              <Text style={styles.routeText}>Noida</Text>
              <Image source={require('../asset/rightArrow.png')} style={styles.rightArrowIcon} />
              <Text style={styles.routeText}>Bharuch</Text>
            </View>
          </View>
          
          <Divider />
          
          {/* Vehicle Specs */}
          <View style={styles.vehicleSpecsContainer}>
            <Text style={styles.vehicleSpecsLabel}>Vehicle specs</Text>
            <Text style={styles.vehicleSpecsValue}>14 FT · 3.4MT · Reefer · Open · SXL</Text>
          </View>
          
          {/* <Divider /> */}
          
          {/* Two Column Layout */}
          <View style={styles.twoColumnContainer}>
            <View style={styles.columnItem}>
              <Text style={styles.columnLabel}>Haz cargo</Text>
              <Text style={styles.columnValue}>No</Text>
            </View>
            <View style={styles.columnItem}>
              <Text style={styles.columnLabel}>Packing type</Text>
              <Text style={styles.columnValue}>Steel drums</Text>
            </View>
          </View>
          
          {/* <Divider /> */}
          
          {/* Two Column Layout */}
          <View style={styles.twoColumnContainer}>
            <View style={styles.columnItem}>
              <Text style={styles.columnLabel}>Commodity</Text>
              <Text style={styles.columnValue}>Building material</Text>
            </View>
            <View style={styles.columnItem}>
              <Text style={styles.columnLabel}>Vehicle number</Text>
              <Text style={styles.columnValue}>EV-VH-228</Text>
            </View>
          </View>
          
          {/* <Divider /> */}
          
          {/* Cargo Description */}
          <View style={styles.cargoDesContainer}>
            <Text style={styles.cargoDesLabel}>Cargo des</Text>
            <Text style={styles.cargoDesValue}>-</Text>
          </View>
        </Card>

        {/* Pickup Details Card */}
        <Card style={styles.pickupCard}>
          <View style={styles.pickupHeader}>
            <Text style={styles.pickupTitle}>Mupirocin</Text>
            <Button
              title="Pick up"
              onPress={handlePickup}
              variant="primary"
              size="small"
              style={styles.pickupButton}
            />
          </View>
          
          <Divider />
          
          {/* Pickup Time with Icon */}
          <View style={styles.pickupInfoRow}>
            <View style={styles.pickupInfoLeft}>
              <Image source={require('../asset/stash_data-date.png')} style={styles.pickupIcon} />
              <Text style={styles.pickupLabel}>Pickup time</Text>
            </View>
            <Text style={styles.pickupValue}>08/05/2024 8:26 PM</Text>
          </View>
          
          <Divider />
          
          {/* Warehouse with Icon */}
          <View style={styles.pickupInfoRow1}>
          <View style={styles.pickupInfoRow}>
            <View style={styles.pickupInfoLeft}>
              <Image source={require('../asset/warehouse.png')} style={styles.pickupIcon} />
              <Text style={styles.pickupLabel}>Warehouse</Text>
              <View style={styles.warehouseIcons}>
                <TouchableOpacity style={styles.iconButton}>
                  <Image source={require('../asset/solar_copy-bold.png')} style={styles.iconImage} />
                </TouchableOpacity>
              </View>
            </View>
            <Text style={styles.pickupValue}>
              4th Cross road, sbtrrnben, Satara, Maharashtra, India, 123653
            </Text>
          </View>
          
          {/* <Divider /> */}
          
          {/* Contact Person with Icon */}
          <View style={styles.pickupInfoRow}>
            <View style={styles.pickupInfoLeft}>
              <Image source={require('../asset/qlementine-icons_user-16.png')} style={styles.pickupIcon} />
              <Text style={styles.pickupLabel}>Contact person</Text>
            </View>
            <Text style={styles.pickupValue}>Satish Dubay</Text>
          </View>
          
          {/* <Divider /> */}
          
          {/* Phone with Icon */}
          <View style={styles.pickupInfoRow}>
            <View style={styles.pickupInfoLeft}>
              <Image source={require('../asset/material-symbols_call.png')} style={styles.pickupIcon} />
              <Text style={styles.pickupLabel}>Phone</Text>
            </View>
            <TouchableOpacity onPress={() => handlePhoneCall('+912685369563')}>
              <Text style={styles.pickupValueLink}>+91 2685369563</Text>
            </TouchableOpacity>
          </View>
          
          {/* <Divider /> */}
          
          {/* Email with Icon */}
          <View style={styles.pickupInfoRow}>
            <View style={styles.pickupInfoLeft}>
              <Image source={require('../asset/email.png')} style={styles.pickupIcon} />
              <Text style={styles.pickupLabel}>Email</Text>
            </View>
            <TouchableOpacity onPress={() => handleEmail('satish@gmail.com')}>
              <Text style={styles.pickupValueLink}>satish@gmail.com</Text>
            </TouchableOpacity>
          </View>
          
          {/* <Divider /> */}
          
          {/* Designation with Icon */}
          <View style={styles.pickupInfoRow}>
            <View style={styles.pickupInfoLeft}>
              <Image source={require('../asset/solar_tag-bold.png')} style={styles.pickupIcon} />
              <Text style={styles.pickupLabel}>Designation</Text>
            </View>
            <Text style={styles.pickupValue}>fbvfg | gdhjkd</Text>
          </View>
          </View>
        </Card>

                <Card style={styles.pickupCard}>
          <View style={styles.pickupHeader}>
            <Text style={styles.pickupTitle}>Mupirocin</Text>
            <Button
              title="Drop"
              onPress={handlePickup}
              variant="primary"
              size="small"
              style={styles.pickupButton}
            />
          </View>
          
          <Divider />
          
          {/* Pickup Time with Icon */}
          <View style={styles.pickupInfoRow}>
            <View style={styles.pickupInfoLeft}>
              <Image source={require('../asset/stash_data-date.png')} style={styles.pickupIcon} />
              <Text style={styles.pickupLabel}>Pickup time</Text>
            </View>
            <Text style={styles.pickupValue}>08/05/2024 8:26 PM</Text>
          </View>
          
          <Divider />
          
          {/* Warehouse with Icon */}
          <View style={styles.pickupInfoRow1}>
          <View style={styles.pickupInfoRow}>
            <View style={styles.pickupInfoLeft}>
              <Image source={require('../asset/warehouse.png')} style={styles.pickupIcon} />
              <Text style={styles.pickupLabel}>Warehouse</Text>
              <View style={styles.warehouseIcons}>
                <TouchableOpacity style={styles.iconButton}>
                  <Image source={require('../asset/solar_copy-bold.png')} style={styles.iconImage} />
                </TouchableOpacity>
              </View>
            </View>
            <Text style={styles.pickupValue}>
              4th Cross road, sbtrrnben, Satara, Maharashtra, India, 123653
            </Text>
          </View>
          
          {/* <Divider /> */}
          
          {/* Contact Person with Icon */}
          <View style={styles.pickupInfoRow}>
            <View style={styles.pickupInfoLeft}>
              <Image source={require('../asset/qlementine-icons_user-16.png')} style={styles.pickupIcon} />
              <Text style={styles.pickupLabel}>Contact person</Text>
            </View>
            <Text style={styles.pickupValue}>Satish Dubay</Text>
          </View>
          
          {/* <Divider /> */}
          
          {/* Phone with Icon */}
          <View style={styles.pickupInfoRow}>
            <View style={styles.pickupInfoLeft}>
              <Image source={require('../asset/material-symbols_call.png')} style={styles.pickupIcon} />
              <Text style={styles.pickupLabel}>Phone</Text>
            </View>
            <TouchableOpacity onPress={() => handlePhoneCall('+912685369563')}>
              <Text style={styles.pickupValueLink}>+91 2685369563</Text>
            </TouchableOpacity>
          </View>
          
          {/* <Divider /> */}
          
          {/* Email with Icon */}
          <View style={styles.pickupInfoRow}>
            <View style={styles.pickupInfoLeft}>
              <Image source={require('../asset/email.png')} style={styles.pickupIcon} />
              <Text style={styles.pickupLabel}>Email</Text>
            </View>
            <TouchableOpacity onPress={() => handleEmail('satish@gmail.com')}>
              <Text style={styles.pickupValueLink}>satish@gmail.com</Text>
            </TouchableOpacity>
          </View>
          
          {/* <Divider /> */}
          
          {/* Designation with Icon */}
          <View style={styles.pickupInfoRow}>
            <View style={styles.pickupInfoLeft}>
              <Image source={require('../asset/solar_tag-bold.png')} style={styles.pickupIcon} />
              <Text style={styles.pickupLabel}>Designation</Text>
            </View>
            <Text style={styles.pickupValue}>fbvfg | gdhjkd</Text>
          </View>
          </View>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  scrollView: {
    flex: 1,
  },
  mapContainer: {
    height: 300,
  },
  mapPlaceholder: {
    flex: 1,
    backgroundColor: '#E5E7EB',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    margin: 16,
  },
  mapPlaceholderText: {
    fontSize: 24,
    color: '#6B7280',
    marginBottom: 8,
  },
  mapPlaceholderSubtext: {
    fontSize: 16,
    color: '#9CA3AF',
    textAlign: 'center',
  },
  mapRouteContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  arrowIcon: {
    width: 16,
    height: 16,
    marginHorizontal: 8,
    tintColor: '#000000',
  },
  buttonContainer: {
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  startTripButton: {
    backgroundColor: '#000032',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 36,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  startTripButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
    marginRight: 8,
  },
  startTripArrow: {
    width: 25,
    height: 16,
    tintColor: '#FFFFFF',
  },
  shipmentCard: {
    marginHorizontal: 16,
    marginBottom: 16,
  },
  shipmentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  shipmentNumberContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  shipmentNumberLabel: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
    marginRight: 8,
  },
  newTag: {
    backgroundColor: 'transparent',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#000000',
  },
  newTagText: {
    color: '#000032',
    fontSize: 14,
    fontWeight: '400',
  },
  shipmentIdButton: {
    backgroundColor: '#000032',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  shipmentIdText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  routeContainer: {
    marginBottom: 16,
  },
  routeTextContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    // justifyContent: 'center',
  },
  routeText: {
    fontSize: 16,
    color: '#1F2937',
    fontWeight: '600',
  },
  rightArrowIcon: {
    width: 30,
    height: 16,
    marginHorizontal: 8,
    tintColor: '#1F2937',
  },
  vehicleSpecsContainer: {
    paddingVertical: 12,
  },
  vehicleSpecsLabel: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
    marginBottom: 4,
  },
  vehicleSpecsValue: {
    fontSize: 14,
    color: '#1F2937',
    fontWeight: '500',
  },
  twoColumnContainer: {
    flexDirection: 'row',
    paddingVertical: 12,
  },
  columnItem: {
    flex: 1,
    paddingRight: 16,
  },
  columnLabel: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
    marginBottom: 4,
  },
  columnValue: {
    fontSize: 14,
    color: '#1F2937',
    fontWeight: '500',
  },
  cargoDesContainer: {
    paddingVertical: 12,
  },
  cargoDesLabel: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
    marginBottom: 4,
  },
  cargoDesValue: {
    fontSize: 14,
    color: '#1F2937',
    fontWeight: '500',
  },
  pickupCard: {
    marginHorizontal: 16,
    marginBottom: 20,
  },
  pickupHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  pickupTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
  },
  pickupButton: {
    borderRadius: 8,
  },
  pickupInfoRow: {
    // flexDirection: 'row',
    justifyContent: 'space-between',
    // alignItems: 'center',
    paddingVertical: 12,
  },
    pickupInfoRow1: {
    // marginHorizontal: 12,
  marginBottom: 12,
  backgroundColor: '#F9F9F9',
  borderRadius: 10,
  borderWidth: 1,
  borderColor: '#E6E6E6',
  shadowColor: '#000',
  shadowOpacity: 0.1,
  shadowOffset: { width: 0, height: 2 },
  shadowRadius: 4,
  elevation: 2,
  },
  pickupInfoLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  pickupIcon: {
    width: 20,
    height: 20,
    marginRight: 15,
    tintColor: '#000000',
    marginHorizontal: "4%"
  },
  pickupLabel: {
    fontSize: 16,
    color: '#6B7280',
    fontWeight: '500',
  },
  pickupValue: {
    fontSize: 15,
    // color: '#0000',
    fontWeight: '500',
    marginHorizontal: "14%"
    // textAlign: 'right',
  },
  pickupValueLink: {
    fontSize: 14,
    color: '#1E3A8A',
    fontWeight: '500',
    marginHorizontal: "14%"
    // textAlign: 'right',
  },
  warehouseIcons: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 8,
  },
  iconButton: {
    padding: 2,
    marginLeft: 4,
  },
  iconText: {
    fontSize: 12,
    color: '#6B7280',
  },
  iconImage: {
    width: 14,
    height: 14,
    tintColor: '#000000',
  },
});

export default ShipmentDetailsScreen;
