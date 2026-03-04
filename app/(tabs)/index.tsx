
// // import React, { useEffect, useRef } from 'react';
// // import { View, Text, StyleSheet, Animated, TouchableOpacity } from 'react-native';
// // import { MaterialCommunityIcons } from '@expo/vector-icons';

// // export default function HomeScreen() {
// //   const scaleAnim = useRef(new Animated.Value(1)).current;

// //   useEffect(() => {
// //     Animated.loop(
// //       Animated.sequence([
// //         Animated.timing(scaleAnim, {
// //           toValue: 1.05,
// //           duration: 800,
// //           useNativeDriver: true,
// //         }),
// //         Animated.timing(scaleAnim, {
// //           toValue: 1,
// //           duration: 800,
// //           useNativeDriver: true,
// //         }),
// //       ])
// //     ).start();
// //   }, []);

// //   const handlePress = () => {
// //     Animated.sequence([
// //       Animated.timing(scaleAnim, {
// //         toValue: 0.95,
// //         duration: 100,
// //         useNativeDriver: true,
// //       }),
// //       Animated.timing(scaleAnim, {
// //         toValue: 1.05,
// //         duration: 100,
// //         useNativeDriver: true,
// //       }),
// //     ]).start();
// //   };

// //   return (
// //     <View style={styles.container}>
// //       <Animated.View style={[styles.card, { transform: [{ scale: scaleAnim }] }]}>
// //         <MaterialCommunityIcons name="heart-pulse" size={70} color="#fff" />

// //         <Text style={styles.title}>Calculadora IMC</Text>
// //         <Text style={styles.subtitle}>Vamos cuidar da sua saúde 💙</Text>

// //         <TouchableOpacity style={styles.button} onPress={handlePress}>
// //           <Text style={styles.buttonText}>Começar</Text>
// //         </TouchableOpacity>
// //       </Animated.View>
// //     </View>
// //   );
// // }

// // const styles = StyleSheet.create({
// //   container: {
// //     flex: 1,
// //     backgroundColor: '#6C5CE7',
// //     alignItems: 'center',
// //     justifyContent: 'center',
// //   },
// //   card: {
// //     backgroundColor: '#A29BFE',
// //     width: '85%',
// //     padding: 30,
// //     borderRadius: 25,
// //     alignItems: 'center',
// //     elevation: 8,
// //   },
// //   title: {
// //     fontSize: 26,
// //     fontWeight: 'bold',
// //     color: '#fff',
// //     marginTop: 15,
// //   },
// //   subtitle: {
// //     fontSize: 16,
// //     color: '#f5f6fa',
// //     marginVertical: 10,
// //     textAlign: 'center',
// //   },
// //   button: {
// //     marginTop: 20,
// //     backgroundColor: '#fff',
// //     paddingVertical: 12,
// //     paddingHorizontal: 35,
// //     borderRadius: 20,
// //   },
// //   buttonText: {
// //     fontSize: 16,
// //     fontWeight: 'bold',
// //     color: '#6C5CE7',
// //   },
// // });


// import React, { useRef, useEffect, useState } from 'react';
// import {
//   View,
//   Text,
//   ScrollView,
//   TouchableOpacity,
//   Animated
// } from 'react-native';
// import { MaterialIcons } from '@expo/vector-icons';
// import { globalStyles } from '../../constants/styles';
// import { colors } from '../../constants/colors';
// import InputField from './../components/InputField';

// type ResultadoIMC = {
//   texto: string;
//   cor: string;
// };

// export default function HomeScreen() {
//   const [peso, setPeso] = useState<string>('');
//   const [altura, setAltura] = useState<string>('');
//   const [resultado, setResultado] = useState<ResultadoIMC | null>(null);

//   const scaleAnim = useRef(new Animated.Value(1)).current;

//   useEffect(() => {
//     Animated.loop(
//       Animated.sequence([
//         Animated.timing(scaleAnim, {
//           toValue: 1.05,
//           duration: 800,
//           useNativeDriver: true
//         }),
//         Animated.timing(scaleAnim, {
//           toValue: 1,
//           duration: 800,
//           useNativeDriver: true
//         })
//       ])
//     ).start();
//   }, []);

