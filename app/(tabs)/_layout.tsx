import React from 'react';
import { Tabs } from 'expo-router';
import { Button, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';


export default function RootLayout(){
  return(
    <Tabs >
    <Tabs.Screen 
    name="index"
    
    options={{
      
      title:"",
       headerRight: () => <CustomButton/> ,
       headerLeft: () => <Text>Left</Text>,
       headerStyle: { backgroundColor: 'blue' },
       tabBarIcon: ({ color }) => <Ionicons size={28} name="home-outline" color={color} />,
    }}
    />
    <Tabs.Screen 
    name="explore"
      options={{
      title:"",
          tabBarIcon: ({ color }) => <Ionicons size={28} name="planet-outline" color={color} />
        }}
    />
    <Tabs.Screen 
    name="tab2"
       options={{
      headerTitle: "Custom Title",
      tabBarLabel: "",
      tabBarIcon: ({ color }) => <Ionicons size={28} name="document-outline" color={color} />
        }}
    />
    <Tabs.Screen 
    name="(productStack)"
       options={{
        headerShown: false,
      headerTitle: "Custom Title",
      tabBarLabel: "",
      tabBarIcon: ({ color }) => <Ionicons size={28} name="gift-outline" color={color} />
        }}
    />
  </Tabs>
  )
}


const CustomButton = () =>{
  return(
    <TouchableOpacity style={{ width: 40, height: 20, backgroundColor: 'red'}}>
      <Ionicons name="basketball-outline" size={20} color="white"/>
    </TouchableOpacity>
  )
}

// import { Tabs } from 'expo-router';
// import React from 'react';
// import { Platform } from 'react-native';

// import { HapticTab } from '@/components/HapticTab';
// import { IconSymbol } from '@/components/ui/IconSymbol';
// import TabBarBackground from '@/components/ui/TabBarBackground';
// import { Colors } from '@/constants/Colors';
// import { useColorScheme } from '@/hooks/useColorScheme';

// export default function TabLayout() {
//   const colorScheme = useColorScheme();

//   return (
//     <Tabs
//       screenOptions={{
//         tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
//         headerShown: false,
//         tabBarButton: HapticTab,
//         tabBarBackground: TabBarBackground,
//         tabBarStyle: Platform.select({
//           ios: {
//             // Use a transparent background on iOS to show the blur effect
//             position: 'absolute',
//           },
//           default: {},
//         }),
//       }}>
//       <Tabs.Screen
//         name="index"
//         options={{
//           title: 'Home',
//           tabBarIcon: ({ color }) => <IconSymbol size={28} name="house.fill" color={color} />,
//         }}
//       />
//       <Tabs.Screen
//         name="explore"
//         options={{
//           title: 'Explore',
//           tabBarIcon: ({ color }) => <IconSymbol size={28} name="paperplane.fill" color={color} />,
//         }}
//       />
//     </Tabs>
//   );
// }
