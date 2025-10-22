import { StyleSheet, View, Text, TouchableOpacity } from "react-native";

const TaskBar = (props)=>{
    return(
        <View style={styles.container}>
            <View style={styles.leftView}>
                <TouchableOpacity style={styles.square}/>
                <Text style={styles.todoText}>{props.text}</Text>
            </View>
            <TouchableOpacity style={styles.circle}/>
        </View>
    )
}

export const styles = StyleSheet.create({
    container:{
        backgroundColor: '#0a6ea9',
        width: '100%',
        borderRadius: 10,
        padding:15,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between'
    },
    leftView:{
        flex:1,
        height:'100%',
        padding: 2,
        alignItems:'center',
        width: '85%',
        flexDirection:'row',
        gap:15,
    },
    todoText:{
        color: 'white',
        fontSize: 20,
        fontWeight: 'bold'
    },
    square:{
        width:20,
        height: 20,
        backgroundColor: 'white',
        borderRadius: 2
    },
    circle:{
        width:25,
        height: 25,
        backgroundColor: '#0a6ea9',
        borderRadius: 2,
        borderRadius:'100%',
        marginRight:5,
        borderColor:'white',
        borderWidth:1
    }
})

export default TaskBar