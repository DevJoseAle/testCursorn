
import { useHomeScreen } from '@/hooks/useHomeScreen';
import { Tables } from '@/types/supabase-types';
import { useRouter } from 'expo-router';
import React from 'react';
import { ActivityIndicator, Button, FlatList, Image, Pressable, Text, TouchableOpacity, View } from 'react-native';



export default function HomeScreen() {
  let {
        loading,
        productos,
        carrito,
        agregarAlCarrito,
        fetchProductos,
        router
    } = useHomeScreen()

  if (loading == true) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator color="blue" size={"large"} />
      </View>
    )
  }
  
  return (
    <View style={{ flex: 1, padding: 20, backgroundColor: 'white', justifyContent: 'center', alignItems: 'center' }}>
      <View>
        <Button title="AGREGAR PRODUCTO" onPress={() => router.navigate("/addProducts")} />
      </View>
      <FlatList
        data={productos}
        renderItem={({ item }) => <ProductCard item={item}/>}
        numColumns={1}
      />

    </View>
  )

}

interface Props {
  item: Tables<'productos'>
}
function ProductCard({ item }: Props) {
  const router = useRouter();
  return (
    <Pressable onPress={() => router.push(`/product/${item.codigo}`)} style={{ backgroundColor: 'white', padding: 20, marginVertical: 10, borderRadius: 10, borderWidth: 2, height: 350, justifyContent: 'flex-end' }}>
      <View>
        <Image
          resizeMode='cover'
          height={200}
          source={{
            uri: 'https://picsum.photos/200/300',
          }}
        />

      </View>
      <View style={{ justifyContent: 'flex-end', alignContent: 'flex-end', }}>
        <View>

          <Text numberOfLines={1} style={{ fontSize: 20 }}>{item.descripcion}</Text>
          <Text style={{ fontSize: 20, fontWeight: '600' }}>CLP: {item.codigo}</Text>
        </View>
        <TouchableOpacity
          onPress={() => router.push(`/addProducts?id=${item.codigo}`)}
          style={{ width: 150, backgroundColor: 'red', height: 50, borderRadius: 30, justifyContent: 'center' }}>
          <Text style={{ alignSelf: 'center', fontWeight: '600', color: 'white' }}>EDITAR PRODUCTO</Text>
        </TouchableOpacity>
      </View>
    </Pressable>
  );
}




// import { productData } from '@/products';
// import { PlatziProductResponse } from '@/types/PlatziProducts';
// // import { Image } from 'expo-image';
// import React, { useEffect, useState } from 'react';
// import { ActivityIndicator, Button, FlatList, Image, Text, TouchableOpacity, View } from 'react-native';



// export default function HomeScreen() {
//   const [loading, setLoading] = useState(false);
//   const [dataProductos, setdataProductos] = useState<PlatziProductResponse[]>([]);
//   const [carrito, setCarrito] = useState<PlatziProductResponse[]>([]);

//   const agregarAlCarrito = ( item: PlatziProductResponse ) => {
//     setCarrito([...carrito, item])
//     console.log(carrito)
//   }
//   const totalPagar = carrito.reduce( ( sum, item ) => sum + item.price, 0 );
//   const llamadoApi = async () => {
//     setLoading(true);
//     const data = await fetch('https://api.escuelajs.co/api/v1/products/');
//     const resp = await data.json() as PlatziProductResponse[];
//     setdataProductos(resp);
//     setLoading(false);
//   }

// useEffect(() => {
// llamadoApi();
// }, [])


//   if (loading == true) {
//     return (
//       <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
//         <ActivityIndicator color="blue" size={"large"} />
//       </View>
//     )
//   }

//   return (
//     <View style={{ flex: 1, padding: 20, backgroundColor: 'white', justifyContent: 'center', alignItems: 'center' }}>
//       <Text style={{ fontSize: 24, color: 'black', marginBottom: 20 }}>Pantalla de Inicio</Text>
//       <View>
//         <Text>Items en el Carrito: </Text>
//         <Text style={{fontSize: 30, fontWeight:'700'}}>{carrito.length}</Text>
//         <Text>Total a PAgar</Text>
//         <Text style={{fontSize: 30, fontWeight:'700'}}>{totalPagar}</Text>
//       </View>
//       <FlatList
//         data={dataProductos}
//         renderItem={({ item }) => <ProductCard item={item} agregarCarrito={agregarAlCarrito} />}
//         numColumns={1}
//       />

//     </View>
//   )

// }

// interface Props {
//   item: PlatziProductResponse
//   agregarCarrito: ( item: PlatziProductResponse ) => void
// }
// function ProductCard({ item, agregarCarrito }: Props) {
//   const blurhash =
//     '|rF?hV%2WCj[ayj[a|j[az_NaeWBj@ayfRayfQfQM{M|azj[azf6fQfQfQIpWXofj[ayj[j[fQayWCoeoeaya}j[ayfQa{oLj?j[WVj[ayayj[fQoff7azayj[ayj[j[ayofayayayj[fQj[ayayj[ayfjj[j[ayjuayj[';
//     const image = item.images[0]
//   return (
//     <View style={{ backgroundColor: 'white', padding: 20, marginVertical: 10, borderRadius: 10, borderWidth: 2, height: 350, justifyContent: 'flex-end' }}>
//         <View>
//           <Image
//           resizeMode='cover'
//           height={200}
//           source={{
//           uri: image,
//         }}
//            />

//         </View>
//       <View style={{ justifyContent: 'flex-end', alignContent: 'flex-end', }}>
//         <View>

//           <Text numberOfLines={1} style={{ fontSize: 20 }}>{item.title}</Text>
//           <Text style={{ fontSize: 20, fontWeight: '600' }}>CLP: {item.price}.990</Text>
//         </View>
//         <TouchableOpacity 
//         onPress={()=> agregarCarrito(item)}
//         style={{ width: 150, backgroundColor: 'red', height: 50, borderRadius: 30, justifyContent: 'center' }}>
//           <Text style={{ alignSelf: 'center', fontWeight: '600', color: 'white' }}>Agregar al Carrito</Text>
//         </TouchableOpacity>
//       </View>
//     </View>
//   );
// }