//   function calcularIMC() {
//     const pesoNum = parseFloat(peso.replace(',', '.'));
//     const alturaNum = parseFloat(altura.replace(',', '.')) / 100;

//     if (!pesoNum || !alturaNum) {
//       setResultado({
//         texto: 'Preencha os campos corretamente 😅',
//         cor: colors.warning
//       });
//       return;
//     }

//     const imc = pesoNum / (alturaNum * alturaNum);

//     let classificacao = '';
//     let cor = '';

//     if (imc < 18.5) {
//       classificacao = 'Abaixo do peso 🍃';
//       cor = colors.warning;
//     } else if (imc < 25) {
//       classificacao = 'Peso ideal 🎉';
//       cor = colors.success;
//     } else if (imc < 30) {
//       classificacao = 'Sobrepeso ⚠️';
//       cor = colors.warning;
//     } else {
//       classificacao = 'Obesidade 🚨';
//       cor = colors.danger;
//     }

//     setResultado({
//       texto: `IMC: ${imc.toFixed(1)}\n${classificacao}`,
//       cor
//     });
//   }

//   return (
//     <ScrollView style={globalStyles.container}>

//       {/* Cabeçalho */}
//       <View style={{
//         alignItems: 'center',
//         paddingVertical: 30
//       }}>
//         <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
//           <MaterialIcons
//             name="fitness-center"
//             size={90}
//             color={colors.primary}
//           />
//         </Animated.View>

//         <Text style={{
//           fontSize: 26,
//           fontWeight: 'bold',
//           color: colors.primary,
//           marginTop: 10
//         }}>
//           Calculadora IMC
//         </Text>

//         <Text style={{
//           color: colors.textSecondary,
//           marginTop: 5
//         }}>
//           Descubra sua classificação corporal
//         </Text>
//       </View>

//       {/* Card */}
//       <View style={{
//         backgroundColor: colors.card,
//         borderRadius: 20,
//         padding: 20,
//         marginHorizontal: 15,
//         elevation: 5
//       }}>
//         <InputField
//           label="Peso (kg)"
//           value={peso}
//           onChangeText={setPeso}
//           placeholder="Ex: 70.5"
//           keyboardType="numeric"
//         />

//         <InputField
//           label="Altura (cm)"
//           value={altura}
//           onChangeText={setAltura}
//           placeholder="Ex: 175"
//           keyboardType="numeric"
//         />

//         {/* Botão */}
//         <TouchableOpacity
//           onPress={calcularIMC}
//           style={{
//             backgroundColor: colors.primary,
//             padding: 15,
//             borderRadius: 12,
//             marginTop: 15,
//             alignItems: 'center'
//           }}
//         >
//           <Text style={{
//             color: '#fff',
//             fontWeight: 'bold',
//             fontSize: 16
//           }}>
//             Calcular IMC
//           </Text>
//         </TouchableOpacity>

//         {/* Resultado */}
//         {resultado && (
//           <View style={{
//             marginTop: 20,
//             padding: 15,
//             borderRadius: 12,
//             backgroundColor: `${resultado.cor}20`
//           }}>
//             <Text style={{
//               textAlign: 'center',
//               fontSize: 18,
//               fontWeight: 'bold',
//               color: resultado.cor
//             }}>
//               {resultado.texto}
//             </Text>
//           </View>
//         )}
//       </View>

//     </ScrollView>
//   );
// }



// import React, { useRef, useEffect, useState } from 'react';
// import {
//   View,
//   Text,
//   ScrollView,
//   TouchableOpacity,
//   Animated,
//   Vibration
// } from 'react-native';
// import { MaterialIcons } from '@expo/vector-icons';
// import { globalStyles } from '../../constants/styles';
// import { colors } from '../../constants/colors';
// import InputField from './../components/InputField';

