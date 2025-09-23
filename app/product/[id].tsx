import { View, Text, ActivityIndicator } from 'react-native'
import React, { useEffect, useState } from 'react'
import { useLocalSearchParams } from 'expo-router'
import { useSearchParams } from 'expo-router/build/hooks';
import { SingleProduct } from '@/types/PlatziProducts';
import { getProductByIdSupabase } from '@/api/supabase/productService';
import { Tables } from '@/types/supabase-types';

const ProductPage = () => {
  const {id} = useLocalSearchParams()
  const [productInfo, setProductInfo] = useState<Tables<'productos'> | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const fetchProductById = async (id:string) =>{
    try {
      setIsLoading(true)
      const {
        data,
        error,
        success,
      } = await getProductByIdSupabase(id)
      setProductInfo(data)
      setIsLoading(false)
    } catch (error) {
      setIsLoading(false)
    }
  }
  useEffect(() => {
    fetchProductById(id.toString())
  }, [])
  
  if(isLoading){
    return(
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size='large' color="red"  />
      </View>
    )
  }

  if (!productInfo) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>No product found.</Text>
      </View>
    );
  }
  
  return (
    <View>
      {/* <Text style={{color: 'red'}}> {productInfo.}</Text>
      <Text> {productInfo.id}</Text>
      <Text style={{color: 'red'}}> {productInfo.description}</Text>
      <Text> {productInfo.category.name}</Text> */}
    </View>
  );
}

export default ProductPage