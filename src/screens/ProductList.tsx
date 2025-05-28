import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TextInput, TouchableOpacity, Image, StyleSheet, Modal } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../redux/slice/productSlice';
import { addToWishList } from '../redux/slice/WishListSlice';
import { RootState, AppDispatch } from '../redux/store';
interface Product {
  id: number;
  title: string;
  price: number;
  image: string;
  description:string;
}
const ProductList = () => {
  const wishlist = useSelector((state: RootState) => state.wishlist.items)
  const navigation = useNavigation()
  const dispatch = useDispatch<AppDispatch>()
  const { products } = useSelector((state: RootState) => state.products)
  const [search, setSearch] = useState<string>('')
 const [modalVisible, setModalVisible] = useState<boolean>(false)
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)

  useEffect(() => {
    dispatch(fetchProducts())
  }, [dispatch]);

  const filtered = products.filter(product =>
    product.title.toLowerCase().includes(search.toLowerCase())
  );
  
  const openModal = (product: Product) => {
    setSelectedProduct(product);
    setModalVisible(true);
  };
  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.header}>Product List</Text>
        <TouchableOpacity
          onPress={() => navigation.navigate('WishList' as never)}
          style={styles.gotoWishListButton}>
          <Text style={styles.gotoWishListText}>
            ❤️ Wish List ({wishlist.length})
          </Text>
        </TouchableOpacity>
      </View>
      <TextInput
        placeholder="Search products..."
        value={search}
        onChangeText={setSearch}
        style={styles.searchInput}
      />
      <FlatList
        data={filtered}
        keyExtractor={item => item.id.toString()}
        renderItem={({item}) => (
          <TouchableOpacity style={styles.productCard} onPress={() => openModal(item)}>
            <Image source={{uri: item.image}} style={styles.productImage} />
            <View style={styles.productInfo}>
              <Text style={styles.productTitle}>{item.title}</Text>
              <View
                style={{flexDirection: 'row', justifyContent: 'space-between'}}>
                <Text style={styles.productPrice}>
                  ${item.price.toFixed(2)}
                </Text>
                <TouchableOpacity
                  onPress={() => dispatch(addToWishList(item))}
                  style={styles.wishlistButton}>
                  <Text style={styles.wishlistButtonText}>
                    Add to Cart
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </TouchableOpacity>
        )}
        contentContainerStyle={styles.listContent}
      />
       <Modal
        visible={modalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {selectedProduct && (
              <>
                <Image source={{ uri: selectedProduct.image }} style={styles.modalImage} />
                <Text style={styles.modalTitle}>{selectedProduct.title}</Text>
                <Text style={styles.modalPrice}>${selectedProduct.price.toFixed(2)}</Text>
                <TouchableOpacity
                  onPress={() => setModalVisible(false)}
                  style={styles.modalCloseButton}
                >
                  <Text style={styles.modalCloseButtonText}>x</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.modalButton}
                >
                  <Text style={styles.modalButtonText}>Buy Now</Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default ProductList;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
    marginTop:20
  },
  headerRow: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: 16,
},
  header: {
    fontSize: 24,
    fontWeight: '600',
    marginBottom: 16,
    textAlign: 'center',
    color: '#333',
  },
  searchInput: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginBottom: 16,
  },
  listContent: {
    paddingBottom: 16,
  },
  productCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    marginBottom: 12,
    backgroundColor: '#f9f9f9',
    borderRadius: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 2 },
  },
  productImage: {
    width: 70,
    height: 70,
    resizeMode: 'contain',
    marginRight: 12,
    borderRadius: 8,
  },
  productInfo: {
    flex: 1,
  },
  productTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
  },
  productPrice: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
    marginBottom: 6,
  },
  wishlistButton: {
    backgroundColor: '#ffe6e6',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 6,
    alignSelf: 'flex-start',
  },
  wishlistButtonText: {
    color: '#d00',
    fontWeight: '500',
  },
  gotoWishListButton: {
    marginTop: 20,
    alignItems: 'center',
  },
  gotoWishListText: {
    color: '#007BFF',
    fontSize: 16,
    fontWeight: '500',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '80%',
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
  },
  modalImage: {
    width: 120,
    height: 120,
    marginBottom: 12,
    resizeMode: 'contain',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
    textAlign: 'center',
  },
  modalPrice: {
    fontSize: 16,
    color: '#333',
    marginBottom: 16,
  },
  modalCloseButton: {
    position:'absolute',
    right:10,
    // backgroundColor: '#007bff',
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  modalCloseButtonText: {
    color: '#e63238',
    fontSize:25
  },
modalButton: {
    backgroundColor: '#c0c0c0',
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  modalButtonText: {
    color: '#3262e6',
    fontWeight:'bold'
  },
});
