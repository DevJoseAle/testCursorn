import { getProductByIdSupabase, insertProductSupabase, updateProductSupabase } from "@/api/supabase/productService";
import { supabase } from "@/supabaseClient";
import { Tables } from "@/types/supabase-types";
import { useEffect, useState } from "react";
import { Alert } from "react-native";

export const useAddProductsScreen = (id: any) => {
    const [productTitle, setProductTitle] = useState('');
    const [productCode, setProductCode] = useState('');
    const [productFamily, setProductFamily] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const [hasError, setHasError] = useState(false);
    const [product, setProduct] = useState<Tables<'productos'> | null>(null);

    const newID = id ? id.toString() : '';

    const fetchProduct = async () => {
        console.log("Entre")
        try {
            setIsLoading(true)
            const { data, error, success } = await getProductByIdSupabase(newID)
            if (error) {
                setIsLoading(false)
                throw Error
            }
            if (success && data) {
                setProduct(data)
                setIsLoading(false)
            }
            setProductCode(data?.codigo!)
            setProductFamily(data?.familia.toString()!)
            setProductTitle(data?.descripcion!)
        } catch (error) {
            setIsLoading(false)
        }
    }


    const insertProduct = async (id?: any) => {
        let isSuccess;
        if (!productTitle || !productCode || !productFamily) {
            console.log('Por favor, completa todos los campos');
            setHasError(true)
            setErrorMessage('Por favor, completa todos los campos')
            return;
        }
        if (productFamily != Number(productFamily).toString()) {
            console.log('La familia del producto debe ser SOLO un número');
            setHasError(true)
            setErrorMessage('La familia del producto debe ser SOLO un número')
            return;
        }

        try {
            setIsLoading(true)
            if(id){
                const { success } = await updateProductSupabase(productCode, productTitle, productFamily)
                isSuccess = success
            }else{

                const { success } = await insertProductSupabase(productCode, productTitle,  productFamily)
                isSuccess = success
            }
            if(!isSuccess){
                throw new Error
            }
            setIsLoading(false)
            Alert.alert(id ? 'Producto Actualizado correctamente': 'Producto insertado correctamente')
            setProductTitle('')
            setProductCode('')
            setProductFamily('')
            setHasError(false)
            setErrorMessage('')
        } catch (error) {
            setIsLoading(false)
            console.log('Error al insertar producto', error)
        }
    }

    useEffect(() => {
        if (id) {
            fetchProduct()
        }
    }, [id])

    return {
        productTitle,
        setProductTitle,
        productCode,
        setProductCode,
        productFamily,
        setIsLoading,
        setProductFamily,
        isLoading,
        errorMessage,
        hasError,
        insertProduct,
        product,
        fetchProduct,
    }
}