import { Pressable, StyleSheet, Text, View } from "react-native";

export default function CardCategory({ id, name, description, DeleteItem }) {


    const deleteItemCard = (id) => {
        DeleteItem(id)
    }
    return (
        <View style={styles.card}>
            <Text style={styles.title}>Nombre: </Text>
            <Text>{name}</Text>
            <Text style={styles.title}>Descripción: </Text>
            <Text>{description} </Text>
            <Pressable
                onPress={() => deleteItemCard(id)}
            >
                <Text style={styles.deleteBtn}>Eliminar </Text>
            </Pressable>

        </View>
    )
}


const styles = StyleSheet.create({
    card: {
        borderRadius: 8,
        backgroundColor: '#F2E9E9',
        marginTop: 8,
        padding: 9,
        borderBottomWidth: 2,
        flex: 1
    },

    title: {
        fontWeight: 'bold',
        fontSize: 15
    },
    deleteBtn: {
        color: 'red'
    }
})