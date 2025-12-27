import { View, Text, ScrollView, TextInput, FlatList, ActivityIndicator } from 'react-native'
import React, { useCallback, useEffect, useMemo, useState } from 'react'
import AppHeader from '../../components/AppHeader'
import Icons from '../../components/Icons'
import { colors, images } from '../../config'
import styles from './styles'
import { useDispatch, useSelector } from 'react-redux'
import { SagaActions } from '../../redux/sagas/SagaActions'
import ProductCard from '../../components/ProductCard'
import { debounce } from 'lodash'
import { saveGetCartData } from '../../redux/reducers/cartReducer'
import { useFocusEffect } from '@react-navigation/native'

const Product = ({ navigation, route }) => {
  const [loading, setLoading] = useState(false)
  const [refresh, setRefresh] = useState(false)
  const [downloading, setDownloading] = useState(false)
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState("")

  const dispatch = useDispatch()
  const getAllProducts = useSelector(state => state?.productReducer?.getAllProducts)
  const getCartData = useSelector(state => state?.cartReducer?.getCartData)

  useFocusEffect(
    useCallback(() => {
      dispatch({
        type: SagaActions.GET_ALL_PRODUCTS,
        payload: { uri: `?limit=10&skip=${page}` },
        loading: (data) => setLoading(data)
      })
    }, [])
  )

  const onRefresh = () => {
    dispatch({
      type: SagaActions.GET_ALL_PRODUCTS,
      payload: { uri: `?limit=10&skip=1` },
      loading: (data) => setRefresh(data),
      callback: (error, response) => {
        if (error == null && response?.success) {
          setPage(1)
        }
      }
    })
  }

  const onEndReached = () => {
    if (getAllProducts?.products && page < 8 && downloading == false && loading == false) {
      dispatch({
        type: SagaActions.GET_ALL_PRODUCTS,
        payload: { uri: `?limit=10&skip=${page + 1}` },
        loading: (data) => setDownloading(data),
        callback: (error, response) => {
          if (error == null && response?.success) {
            setPage(page + 1)
          }
        }
      })
    }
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

  // console.log('getAllProducts', getAllProducts)

  return (
    <View style={styles.container}>
      <AppHeader title='Products' leftImageEnabled={false} />
      {/* <View style={{ paddingHorizontal: 16, paddingBottom: 20 }}>
        <View style={styles.search}>
          <Icons src={images.search} size={20} />
          <TextInput
            placeholder='Search here...'
            placeholderTextColor={colors.gray}
            style={styles.searchInput}
            value={search}
            onChangeText={(text) => {setSearch(text), debounceHandleSearch(text)}}
          />
        </View>
      </View> */}
      <FlatList
        data={loading ? [1, 1, 1, 1] : getAllProducts?.products?.[0] ? getAllProducts?.products : []}
        numColumns={2}
        initialNumToRender={10}
        maxToRenderPerBatch={10}
        showsVerticalScrollIndicator={false}
        columnWrapperStyle={{
          justifyContent: 'space-between',
          paddingBottom: 20,
          rowGap: 15,
          paddingHorizontal: 16,
        }}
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
        onRefresh={onRefresh}
        refreshing={refresh}
        onEndReachedThreshold={0.5}
        onEndReached={onEndReached}
        ListFooterComponent={() => (
          downloading && <ActivityIndicator color={colors.basecolor} size={'large'} style={{ marginVertical: 10 }} />
        )}
      />
    </View>
  )
}

export default Product