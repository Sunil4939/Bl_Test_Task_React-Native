import { View, Text, TouchableOpacity, TextInput, ScrollView, FlatList } from 'react-native'
import React, { useEffect, useState } from 'react'
import styles from './styles'
import Icons from '../../components/Icons'
import { colors, images, routes } from '../../config'
import { useDispatch, useSelector } from 'react-redux'
import ProductCard from '../../components/ProductCard'
import { SagaActions } from '../../redux/sagas/SagaActions'
import { saveGetCartData } from '../../redux/reducers/cartReducer'
import { locationPermission, getCurrentLocation, } from '../../utils/locationService'
import Geocoder from 'react-native-geocoder-reborn';
import { saveCurrentLocation } from '../../redux/reducers/authReducer'

const Home = ({ navigation, route }) => {
  const [loading, setLoading] = useState(false)

  const dispatch = useDispatch()
  const userData = useSelector(state => state?.authReducer?.userData)
  const currentLocation = useSelector(state => state?.authReducer?.currentLocation)
  const getAllProducts = useSelector(state => state?.productReducer?.getAllProducts)
  const getCartData = useSelector(state => state?.cartReducer?.getCartData)

  useEffect(() => {
    dispatch({
      type: SagaActions.GET_ALL_PRODUCTS,
      payload: { uri: `?limit=10&skip=1` },
      loading: (data) => setLoading(data)
    })
    getLocation()
  }, [])

  const getLocation = async () => {
    await locationPermission()
    let currentLocation = await getCurrentLocation()
    Geocoder.geocodePosition({
      lat: currentLocation?.latitude,
      lng: currentLocation?.longitude
    }).then(res => {
      // res is an Array of geocoding object (see below)
      dispatch(saveCurrentLocation(res?.[0]))
      console.log('currentLocation res: ', res)
    })
      .catch(err => console.log('err: ', err))
    console.log('currentLocation: ', currentLocation)
  }

  const handleAddToCart = (item) => {
    const products = getCartData?.products || [];

    let updatedProducts = [
      ...products,
      {
        id: item.id,
        title: item.title,
        price: item.price,
        qty: 1,
        thumbnail: item.thumbnail,
      },
    ];

    const subtotal = updatedProducts?.reduce(
      (sum, p) => sum + (p?.price * p?.qty),
      0
    )

    dispatch(
      saveGetCartData({
        products: updatedProducts,
        itemTotal: updatedProducts?.length,
        deliveryCharge: 30,
        subTotal: subtotal?.toFixed(2),
        total: (subtotal + 30)?.toFixed(2),
      })
    );
  };


  return (
    <View style={styles.container}>
      {/* header */}
      <View style={styles.header}>
        <View style={styles.userRow}>
          <Icons src={images.dummyuser} size={40} />
          <View style={{ width: "70%", }}>
            <Text style={styles.hi}>Hi, {userData?.fullName}</Text>
            <Text style={styles.address} numberOfLines={1}>{currentLocation?.formattedAddress}</Text>
          </View>
        </View>

        <TouchableOpacity activeOpacity={0.7}>
          <Icons src={images.notification} size={30} />
        </TouchableOpacity>
      </View>

      <FlatList
        data={loading ? [1, 1, 1, 1] : getAllProducts?.products?.[0] ? getAllProducts?.products?.slice(0, 4) : []}
        numColumns={2}
        initialNumToRender={10}
        maxToRenderPerBatch={10}
        showsVerticalScrollIndicator={false}
        columnWrapperStyle={{
          justifyContent: 'space-between',
          paddingBottom: 20,
          rowGap: 15,
        }}
        contentContainerStyle={{ paddingHorizontal: 16, }}
        ListHeaderComponent={() => (
          <TouchableOpacity style={styles.search} onPress={() => navigation.navigate(routes.PRODUCT)}>
            <Icons src={images.search} size={20} />
            <TextInput
              placeholder='Search here...'
              placeholderTextColor={colors.gray}
              editable={false}
              style={styles.searchInput}
              onPress={() => navigation.navigate(routes.PRODUCT)}
            />
          </TouchableOpacity>
        )}
        keyExtractor={(item, index) => `${item?.id} - ${index}`}
        renderItem={({ item, index }) => (
          <ProductCard
            loading={loading}
            title={item?.title}
            price={item?.price}
            sku={item?.sku}
            image={item?.thumbnail}
            isAdded={getCartData?.products?.some(i => i?.id == item?.id)}
            onPressAddToCart={() => handleAddToCart(item)}
          />
        )}
      />

    </View>
  )
}

export default Home