
import { StatusBar } from 'expo-status-bar';
import {SafeAreaProvider} from "react-native-safe-area-context";
import {SafeAreaView} from "react-native-safe-area-context";
import { StyleSheet, Text, View, Image, Button, TextInput } from 'react-native';
import { useState } from 'react';


export default function App() {
    const [email, setEmail] = useState('');
    return (
        <SafeAreaProvider>
            <SafeAreaView style={styles.container}>
                <View style={styles.topBar}>
                    <Text style={styles.title}>
                        Lab 1 React Native
                    </Text>
                </View>

                <Image
                    source={require('./assets/bildlab1.png')}
                    style={styles.image}
                    resizeMode="contain"
                    accessibilityLabel="Lab icon"
                />
                <View style={styles.buttonRow}>
                    <Button
                        title="Button1"
                        onPress={() => {}}
                    />
                    <Button
                        title="Button2"
                        onPress={() => {}}
                    />
                </View>

                <View style={styles.buttonRow}>
                    <Button
                        title="Button3"
                        onPress={() => {}}
                    />
                    <Button
                        title="Button4"
                        onPress={() => {}}
                    />
                </View>

                <View style={styles.emailRow}>
                    <Text style={styles.emailLabel}>Email:</Text>
                    
                    <TextInput
                        style={styles.emailInput}
                        value={email}
                        onChangeText={setEmail}
                        placeholder="Enter your email"
                        keyboardType="email-address"
                    />
                </View>

                <StatusBar style="auto" />
            </SafeAreaView>
        </SafeAreaProvider>      
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'flex-start',
    },
    topBar: {
        backgroundColor: '#53af37',
        width: '100%',
        height: 60,
        paddingHorizontal: 20,
        justifyContent: 'center',
    },
    title: {
        color: '#fff',
        fontSize: 20,
        fontWeight: 'bold',
    },
    image: {
        width: 200,
        height: 200,
        marginTop: 40,
    },
    buttonRow: {
        width: '100%',
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginTop: 20,
        alignItems: 'center',
    },

    emailRow: {
        width: '100%',
        flexDirection: 'row',
        paddingLeft: 20,
        paddingRight: 60,
        marginTop: 50,
        alignItems: 'center',
    },
    emailLabel: {
        fontSize: 16,
        flex: 1,
    },
    emailInput: {
        flex: 2,
        height: 40,
        fontSize: 16,
        borderColor: 'gray',
        borderBottomWidth: 1,
        borderBottomColor: 'gray',
    },
});
