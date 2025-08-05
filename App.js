import { StatusBar } from 'expo-status-bar';
import {Image, ScrollView, StyleSheet, Text, View} from 'react-native';

export default function App() {
  return (
    <ScrollView>

      <Image style={styles.img} source={require('./assets/icon.png')}></Image>

      <Text style={styles.textoGrande}>Hello World!</Text>
      <Text style={styles.textoGrande}>Texto 1</Text>
      <Text style={styles.textoGrande}>Texto 2</Text>
      <Text style={styles.textoGrande}>Texto 3</Text>
      <Text style={styles.textoGrande}>Texto 4</Text>
      <Text style={styles.textoGrande}>Texto 5</Text>
      <Text style={styles.textoGrande}>Texto 6</Text>
      <Text style={styles.textoGrande}>Texto 7</Text>
      <Text style={styles.textoGrande}>Texto 8</Text>
      <Text style={styles.textoGrande}>Texto 9</Text>
      <Text style={styles.textoGrande}>Texto 10</Text>
      <Text style={styles.textoGrande}>Texto 11</Text>
      <Text style={styles.textoGrande}>Texto 12</Text>
      <Text style={styles.textoGrande}>Texto 13</Text>
      <Text style={styles.textoGrande}>Texto 14</Text>
      <Text style={styles.textoGrande}>Texto 15</Text>

      <View style={styles.divPai}>

        <View style={styles.red}></View>

        <View style={styles.blue}></View>

        <View style={styles.green}></View>

      </View>

      <StatusBar style="auto" />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
  },

  textoGrande: {
    fontSize: 50
  },

  img: {
    width: '100%',
    height: 200,
    resizeMode: 'cover',
  },

  red: {
    height: 100,
    flex: 1,
    backgroundColor: 'red'
  },

  blue: {
    height: 100,
    flex: 1,
    backgroundColor: 'blue'
  },

  green: {
    height: 100,
    flex: 1,
    backgroundColor: 'green'
  },

  divPai: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
});