// type ResultadoIMC = {
//   texto: string;
//   cor: string;
//   imc: number;
//   emoji: string;
// };

// type HistoricoItem = {
//   imc: number;
//   classificacao: string;
// };

// export default function HomeScreen() {
//   const [peso, setPeso] = useState<string>('');
//   const [altura, setAltura] = useState<string>('');
//   const [resultado, setResultado] = useState<ResultadoIMC | null>(null);
//   const [historico, setHistorico] = useState<HistoricoItem[]>([]);

//   const scaleIcon = useRef(new Animated.Value(1)).current;
//   const scaleButton = useRef(new Animated.Value(1)).current;
//   const progressAnim = useRef(new Animated.Value(0)).current;

//   useEffect(() => {
//     Animated.loop(
//       Animated.sequence([
//         Animated.timing(scaleIcon, {
//           toValue: 1.05,
//           duration: 900,
//           useNativeDriver: true
//         }),
//         Animated.timing(scaleIcon, {
//           toValue: 1,
//           duration: 900,
//           useNativeDriver: true
//         })
//       ])
//     ).start();
//   }, []);

//   function animarBotao() {
//     Animated.sequence([
//       Animated.timing(scaleButton, {
//         toValue: 0.95,
//         duration: 100,
//         useNativeDriver: true
//       }),
//       Animated.timing(scaleButton, {
//         toValue: 1,
//         duration: 100,
//         useNativeDriver: true
//       })
//     ]).start();
//   }

//   function calcularIMC() {
//     animarBotao();
//     Vibration.vibrate(80);

//     const pesoNum = parseFloat(peso.replace(',', '.'));
//     const alturaNum = parseFloat(altura.replace(',', '.')) / 100;

//     if (!pesoNum || !alturaNum) {
//       setResultado({
//         texto: 'Preencha os campos corretamente 😅',
//         cor: colors.warning,
//         imc: 0,
//         emoji: '🤔'
//       });
//       return;
//     }

//     const imc = pesoNum / (alturaNum * alturaNum);

//     let classificacao = '';
//     let cor = '';
//     let emoji = '';

//     if (imc < 18.5) {
//       classificacao = 'Abaixo do peso';
//       cor = colors.warning;
//       emoji = '🍃';
//     } else if (imc < 25) {
//       classificacao = 'Peso ideal';
//       cor = colors.success;
//       emoji = '🎉';
//     } else if (imc < 30) {
//       classificacao = 'Sobrepeso';
//       cor = colors.warning;
//       emoji = '⚠️';
//     } else {
//       classificacao = 'Obesidade';
//       cor = colors.danger;
//       emoji = '🚨';
//     }

//     Animated.timing(progressAnim, {
//       toValue: Math.min(imc, 40),
//       duration: 600,
//       useNativeDriver: false
//     }).start();

//     setResultado({
//       texto: `IMC: ${imc.toFixed(1)}\n${classificacao}`,
//       cor,
//       imc,
//       emoji
//     });

//     setHistorico(prev => [
//       { imc, classificacao },
//       ...prev
//     ]);
//   }

//   const progressWidth = progressAnim.interpolate({
//     inputRange: [0, 40],
//     outputRange: ['0%', '100%']
//   });

//   return (
//     <ScrollView style={globalStyles.container}>

//       {/* Cabeçalho Premium */}
//       <View style={{
//         alignItems: 'center',
//         paddingVertical: 30
//       }}>
//         <Animated.View style={{ transform: [{ scale: scaleIcon }] }}>
//           <MaterialIcons
//             name="monitor-heart"
//             size={90}
//             color={colors.primary}
//           />
//         </Animated.View>

//         <Text style={{
//           fontSize: 26,
//           fontWeight: 'bold',
//           color: colors.primary
//         }}>
//           Calculadora IMC
//         </Text>

//         <Text style={{ color: colors.textSecondary }}>
//           Acompanhe sua saúde corporal
//         </Text>
//       </View>

