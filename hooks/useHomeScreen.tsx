import { supabase } from "@/supabaseClient";
import { PlatziProductResponse } from "@/types/PlatziProducts";
import { Tables } from "@/types/supabase-types";
import { useRouter } from "expo-router";
import { useState, useEffect } from "react";

export const useHomeScreen = () => {
  const [loading, setLoading] = useState(false);
  const [carrito, setCarrito] = useState<PlatziProductResponse[]>([]);
  const [productos, setProductos] = useState<Tables<'productos'>[]>([])
  const router = useRouter();
  const agregarAlCarrito = (item: PlatziProductResponse) => {
    setCarrito([...carrito, item])
    console.log(carrito)
  }
 
  const fetchProductos = async () => {
    setLoading(true)
    try {
      let {data: newProducts, error: newError} = await supabase
      .from('productos')
      .select('*')
      if(newError){
        setLoading(false)
        return
      }
      setProductos(newProducts ?? []);
      setLoading(false)
    } catch (error) {
      setLoading(false)
      console.log("Error ")
    }
  }
  useEffect(() => {
    fetchProductos();
  }, [])


    return {
        loading,
        productos,
        carrito,
        agregarAlCarrito,
        fetchProductos,
        router
    }
}