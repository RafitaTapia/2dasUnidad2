// App.js
import { SafeAreaView, View, Text, Button } from 'react-native';
import 'react-native-gesture-handler'; // debe ser lo primero
import React from 'react';
import {
  StyleSheet,
  TouchableOpacity,
  Image,
  FlatList,
  ScrollView,
  Dimensions,
} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator, DrawerContentScrollView } from '@react-navigation/drawer';
import { enableScreens } from 'react-native-screens';

enableScreens();

const Drawer = createDrawerNavigator();
const { width } = Dimensions.get('window');

/* ---------- ICONO HAMBURGUESA SIMPLE ---------- */
function HamburgerIcon({ onPress }) {
  return (
    <TouchableOpacity onPress={onPress} style={styles.hamburgerButton}>
      <View style={styles.hamburgerLine} />
      <View style={[styles.hamburgerLine, { width: 18 }]} />
      <View style={[styles.hamburgerLine, { width: 14 }]} />
    </TouchableOpacity>
  );
}

/* ---------- CUSTOM DRAWER CONTENT (Figura 2 look) ---------- */
function CustomDrawerContent(props) {
  const { state, descriptors, navigation } = props;
  return (
    <DrawerContentScrollView {...props} contentContainerStyle={styles.drawerContainer}>
      <SafeAreaView style={{ flex: 1 }}>
        <View style={styles.drawerHeader}>
          <Text style={styles.drawerHeaderTitle}>Menu</Text>
        </View>

        {/* Items */}
        {state.routes.map((route, index) => {
          const focused = state.index === index;
          const label = descriptors[route.key].options.title ?? route.name;

          return (
            <TouchableOpacity
              key={route.key}
              onPress={() => navigation.navigate(route.name)}
              style={[
                styles.drawerItem,
                focused ? styles.drawerItemActive : null,
              ]}
            >
              <Text style={[styles.drawerLabel, focused ? styles.drawerLabelActive : null]}>
                {label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </SafeAreaView>
    </DrawerContentScrollView>
  );
}

/* ---------- HOME SCREEN (Figura 1) ---------- */
function HomeScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.screenSafe}>
      <View style={styles.headerPlaceholder}>
        {/* El header real lo configura Navigation; este espacio respeta la visual */}
      </View>

      <View style={styles.homeContainer}>
        {/* Simula gran área central con borde superior blanco como en la figura 1 */}
        <View style={styles.homeCard}>
          <Text style={styles.homeText}>Aplicaciones Móviles Multiplataforma</Text>
          <Text style={styles.homeSub}>Tecnológico de Agauscalientes</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

/* ---------- FORMS SCREEN (sencilla) ---------- */
function FormsScreen() {
  const [respuesta1, setRespuesta1] = React.useState(false);
  const [respuesta2, setRespuesta2] = React.useState(false);
  const [respuesta3, setRespuesta3] = React.useState(false);

  return (
    <SafeAreaView style={[styles.screenSafe, { backgroundColor: '#e4babaff' }]}>
      <View style={styles.formsContainer}>
        <Text style={styles.formsTitle}>Forms</Text>
        <Text style={styles.formsText}>Aquí puedes integrar formularios o menús.</Text>

        <View style={{ marginTop: 30 }}>
          {/* Pregunta 1 */}
          <View style={styles.questionContainer}>
            <Text style={styles.questionText}>¿Deseas recibir notificaciones?</Text>
            <TouchableOpacity
              style={[
                styles.checkbox,
                { backgroundColor: respuesta1 ? '#4CAF50' : '#ccc' },
              ]}
              onPress={() => setRespuesta1(!respuesta1)}
            >
              <Text style={styles.checkboxText}>{respuesta1 ? 'Sí' : 'No'}</Text>
            </TouchableOpacity>
          </View>

          {/* Pregunta 2 */}
          <View style={styles.questionContainer}>
            <Text style={styles.questionText}>¿Aceptas los términos y condiciones?</Text>
            <TouchableOpacity
              style={[
                styles.checkbox,
                { backgroundColor: respuesta2 ? '#4CAF50' : '#ccc' },
              ]}
              onPress={() => setRespuesta2(!respuesta2)}
            >
              <Text style={styles.checkboxText}>{respuesta2 ? 'Sí' : 'No'}</Text>
            </TouchableOpacity>
          </View>

          {/* Pregunta 3 */}
          <View style={styles.questionContainer}>
            <Text style={styles.questionText}>¿Te gustaría activar el modo oscuro?</Text>
            <TouchableOpacity
              style={[
                styles.checkbox,
                { backgroundColor: respuesta3 ? '#4CAF50' : '#ccc' },
              ]}
              onPress={() => setRespuesta3(!respuesta3)}
            >
              <Text style={styles.checkboxText}>{respuesta3 ? 'Sí' : 'No'}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}



/* ---------- PROFILE SCREEN (Figura 3) ---------- */
function ProfileScreen() {
  const galleryBig =
    'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1400&q=60';
  const gallerySmall = [
    'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=60',
    'https://images.unsplash.com/photo-1506765515384-028b60a970df?auto=format&fit=crop&w=800&q=60',
    'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=60',
  ];

  return (
    <SafeAreaView style={styles.screenSafe}>
      <ScrollView contentContainerStyle={styles.profileScroll}>
        <View style={styles.profileTop}>
          <Image
            source={{ uri: 'https://randomuser.me/api/portraits/men/98.jpg' }}
            style={styles.avatar}
          />
          <Text style={styles.profileName}>José Rafael Tapia Molina</Text>
          <Text style={styles.profileRole}>Programador{"\n"}Aguascalientes, México</Text>

          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>44</Text>
              <Text style={styles.statLabel}>Following</Text>
            </View>

            <View style={styles.statDivider} />

            <View style={styles.statItem}>
              <Text style={styles.statNumber}>12,309</Text>
              <Text style={styles.statLabel}>Followers</Text>
            </View>

            <View style={styles.statDivider} />

            <View style={styles.statItem}>
              <Text style={styles.statNumber}>1,234,567</Text>
              <Text style={styles.statLabel}>Likes</Text>
            </View>
          </View>

          {/* Small rounded controls like in figura */}
          <View style={styles.controlsRow}>
            <View style={styles.controlButton}>
              <Text style={styles.controlIcon}>⧉</Text>
            </View>
            <View style={[styles.controlButton, { marginHorizontal: 12 }]}>
              <Text style={styles.controlIcon}>♥</Text>
            </View>
            <View style={styles.controlButton}>
              <Text style={styles.controlIcon}>👁</Text>
            </View>
          </View>
        </View>

        {/* Gallery */}
        <View style={styles.gallerySection}>
          <Text style={styles.galleryTitle}>Gallery</Text>

          <Image source={{ uri: galleryBig }} style={styles.galleryBig} />

          <View style={styles.smallGalleryRow}>
            {gallerySmall.map((uri, i) => (
              <Image key={i} source={{ uri }} style={styles.smallGalleryImage} />
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

/* ---------- APP (Drawer + headers) ---------- */
export default function App() {
  return (
    <NavigationContainer>
      <Drawer.Navigator
        initialRouteName="Home"
        drawerContent={(props) => <CustomDrawerContent {...props} />}
        screenOptions={({ navigation }) => ({
          headerTitle: 'José Rafael Tapia Molina',
          headerTitleAlign: 'center',
          headerStyle: { backgroundColor: '#5a2323ff' },
          headerTintColor: '#ffffffff',
          headerLeft: () => <HamburgerIcon onPress={() => navigation.toggleDrawer()} />,
          drawerType: 'front',
          swipeEdgeWidth: 40,
        })}
      >
        <Drawer.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: 'Inicio' }}
        />
        <Drawer.Screen name="Forms" component={FormsScreen} options={{ title: 'Forms' }} />
        <Drawer.Screen name="Profile" component={ProfileScreen} options={{ title: 'Profile' }} />
      </Drawer.Navigator>
    </NavigationContainer>
  );
}

/* ---------- STYLES ---------- */
const styles = StyleSheet.create({
  screenSafe: {
    flex: 1,
    backgroundColor: '#ffffffff',
  },
  /* Hamburguesa */
  hamburgerButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginLeft: 6,
  },
  hamburgerLine: {
    height: 2.6,
    backgroundColor: '#222',
    marginVertical: 3,
    width: 22,
    borderRadius: 2,
  },

  /* Drawer styles */
  drawerContainer: {
    flex: 1,
    paddingTop: 12,
    backgroundColor: '#db8282ff',
  },
  drawerHeader: {
    height: 70,
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  drawerHeaderTitle: {
    fontSize: 20,
    fontWeight: '700',
  },
  drawerItem: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginHorizontal: 8,
    marginVertical: 6,
    borderRadius: 999,
  },
  drawerItemActive: {
    backgroundColor: '#5f0b0bff',
  },
  drawerLabel: {
    fontSize: 16,
    color: '#333',
  },
  drawerLabelActive: {
    fontWeight: '700',
  },

  /* Home */
  homeContainer: {
    flex: 1,
    backgroundColor: '#ffffffff',
    padding: 14,
  },
  homeCard: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#efefef',
    marginTop: 8,
    padding: 18,
    justifyContent: 'center',
    alignItems: 'center',
    // Simular el gran canvas gris claro dentro del blanco:
    shadowColor: '#000',
    shadowOpacity: 0.03,
    shadowRadius: 6,
    elevation: 1,
  },
  homeText: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 8,
  },
  homeSub: {
    fontSize: 14,
    color: '#666',
  },

  /* Forms */
  formsContainer: {
    flex: 1, justifyContent: 'center',
    alignItems: 'center',
  },
  formsTitle: {
    fontSize: 22,
    fontWeight: '700', marginBottom: 8,
  },
  formsText: {
    fontSize: 15,
    color: '#444',
  },
  questionContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '85%',
    marginVertical: 10,
  },

  questionText: {
    fontSize: 16,
    color: '#333',
    flexShrink: 1,
  },
  checkbox: {
    width: 60,
    height: 35,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxText: {
    color: '#fff',
    fontWeight: '600',
  },

  /* Profile */
  profileScroll: {
    paddingBottom: 36,
    backgroundColor: '#fff',
  },
  profileTop: {
    alignItems: 'center',
    paddingTop: 20,
    paddingHorizontal: 18,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 999,
    marginBottom: 12,
  },
  profileName: {
    fontSize: 20,
    fontWeight: '700',
    marginTop: 4,
  },
  profileRole: {
    fontSize: 13,
    color: '#6b6b6b',
    textAlign: 'center',
    marginTop: 6,
  },
  statsRow: {
    marginTop: 18,
    width: width * 0.9,
    backgroundColor: 'transparent',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingVertical: 6,
  },
  statItem: {
    alignItems: 'center',
    width: (width * 0.9) / 3 - 4,
  },
  statNumber: {
    fontSize: 18,
    fontWeight: '800',
  },
  statLabel: {
    fontSize: 12,
    color: '#777',
    marginTop: 4,
  },
  statDivider: {
    width: 1,
    height: 38,
    backgroundColor: '#dcdcdc',
    borderRadius: 2,
    marginHorizontal: 6,
  },

  controlsRow: {
    marginTop: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  controlButton: {
    width: 58,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 6,
  },
  controlIcon: {
    fontSize: 18,
  },

  gallerySection: {
    marginTop: 24,
    paddingHorizontal: 18,
  },
  galleryTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 10,
  },
  galleryBig: {
    width: width - 36,
    height: 160,
    borderRadius: 12,
    marginBottom: 12,
  },
  smallGalleryRow: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
  },
  smallGalleryImage: {
    width: 90,
    height: 70,
    borderRadius: 8,
    marginRight: 12,
  },
});