//       {/* Card */}
//       <View style={{
//         backgroundColor: colors.card,
//         borderRadius: 24,
//         padding: 20,
//         marginHorizontal: 15,
//         elevation: 6
//       }}>
//         <InputField
//           label="Peso (kg)"
//           value={peso}
//           onChangeText={setPeso}
//           placeholder="Ex: 70.5"
//           keyboardType="numeric"
//         />

//         <InputField
//           label="Altura (cm)"
//           value={altura}
//           onChangeText={setAltura}
//           placeholder="Ex: 175"
//           keyboardType="numeric"
//         />

//         {/* Botão Animado */}
//         <Animated.View style={{ transform: [{ scale: scaleButton }] }}>
//           <TouchableOpacity
//             onPress={calcularIMC}
//             style={{
//               backgroundColor: colors.primary,
//               padding: 16,
//               borderRadius: 14,
//               marginTop: 10,
//               alignItems: 'center'
//             }}
//           >
//             <Text style={{
//               color: '#fff',
//               fontWeight: 'bold',
//               fontSize: 16
//             }}>
//               Calcular IMC
//             </Text>
//           </TouchableOpacity>
//         </Animated.View>

//         {/* Barra de Progresso */}
//         {resultado && resultado.imc > 0 && (
//         // {resultado?.imc > 0 && ( ---------errro!!!
//           <View style={{
//             marginTop: 20
//           }}>
//             <Text style={{ marginBottom: 6, color: colors.textSecondary }}>
//               Índice IMC
//             </Text>

//             <View style={{
//               height: 10,
//               backgroundColor: colors.light,
//               borderRadius: 10,
//               overflow: 'hidden'
//             }}>
//               <Animated.View style={{
//                 height: 10,
//                 width: progressWidth,
//                 backgroundColor: resultado.cor
//               }} />
//             </View>
//           </View>
//         )}

//         {/* Resultado Lúdico */}
//         {resultado && (
//           <View style={{
//             marginTop: 20,
//             padding: 16,
//             borderRadius: 16,
//             backgroundColor: `${resultado.cor}20`,
//             alignItems: 'center'
//           }}>
//             <Text style={{ fontSize: 40 }}>
//               {resultado.emoji}
//             </Text>

//             <Text style={{
//               textAlign: 'center',
//               fontSize: 18,
//               fontWeight: 'bold',
//               color: resultado.cor
//             }}>
//               {resultado.texto}
//             </Text>
//           </View>
//         )}
//       </View>

//       {/* Histórico */}
//       {historico.length > 0 && (
//         <View style={{
//           marginTop: 25,
//           marginHorizontal: 15
//         }}>
//           <Text style={{
//             fontSize: 18,
//             fontWeight: 'bold',
//             color: colors.dark,
//             marginBottom: 10
//           }}>
//             Histórico 📊
//           </Text>

//           {historico.map((item, index) => (
//             <View
//               key={index}
//               style={{
//                 backgroundColor: colors.card,
//                 padding: 12,
//                 borderRadius: 14,
//                 marginBottom: 8,
//                 elevation: 2
//               }}
//             >
//               <Text style={{ fontWeight: 'bold' }}>
//                 IMC {item.imc.toFixed(1)}
//               </Text>

//               <Text style={{ color: colors.textSecondary }}>
//                 {item.classificacao}
//               </Text>
//             </View>
//           ))}
//         </View>
//       )}

//     </ScrollView>
//   );
// }









// import React, { useRef, useEffect, useState } from 'react';
// import {
//   View,
//   Text,
//   ScrollView,
//   TouchableOpacity,
//   Animated,
//   Vibration
// } from 'react-native';
// import { MaterialIcons } from '@expo/vector-icons';
// import { globalStyles } from '../../constants/styles';
// import { colors } from '../../constants/colors';
// import InputField from './../components/InputField';
// import { calcularIMCService } from '../../utils/imcCalculator';

// type ResultadoIMC = {
//   texto: string;
//   cor: string;
//   imc: number;
//   emoji: string;
// };

// type HistoricoItem = {
//   imc: number;
//   classificacao: string;
// };

