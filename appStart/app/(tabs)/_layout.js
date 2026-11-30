import { Tabs } from "expo-router";
import { IconCategory, IconClients, IconHome, IconProducts, IconUsers } from "../../components/ui/icons";

 export default function TabsLayout(){
   return (
     <Tabs>

       <Tabs.Screen
        name="index"
        options={{
            title:"Inicio",
            tabBarIcon: ()=>(
                <IconHome/>
            )
        }}
       /> 
       <Tabs.Screen
        name="products"
        options={{
            title:"Productos",
            tabBarIcon: ()=>(
                <IconProducts/>
            )
        }}
       /> 
       <Tabs.Screen
        name="category"
        options={{
            title:"Categoria",
            tabBarIcon: ()=>(
                <IconCategory/>
            )
        }}
       /> 
        <Tabs.Screen
        name="clients"
        options={{
            title:"Clientes",
            tabBarIcon: ()=>(
                <IconClients/>
            )
        }}
       /> 
        <Tabs.Screen
        name="users"
        options={{
            title:"Usuarios",
            tabBarIcon: ()=>(
                <IconUsers/>
            )
        }}
       /> 
       
     </Tabs>
   )
 }
 