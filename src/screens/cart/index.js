import { View, Text, TouchableOpacity, FlatList } from 'react-native'
import React, { useState } from 'react'
import styles from './styles'
import AppHeader from '../../components/AppHeader'
import { useDispatch, useSelector } from 'react-redux'
import AppImage from '../../components/AppImage'
import Icons from '../../components/Icons'
import { images, routes } from '../../config'
import AppButton from '../../components/AppButton'
import { saveGetCartData } from '../../redux/reducers/cartReducer'
import CommonModal from '../../components/CommonModal'

const Cart = ({ navigation, route }) => {
  const [visible, setVisible] = useState(false)
  const [item, setItem] = useState(null)

  const dispatch = useDispatch()
  const getCartData = useSelector(state => state?.cartReducer?.getCartData)
  const currentLocation = useSelector(state => state?.authReducer?.currentLocation)
  const userData = useSelector(state => state?.authReducer?.userData)


  const handleDeleteItem = () => {
    const products = getCartData?.products || []
    setVisible(false)

    const updatedProducts = products.filter(
      (i) => i?.id !== item?.id
    );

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
    setItem(null)
  }

  const updateCartQuantity = (item, type) => {
    const products = getCartData?.products || [];

    let updatedProducts = products
      .map(p => {
        if (p.id !== item.id) return p;

        let newQty = p.qty;

        if (type === 'increase') newQty += 1;
        if (type === 'decrease') newQty -= 1;

        return {
          ...p,
          qty: newQty,
        };
      })
      .filter(p => p.qty > 0);

    const subtotal = updatedProducts.reduce(
      (sum, p) => sum + p.price * p.qty,
      0
    );

    dispatch(
      saveGetCartData({
        products: updatedProducts,
        itemTotal: updatedProducts.length,
        deliveryCharge: updatedProducts.length ? 30 : 0,
        subTotal: subtotal.toFixed(2),
        total: (subtotal + (updatedProducts.length ? 30 : 0)).toFixed(2),
      })
    );
  };


  const renderItem = ({ item, index }) => (
    <View style={styles.card}>
      <AppImage imageSource={{ uri: item?.thumbnail }} imageStyle={styles.image} />
      <View>
        <View style={styles.titleRow}>
          <Text style={styles.title} numberOfLines={2}>{item?.title}</Text>
          <TouchableOpacity activeOpacity={0.7} onPress={() => { setItem(item), setVisible(true) }}>
            <Icons src={images.deleteIcon} size={20} />
          </TouchableOpacity>
        </View>

        <View style={styles.priceRow}>
          <Text style={styles.price} >{item?.price} Rs.</Text>
          <View style={styles.row}>
            <TouchableOpacity activeOpacity={0.7} disabled={item?.qty == 0} onPress={() => updateCartQuantity(item, "decrease")}>
              <Icons src={images.minusIcon} size={20} />
            </TouchableOpacity>
            <Text style={styles.qty}>{item?.qty}</Text>
            <TouchableOpacity activeOpacity={0.7} onPress={() => updateCartQuantity(item, "increase")}>
              <Icons src={images.plusIcon} size={15} />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  )


  return (
    <View style={styles.container}>
      <AppHeader title='Cart' leftImageEnabled={false} />
      <FlatList
        data={getCartData?.products?.[0] ? getCartData?.products : []}
        initialNumToRender={10}
        maxToRenderPerBatch={10}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: 16,
          paddingBottom: 20,
          rowGap: 15,
        }}
        keyExtractor={(item, index) => `${item?.id} - ${index}`}
        renderItem={renderItem}
        ListFooterComponent={() => (
          getCartData?.products?.[0] &&
          <View>
            {currentLocation &&
              <View style={styles.summaryBox}>
                <Text style={styles.summaryTitle}>Delivery Address</Text>

                <View>
                  <Text style={styles.address}>{userData?.fullName}, {currentLocation?.formattedAddress}</Text>
                  <Text style={styles.phone}>Phone number: {userData?.countryCode} {userData?.phoneNumber}</Text>
                </View>
              </View>
            }
            <View style={styles.summaryBox}>
              <Text style={styles.summaryTitle}>Order Summary</Text>

              <View style={styles.row1}>
                <Text style={styles.key}>Total items</Text>
                <Text style={styles.value}>{getCartData?.itemTotal}</Text>
              </View>
              <View style={styles.row1}>
                <Text style={styles.key}>Delivery charge</Text>
                <Text style={styles.value}>{getCartData?.deliveryCharge} Rs.</Text>
              </View>
              <View style={styles.row1}>
                <Text style={styles.key}>Items total</Text>
                <Text style={styles.value}>{getCartData?.subTotal} Rs.</Text>
              </View>
              <View style={styles.row1}>
                <Text style={styles.key}>Grand total</Text>
                <Text style={styles.value}>{getCartData?.total} Rs.</Text>
              </View>
            </View>
            <AppButton text={"Place Order"} buttonStyle={{
              marginBottom: 10,
            }} onPress={() => {
              navigation?.navigate(routes.PAYMENT);
            }} />
          </View>
        )}
        ListEmptyComponent={() => (
          <View style={styles.emptyBox}>
            <AppImage imageSource={images.emptyCart} imageStyle={styles.emptyImage} />
            <Text style={styles.emptyText}>Cart is empty</Text>
            <AppButton text={"Shop Now"} onPress={() => {
              navigation?.reset({
                index: 0,
                routes: [
                  {
                    name: routes.APP_TABS,
                    params: {
                      screen: routes?.PRODUCT,
                    },
                  },
                ],
              });
            }} />
          </View>
        )}
      />

      <CommonModal visible={visible} onChangeVisible={() => setVisible(false)}
        image={images.fail}
        title={"Delete"}
        subTitle={"Are you sure you want to delete this product?"}
        onPress={handleDeleteItem} />
    </View>
  )
}

export default Cart