// export default function HomeScreen() {
//   const [peso, setPeso] = useState<string>('');
//   const [altura, setAltura] = useState<string>('');
//   const [resultado, setResultado] = useState<ResultadoIMC | null>(null);
//   const [historico, setHistorico] = useState<HistoricoItem[]>([]);

//   const scaleIcon = useRef(new Animated.Value(1)).current;
//   const scaleButton = useRef(new Animated.Value(1)).current;
//   const progressAnim = useRef(new Animated.Value(0)).current;

//   useEffect(() => {
//     Animated.loop(
//       Animated.sequence([
//         Animated.timing(scaleIcon, {
//           toValue: 1.05,
//           duration: 900,
//           useNativeDriver: true
//         }),
//         Animated.timing(scaleIcon, {
//           toValue: 1,
//           duration: 900,
//           useNativeDriver: true
//         })
//       ])
//     ).start();
//   }, []);

//   function animarBotao() {
//     Animated.sequence([
//       Animated.timing(scaleButton, {
//         toValue: 0.95,
//         duration: 100,
//         useNativeDriver: true
//       }),
//       Animated.timing(scaleButton, {
//         toValue: 1,
//         duration: 100,
//         useNativeDriver: true
//       })
//     ]).start();
//   }



//   function calcularIMC() {
//     animarBotao();
//     Vibration.vibrate(80);

//     const resultadoCalculado = calcularIMCService(peso, altura, colors);

//     setResultado(resultadoCalculado);

//     if (resultadoCalculado.imc > 0) {
//       Animated.timing(progressAnim, {
//         toValue: Math.min(resultadoCalculado.imc, 40),
//         duration: 600,
//         useNativeDriver: false
//       }).start();

//       setHistorico(prev => [
//         {
//           imc: resultadoCalculado.imc,
//           classificacao: resultadoCalculado.classificacao
//         },
//         ...prev
//       ]);
//     }
//   }


//   const progressWidth = progressAnim.interpolate({
//     inputRange: [0, 40],
//     outputRange: ['0%', '100%']
//   });

//   return (
//     <ScrollView style={globalStyles.container}>

//       {/* Cabeçalho Premium */}
//       <View style={{
//         alignItems: 'center',
//         paddingVertical: 30
//       }}>
//         <Animated.View style={{ transform: [{ scale: scaleIcon }] }}>
//           <MaterialIcons
//             name="monitor-heart"
//             size={90}
//             color={colors.primary}
//           />
//         </Animated.View>

//         <Text style={{
//           fontSize: 26,
//           fontWeight: 'bold',
//           color: colors.primary
//         }}>
//           Calculadora IMC
//         </Text>

//         <Text style={{ color: colors.textSecondary }}>
//           Acompanhe sua saúde corporal
//         </Text>
//       </View>

//       {/* Card */}
//       <View style={{
//         backgroundColor: colors.card,
//         borderRadius: 24,
//         padding: 20,
//         marginHorizontal: 15,
//         elevation: 6
//       }}>
//         <InputField
//           label="Peso (kg)"
//           value={peso}
//           onChangeText={setPeso}
//           placeholder="Ex: 70.5"
//           keyboardType="numeric"
//         />

//         <InputField
//           label="Altura (cm)"
//           value={altura}
//           onChangeText={setAltura}
//           placeholder="Ex: 175"
//           keyboardType="numeric"
//         />

//         {/* Botão Animado */}
//         <Animated.View style={{ transform: [{ scale: scaleButton }] }}>
//           <TouchableOpacity
//             onPress={calcularIMC}
//             style={{
//               backgroundColor: colors.primary,
//               padding: 16,
//               borderRadius: 14,
//               marginTop: 10,
//               alignItems: 'center'
//             }}
//           >
//             <Text style={{
//               color: '#fff',
//               fontWeight: 'bold',
//               fontSize: 16
//             }}>
//               Calcular IMC
//             </Text>
//           </TouchableOpacity>
//         </Animated.View>

