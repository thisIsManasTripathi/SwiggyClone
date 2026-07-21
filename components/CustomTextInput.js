import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput, FlatList, Pressable, Image } from 'react-native';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

export default function CustomTextInput(props) {
    return (
        <View style={styles.field}>
            <Text style={styles.label}>{props.fieldLabel}</Text>

            <TextInput
                value={props.fieldValue}
                onChangeText={(newText)=>{props.changeValue(newText, props.idx)}}
                editable={props.isEditing}
                style={styles.input}
                autoFocus={true}
                on
            />

            {!props.isEditing ?
                <Pressable style={styles.editButton} onPress={() => { props.changeEditStatus(props.idx) }}>
                    <Text style={styles.editText}>EDIT</Text>
                </Pressable>

                :
                <View style={{ flexDirection: "row", gap:10 }}>
                    <Pressable onPress={()=>{props.updateDetails(props.fieldName, props.fieldValue, props.idx)}}>
                        <MaterialCommunityIcons name="check" size={30} color="#dd4600" />
                    </Pressable>
                    <Pressable onPress={()=>{props.changeEditStatus(props.idx)}}>
                        <MaterialCommunityIcons name="close" size={30} color="#595959" />
                    </Pressable>

                </View>}
        </View>
    )
}
const styles = StyleSheet.create({
    field: {
        width: "90%",
        borderWidth: 1.5,
        borderColor: "#d9d9d9",
        borderRadius: 18,
        paddingHorizontal: 18,
        paddingVertical: 12,
        position: "relative",
        flexDirection:"row",
        justifyContent: "space-between",
        alignItems: "center"
    },

    label: {
        position: "absolute",
        top: -10,
        left: 18,
        backgroundColor: "#f2f2f2",
        paddingHorizontal: 6,
        color: "#6d6d6d",
        fontSize: 13,
        fontWeight: "600",
    },

    input: {
        fontSize: 16,
        color: "#222",
        paddingRight: 50,
        maxWidth:"80%"
    },

    editButton: {
        position: "absolute",
        right: 18,
        top: 22,
    },
    editText: {
        fontWeight: 700,
        color: "#dd4600"
    }
})