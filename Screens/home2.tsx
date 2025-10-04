import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../types'; // Certifique-se que o caminho esteja correto
import { supabase } from '../lib/supabase'; // Ajuste o caminho conforme necessário
import { BoxGeometry } from 'three';
import { Platform } from 'react-native'; // ajustar desing web e mobile
import {AntDesign, Entypo, FontAwesome, FontAwesome5, Ionicons, MaterialCommunityIcons} from '@expo/vector-icons'; // ícones
import { LinearGradient } from 'expo-linear-gradient';



type HomeScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Home'>;

const Home2Screen = () => {
  const navigation = useNavigation<HomeScreenNavigationProp>();
  const [username, setUsername] = useState('');

  useEffect(() => {
    const fetchUsername = async () => {
      const { data: { user }, error: userError } = await supabase.auth.getUser(); // Obtém o usuário logado
      
      if (user) {
        const { data, error } = await supabase
          .from('profiles')
          .select('username')
          .eq('id', user.id) // Filtra pelo ID do usuário logado
          .single(); // Espera um único objeto

        if (data) setUsername(data.username);
        if (error) console.error(error);
      }
      
      if (userError) console.error(userError);
    };

    fetchUsername();
  }, []);


  return (
    <ScrollView style={styles.container}
    showsVerticalScrollIndicator={false} // remove a barra vertical
                 showsHorizontalScrollIndicator={false} >
      <Text style={styles.title}>MathCore</Text>
      <Text style={styles.prompt}>O que vamos aprender hoje, {username}?</Text>

      <View style={{ alignItems: 'center', flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-around' }}>


      <TouchableOpacity style={styles.BoxGeometria}  onPress={() => navigation.navigate('Home')}>
  <Text style={styles.TextBox}>Geometria</Text>
  <Ionicons name="shapes" size={110} style={{ marginTop: 50, }} />
  <View style={styles.GeoPogress}>
    <LinearGradient
      colors={['#219d40', '#FFFFFF']}
      locations={[0.25, 0.01]} //Branco vai de 100% a 1%, verde de 25% a indefinido
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
      style={StyleSheet.absoluteFill} // Preenche o contêiner com o gradiente
    />
    <Text style={{ color: '#000', fontWeight: 'bold', textAlign: 'center' ,width: '100%', zIndex: 1, fontSize: 25}}>
      25%
    </Text>
  </View>
  </TouchableOpacity>


  <TouchableOpacity style={styles.BoxFinc}  onPress={() => navigation.navigate('Home')}>
  <Text style={styles.TextBox}>Matemática Financeira</Text>
  <Entypo name="bar-graph" size={110} style={{ marginTop: 50, }} />
  <View style={styles.FincPogress}>
    <LinearGradient
      colors={['#219d40', '#FFFFFF']}
      locations={[1, 0.01]} //Branco vai de 100% a 1%, verde de 0% a indefinido
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
      style={StyleSheet.absoluteFill} // Preenche o contêiner com o gradiente
    />
    <Text style={{ color: '#000', fontWeight: 'bold', textAlign: 'center' ,width: '100%', zIndex: 1, fontSize: 25}}>
      100%
    </Text>
  </View>
  </TouchableOpacity>


  <TouchableOpacity style={styles.BoxMat}  onPress={() => navigation.navigate('Home')}>
  <Text style={styles.TextBox}>Matemática Básica</Text>
  <MaterialCommunityIcons name="division" size={110} style={{ marginTop: 50, }} />
  <View style={styles.BasicPogress}>
    <LinearGradient
      colors={['#219d40', '#FFFFFF']}
      locations={[0.37, 0.01]} //Branco vai de 100% a 1%, verde de 0% a indefinido
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
      style={StyleSheet.absoluteFill} // Preenche o contêiner com o gradiente
    />
    <Text style={{ color: '#000', fontWeight: 'bold', textAlign: 'center' ,width: '100%', zIndex: 1, fontSize: 25}}>
      37%
    </Text>
  </View>
  </TouchableOpacity>


  <TouchableOpacity style={styles.BoxAlgebra}  onPress={() => navigation.navigate('Home')}>
  <Text style={styles.TextBox}>Álgebra</Text>
  <FontAwesome5 name="square-root-alt" size={110} style={{ marginTop: 50, }} />
  <View style={styles.AlgbPogress}>
    <LinearGradient
      colors={['#219d40', '#FFFFFF']}
      locations={[0, 0.01]} //Branco vai de 100% a 1%, verde de 0% a indefinido
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
      style={StyleSheet.absoluteFill} // Preenche o contêiner com o gradiente
    />
    <Text style={{ color: '#000', fontWeight: 'bold', textAlign: 'center' ,width: '100%', zIndex: 1, fontSize: 25}}>
      0%
    </Text>
  </View>
  </TouchableOpacity>

  </View>


      
      
    </ScrollView>
  );
 
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
    padding: 20,
  },
  title: {
     textAlign: 'center',
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  prompt: {
    fontSize: 24,
    color: '#94A3B8',
    textAlign: 'center',
  
},


BoxGeometria: {
  alignItems: 'center',
  width: Platform.OS === 'web' ? 350 : 200, // 350 para web, 200 para mobile
  height: Platform.OS === 'web' ? 350 : 200,
  backgroundColor: '#731dca' ,
  borderRadius: 10,
  marginTop: 20,
  marginVertical: 86, // Espaço vertical entre os boxes
  marginEnd: 200, // Espaço à direita
  marginStart: 200, // Espaço à esquerda
},


BoxAlgebra: {
  alignItems: 'center',
  width: Platform.OS === 'web' ? 350 : 200, // 350 para web, 200 para mobile
  height: Platform.OS === 'web' ? 350 : 200,
  backgroundColor: '#2c3c92' ,
  borderRadius: 10,
  marginTop: 20,
  marginVertical: 86, // Espaço vertical entre os boxes
  marginEnd: 200, // Espaço à direita
  marginStart: 200, // Espaço à esquerda
},


BoxFinc: {
  alignItems: 'center',
  width: Platform.OS === 'web' ? 350 : 200, // 350 para web, 200 para mobile
  height: Platform.OS === 'web' ? 350 : 200,
  backgroundColor: '#4b843d' ,
  borderRadius: 10,
  marginTop: 20,
  marginVertical: 86, // Espaço vertical entre os boxes
  marginEnd: 200, // Espaço à direita
  marginStart: 200, // Espaço à esquerda
},


BoxMat: {
  alignItems: 'center',
  width: Platform.OS === 'web' ? 350 : 200, // 350 para web, 200 para mobile
  height: Platform.OS === 'web' ? 350 : 200,
  backgroundColor: '#5c1dcb' ,
  borderRadius: 10,
  marginTop: 20,
  marginVertical: 86, // Espaço vertical entre os boxes
  marginEnd: 200, // Espaço à direita
  marginStart: 200, // Espaço à esquerda
},


TextBox: {
  color: '#FFFFFF',
  fontSize: 25,
  marginTop: 30,
},


GeoPogress: { // barra de progresso geometria
    borderWidth: 3,
    flexDirection: 'row',
    width: 200,
    height: 50,
    marginTop: 50,
    borderRadius: 100,
    overflow: 'hidden',
    alignItems: 'center',
  },

  BasicPogress: { // barra de progresso matemática básica
    borderWidth: 3,
    flexDirection: 'row',
    width: 200,
    height: 50,
    marginTop: 50,
    borderRadius: 100,
    overflow: 'hidden',
    alignItems: 'center',
  },

  FincPogress: { // barra de progresso matemática financeira
    borderWidth: 3,
    flexDirection: 'row',
    width: 200,
    height: 50,
    marginTop: 50,
    borderRadius: 100,
    overflow: 'hidden',
    alignItems: 'center',
  },

  AlgbPogress: { // barra de progresso álgebra
    borderWidth: 3,
    flexDirection: 'row',
    width: 200,
    height: 50,
    marginTop: 50,
    borderRadius: 100,
    overflow: 'hidden',
    alignItems: 'center',
  },
});

export default Home2Screen;