//         {/* Barra de Progresso */}
//         {resultado && resultado.imc > 0 && (
//           // {resultado?.imc > 0 && ( ---------errro!!!
//           <View style={{
//             marginTop: 20
//           }}>
//             <Text style={{ marginBottom: 6, color: colors.textSecondary }}>
//               Índice IMC
//             </Text>

//             <View style={{
//               height: 10,
//               backgroundColor: colors.light,
//               borderRadius: 10,
//               overflow: 'hidden'
//             }}>
//               <Animated.View style={{
//                 height: 10,
//                 width: progressWidth,
//                 backgroundColor: resultado.cor
//               }} />
//             </View>
//           </View>
//         )}

//         {/* Resultado Lúdico */}
//         {resultado && (
//           <View style={{
//             marginTop: 20,
//             padding: 16,
//             borderRadius: 16,
//             backgroundColor: `${resultado.cor}20`,
//             alignItems: 'center'
//           }}>
//             <Text style={{ fontSize: 40 }}>
//               {resultado.emoji}
//             </Text>

//             <Text style={{
//               textAlign: 'center',
//               fontSize: 18,
//               fontWeight: 'bold',
//               color: resultado.cor
//             }}>
//               {resultado.texto}
//             </Text>
//           </View>
//         )}
//       </View>

//       {/* Histórico */}
//       {historico.length > 0 && (
//         <View style={{
//           marginTop: 25,
//           marginHorizontal: 15
//         }}>
//           <Text style={{
//             fontSize: 18,
//             fontWeight: 'bold',
//             color: colors.dark,
//             marginBottom: 10
//           }}>
//             Histórico 📊
//           </Text>

//           {historico.map((item, index) => (
//             <View
//               key={index}
//               style={{
//                 backgroundColor: colors.card,
//                 padding: 12,
//                 borderRadius: 14,
//                 marginBottom: 8,
//                 elevation: 2
//               }}
//             >
//               <Text style={{ fontWeight: 'bold' }}>
//                 IMC {item.imc.toFixed(1)}
//               </Text>

//               <Text style={{ color: colors.textSecondary }}>
//                 {item.classificacao}
//               </Text>
//             </View>
//           ))}
//         </View>
//       )}

//     </ScrollView>
//   );
// }







