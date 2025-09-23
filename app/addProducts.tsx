import { ActivityIndicator, Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { supabase } from '@/supabaseClient';
import { useAddProductsScreen } from '@/hooks/useAddProducts';
import { useLocalSearchParams } from 'expo-router';
import { getProductByIdSupabase } from '@/api/supabase/productService';
import { Tables } from '@/types/supabase-types';

export default function addProducts() {
    const { id } = useLocalSearchParams();
    const newID = id  ? id.toString() : '';

   let {
            productTitle,
            setProductTitle,
            productCode,
            setProductCode,
            productFamily,
            setProductFamily,
            isLoading,
            setIsLoading,
            errorMessage,
            hasError,
            insertProduct,
            product,
            fetchProduct
        } = useAddProductsScreen(id);

    
    if(isLoading){
        return(
              <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <ActivityIndicator size='large' color="red"  />
              </View>
            )
    }

    return (
        <View>
            <Text>addProducts</Text>
            <TextInput
                value={productTitle}
                onChangeText={(text) => setProductTitle(text)}
                placeholder="Product Description"
                style={{ height: 40, borderColor: 'gray', borderWidth: 1, marginBottom: 10, marginHorizontal: 20, backgroundColor: 'white' }}
                keyboardType='default'
            />
            <TextInput
                value={productCode}
                onChangeText={(text) => setProductCode(text)}
                placeholder="Product Code"
                style={{ height: 40, borderColor: 'gray', borderWidth: 1, marginBottom: 10, marginHorizontal: 20, backgroundColor: 'white' }}
                keyboardType='email-address'
            />
            <TextInput
                value={productFamily}
                onChangeText={(text) => setProductFamily(text)}
                placeholder="Product Family"
                style={{ height: 40, borderColor: 'gray', borderWidth: 1, marginBottom: 10, marginHorizontal: 20, backgroundColor: 'white' }}
                keyboardType='numeric'
            />


            <View style={{ alignItems: 'center', marginTop: 20 }}>

                <Text>{errorMessage}</Text>
                <TouchableOpacity onPress={insertProduct} style={{ width: 150, backgroundColor: 'blue', height: 50, borderRadius: 30, justifyContent: 'center', marginTop: 20 }}>
                    <Text style={{ alignSelf: 'center', fontWeight: '600', color: 'white' }}>
                        {isLoading ? 'Cargando...' : 'Guardar Producto'}
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    )
}

