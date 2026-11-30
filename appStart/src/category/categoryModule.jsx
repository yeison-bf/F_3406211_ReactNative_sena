import axios from "axios";
import { useEffect, useState } from "react";
import { FlatList, Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import CardCategory from "./components/cardListCategory";

export default function CategoryModule() {

    // Variable para la urb base
    const url = process.env.EXPO_PUBLIC_API_URL;

    // Variable global para almacenar los datos y listar
    const [categoryList, setCategoryList] = useState([])
    const [isVisible, setIsVisible] = useState(false)


    // Variables para almacenar los datos del formulario:
    const [name, setName] = useState("")
    const [description, setdescription] = useState("")
    const [image, setimage] = useState("")

    // Función para listar datos
    const ListData = async () => {
        try {
            let data = await axios.get(`${url}/categories`)
            setCategoryList(data.data.data)
        } catch (error) {
            console.error(error)
        }
    }


    // Función para eliminar un dato
    const DeleteItem = async (id) => {
        try {
            let data = await axios.delete(`${url}/categories/${id}`)
            if (data.data.success) {
                ListData()
            }
        } catch (error) {
            console.error(error)
        }
    }

    // Función para guardar datos
    const saveData = async () => {
        console.log({ name, description, image })
        try {
            let data = await axios.post(`${url}/categories`, { name, description, image })
            console.log(data)
            if (data.data.success) {
                ListData()
            }
            setIsVisible(!isVisible)
        } catch (error) {
            console.error(error)
        }
    }

    // Función para renderizar la función de listar
    useEffect(() => {
        ListData()
    }, [])

    return (
        <View style={{ flex: 1 }}>
            <Pressable style={styles.btnNew}
                onPress={() => setIsVisible(!isVisible)}>
                <Text>+</Text>
            </Pressable>

            <ScrollView>
                <View style={styles.contentCategory}>
                    <FlatList
                        data={categoryList}
                        keyExtractor={(item) => item._id}
                        renderItem={({ item }) => (
                            <CardCategory
                                id={item._id}
                                name={item.name}
                                description={item.description}
                                DeleteItem={DeleteItem}
                            />
                        )}
                    >
                    </FlatList>
                </View>
            </ScrollView>

            <Modal
                visible={isVisible}
                animationType="slide"
            >
                <View style={styles.contenModal} >
                    <View style={styles.headerModal}>
                        <Text style={styles.title}>Nueva Categoria</Text>
                        <Pressable style={styles.btnClose}
                            onPress={() => setIsVisible(!isVisible)}>
                            <Text style={styles.title}>X</Text>
                        </Pressable>
                    </View>
                    <View style={styles.form}>
                        <Text>Nombre</Text>
                        <TextInput
                            value={name}
                            onChangeText={setName}
                            style={styles.inputForm}
                        />
                        <Text>Descripción</Text>
                        <TextInput
                            value={description}
                            onChangeText={setdescription}
                            style={styles.inputForm}
                        />
                        <Text>Url Imagen</Text>
                        <TextInput
                            value={image}
                            onChangeText={setimage}
                            style={styles.inputForm}
                        />

                        <Pressable style={styles.btnSave}
                            onPress={saveData}>
                            <Text style={styles.title}>GUARDAR DATOS</Text>
                        </Pressable>
                    </View>
                </View>
            </Modal>
        </View>
    )
}


const styles = StyleSheet.create({
    contentCategory: {
        padding: 19,
    },
    btnNew: {
        position: 'absolute',
        bottom: 10,
        right: 10,
        backgroundColor: 'red',
        width: 60,
        height: 60,
        borderRadius: 50,
        zIndex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },

    // Diseño del modal
    contenModal: {
        flex: 1
    },

    headerModal: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        height: 60,
        backgroundColor: 'black',
        alignItems: 'center'
    },
    title: {
        fontSize: 22,
        color: 'white'
    },

    // FORMULARIO
    form: {
        padding: 9,
        flex: 1
    },
    inputForm: {
        height: 40,
        borderRadius: 10,
        border: '1px solid'
    },
    btnSave: {
        position: 'absolute',
        bottom: 20,
        backgroundColor: 'black',
        width: '95%',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 8,
        borderRadius: 8

    }
})