import React, { useRef, useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Animated,
  Vibration
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { globalStyles } from '../../constants/styles';
import { colors } from '../../constants/colors';
import InputField from './../components/InputField';
import { calcularIMCService } from '../../utils/imcCalculator';

type ResultadoIMC = {
  texto: string;
  cor: string;
  imc: number;
  emoji: string;
};

type HistoricoItem = {
  imc: number;
  classificacao: string;
};

export default function HomeScreen() {
  const [peso, setPeso] = useState<string>('');
  const [altura, setAltura] = useState<string>('');
  const [resultado, setResultado] = useState<ResultadoIMC | null>(null);
  const [historico, setHistorico] = useState<HistoricoItem[]>([]);

  const scaleIcon = useRef(new Animated.Value(1)).current;
  const scaleButton = useRef(new Animated.Value(1)).current;
  const progressAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(scaleIcon, {
          toValue: 1.05,
          duration: 900,
          useNativeDriver: true
        }),
        Animated.timing(scaleIcon, {
          toValue: 1,
          duration: 900,
          useNativeDriver: true
        })
      ])
    ).start();
  }, []);

  function animarBotao() {
    Animated.sequence([
      Animated.timing(scaleButton, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true
      }),
      Animated.timing(scaleButton, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true
      })
    ]).start();
  }



  function calcularIMC() {
    animarBotao();
    Vibration.vibrate(80);

    const resultadoCalculado = calcularIMCService(peso, altura, colors);

    setResultado(resultadoCalculado);

    if (resultadoCalculado.imc > 0) {
      Animated.timing(progressAnim, {
        toValue: Math.min(resultadoCalculado.imc, 40),
        duration: 600,
        useNativeDriver: false
      }).start();

      setHistorico(prev => [
        {
          imc: resultadoCalculado.imc,
          classificacao: resultadoCalculado.classificacao
        },
        ...prev
      ]);
    }
  }


  const progressWidth = progressAnim.interpolate({
    inputRange: [0, 40],
    outputRange: ['0%', '100%']
  });

  return (
    <ScrollView style={globalStyles.container}>

      {/* Cabeçalho Premium */}
      <View style={{
        alignItems: 'center',
        paddingVertical: 30
      }}>
        <Animated.View style={{ transform: [{ scale: scaleIcon }] }}>
          <MaterialIcons
            name="monitor-heart"
            size={90}
            color={colors.primary}
          />
        </Animated.View>

        <Text style={{
          fontSize: 26,
          fontWeight: 'bold',
          color: colors.primary
        }}>
          Calculadora IMC
        </Text>

        <Text style={{ color: colors.textSecondary }}>
          Acompanhe sua saúde corporal
        </Text>
      </View>

      {/* Card */}
      <View style={{
        backgroundColor: colors.card,
        borderRadius: 24,
        padding: 20,
        marginHorizontal: 15,
        elevation: 6
      }}>
        <InputField
          label="Peso (kg)"
          value={peso}
          onChangeText={setPeso}
          placeholder="Ex: 70.5"
          keyboardType="numeric"
        />

        <InputField
          label="Altura (cm)"
          value={altura}
          onChangeText={setAltura}
          placeholder="Ex: 175"
          keyboardType="numeric"
        />

        {/* Botão Animado */}
        <Animated.View style={{ transform: [{ scale: scaleButton }] }}>
          <TouchableOpacity
            onPress={calcularIMC}
            style={{
              backgroundColor: colors.primary,
              padding: 16,
              borderRadius: 14,
              marginTop: 10,
              alignItems: 'center'
            }}
          >
            <Text style={{
              color: '#fff',
              fontWeight: 'bold',
              fontSize: 16
            }}>
              Calcular IMC
            </Text>
          </TouchableOpacity>
        </Animated.View>

        {/* Barra de Progresso */}
        {resultado && resultado.imc > 0 && (
          // {resultado?.imc > 0 && ( ---------errro!!!
          <View style={{
            marginTop: 20
          }}>
            <Text style={{ marginBottom: 6, color: colors.textSecondary }}>
              Índice IMC
            </Text>

            <View style={{
              height: 10,
              backgroundColor: colors.light,
              borderRadius: 10,
              overflow: 'hidden'
            }}>
              <Animated.View style={{
                height: 10,
                width: progressWidth,
                backgroundColor: resultado.cor
              }} />
            </View>
          </View>
        )}

        {/* Resultado Lúdico */}
        {resultado && (
          <View style={{
            marginTop: 20,
            padding: 16,
            borderRadius: 16,
            backgroundColor: `${resultado.cor}20`,
            alignItems: 'center'
          }}>
            <Text style={{ fontSize: 40 }}>
              {resultado.emoji}
            </Text>

            <Text style={{
              textAlign: 'center',
              fontSize: 18,
              fontWeight: 'bold',
              color: resultado.cor
            }}>
              {resultado.texto}
            </Text>
          </View>
        )}
      </View>

      {/* Histórico */}
      {historico.length > 0 && (
        <View style={{
          marginTop: 25,
          marginHorizontal: 15
        }}>
          <Text style={{
            fontSize: 18,
            fontWeight: 'bold',
            color: colors.dark,
            marginBottom: 10
          }}>
            Histórico 📊
          </Text>

          {historico.map((item, index) => (
            <View
              key={index}
              style={{
                backgroundColor: colors.card,
                padding: 12,
                borderRadius: 14,
                marginBottom: 8,
                elevation: 2
              }}
            >
              <Text style={{ fontWeight: 'bold' }}>
                IMC {item.imc.toFixed(1)}
              </Text>

              <Text style={{ color: colors.textSecondary }}>
                {item.classificacao}
              </Text>
            </View>
          ))}
        </View>
      )}

    </ScrollView>
  );
}