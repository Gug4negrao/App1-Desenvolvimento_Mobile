import { View, Text, Image, Linking, TouchableOpacity } from 'react-native';

function App(){
    let nome = 'Joseffe';
    let img = 'https://media.licdn.com/dms/image/v2/D4D03AQHrtX0fe5QOJg/profile-displayphoto-shrink_200_200/B4DZc4R3P1GUAc-/0/1748995897701?e=2147483647&v=beta&t=joD7a1Jo5P12rODSJBN2-yWK3z87YfPjyJiQMwxjluw';

    const abrirLink = () => {
      Linking.openURL('https://gustavo-vilaronga.com.br/#projects');
    };

  return(
     <View style={{ padding: 20, display: 'flex', alignItems: 'center'}}>
        <Image
          source={{ uri: img }}
          style={{ width: 200, height: 200}}
        />

        <View style={{ marginTop: 20, width: '100%'}}>
          <Text style={{ fontSize: 16, fontWeight: 'bold'}}>Dados Pessoais:</Text>
          <View style={{marginLeft: 10, marginTop: 5}}>
            <Text>
              <Text style={{fontWeight: 500}}>Nome:</Text> Gustavo Negrão Vilaronga
            </Text>
            <Text>
              <Text style={{fontWeight: 500}}>Idade:</Text> 20 anos
            </Text>
          </View>

          <Text style={{ marginTop: 20, fontSize: 16, fontWeight: 'bold'}}>Formação:</Text>
          <View style={{marginLeft: 10, marginTop: 5}}>
            <Text>
              Ensino médio completo
            </Text>
            <Text>
              <Text style={{fontWeight: 500}}>Técnico:</Text> Análise e Desenvolvimento de Sistemas
            </Text>
            <Text>
              <Text style={{fontWeight: 500}}>Tecnólogo:</Text> Sistemas para Internet (Em Curso)
            </Text>
          </View>
          
          <Text style={{ marginTop: 20, fontSize: 16, fontWeight: 'bold'}}>Experiência:</Text>
          <View style={{marginLeft: 10, marginTop: 5}}>
            <Text>
              <Text style={{fontWeight: 500}}>2023 - 04/2024:</Text> Social Media - Biaótica
            </Text>
            <Text>
              <Text style={{fontWeight: 500}}>05/2024 - o momento:</Text> Dev FullStack - Numax LTDA
            </Text>
          </View>
          
          <Text style={{ marginTop: 20, fontSize: 16, fontWeight: 'bold'}}>Projetos:</Text>
          <View style={{marginLeft: 10, marginTop: 5}}>
            <TouchableOpacity onPress={abrirLink}>
              <Text style={{color: 'darkblue', fontWeight: 500}}>Clique aqui para acessar os meus projetos!</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
  )
}

export default App;