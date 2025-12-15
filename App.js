import React, { useEffect, useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  TextInput,
  Image,
} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();

/* ================= SPLASH ================= */
function SplashScreen({ navigation }) {
  useEffect(() => {
    setTimeout(() => {
      navigation.replace('Posts', {
        mensaje: 'Bienvenido a la lista de posts 📄',
      });
    }, 2000);
  }, []);

  return (
    <SafeAreaView style={styles.splashContainer}>
      <Image
        source={{
          uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRpcst1AzAAtFSi7keWgB0J5qnM5mbVrMUuAw&s',
        }}
        style={styles.splashLogo}
      />
    </SafeAreaView>
  );
}

/* ================= POSTS LIST ================= */
function PostsListScreen({ navigation, route }) {
  const mensaje = route.params?.mensaje;

  const [posts, setPosts] = useState([
    { id: '1', title: 'Primer Post' },
    { id: '2', title: 'Segundo Post' },
  ]);

  return (
    <SafeAreaView style={styles.screen}>
      <Text style={styles.message}>{mensaje}</Text>

      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.postItem}
            onPress={() =>
              navigation.navigate('ViewPost', {
                post: item,
                mensaje: 'Estás viendo el detalle del post 👀',
                deletePost: () =>
                  setPosts(posts.filter((p) => p.id !== item.id)),
              })
            }
          >
            <Text style={styles.postTitle}>{item.title}</Text>
          </TouchableOpacity>
        )}
      />

      <TouchableOpacity
        style={styles.addButton}
        onPress={() =>
          navigation.navigate('AddPost', {
            mensaje: 'Agrega un nuevo post ✍️',
            addPost: (title) =>
              setPosts([...posts, { id: Date.now().toString(), title }]),
          })
        }
      >
        <Text style={styles.addButtonText}>＋</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

/* ================= ADD POST ================= */
function AddPostScreen({ route, navigation }) {
  const [title, setTitle] = useState('');
  const { addPost, mensaje } = route.params;

  return (
    <SafeAreaView style={styles.formScreen}>
      <Text style={styles.message}>{mensaje}</Text>

      <TextInput
        placeholder="Título del post"
        style={styles.input}
        value={title}
        onChangeText={setTitle}
      />

      <TouchableOpacity
        style={styles.saveButton}
        onPress={() => {
          addPost(title);
          navigation.goBack();
        }}
      >
        <Text style={styles.saveText}>Guardar</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

/* ================= VIEW POST ================= */
function ViewPostScreen({ route, navigation }) {
  const { post, deletePost, mensaje } = route.params;

  return (
    <SafeAreaView style={styles.viewScreen}>
      <Text style={styles.message}>{mensaje}</Text>
      <Text style={styles.viewTitle}>{post.title}</Text>

      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => {
          deletePost();
          navigation.goBack();
        }}
      >
        <Text style={styles.deleteText}>Eliminar</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

/* ================= APP ================= */
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="Splash"
          component={SplashScreen}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="Posts"
          component={PostsListScreen}
          options={{
            title: 'Lista de Posts',
            headerStyle: { backgroundColor: '#00796b' },
            headerTintColor: '#ffffff',
          }}
        />

        <Stack.Screen
          name="AddPost"
          component={AddPostScreen}
          options={{
            title: 'Agregar Post',
            headerStyle: { backgroundColor: '#f57c00' },
            headerTintColor: '#ffffff',
          }}
        />

        <Stack.Screen
          name="ViewPost"
          component={ViewPostScreen}
          options={{
            title: 'Ver Post',
            headerStyle: { backgroundColor: '#d32f2f' },
            headerTintColor: '#ffffff',
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

/* ================= STYLES ================= */
const styles = StyleSheet.create({
  splashContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1976d2',
  },
  splashLogo: {
    width: 200,
    height: 200,
  },
  screen: {
    flex: 1,
    padding: 16,
  },
  message: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 10,
    color: '#333',
  },
  postItem: {
    padding: 16,
    backgroundColor: '#d8ecff',
    borderRadius: 8,
    marginBottom: 10,
  },
  postTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  addButton: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#4caf50',
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButtonText: {
    fontSize: 28,
    color: '#fff',
  },
  formScreen: {
    flex: 1,
    padding: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    borderRadius: 6,
    marginBottom: 16,
  },
  saveButton: {
    backgroundColor: '#4caf50',
    padding: 14,
    borderRadius: 6,
    alignItems: 'center',
  },
  saveText: {
    color: '#fff',
    fontWeight: '700',
  },
  viewScreen: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f8caca',
  },
  viewTitle: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 20,
  },
  deleteButton: {
    backgroundColor: '#d32f2f',
    padding: 14,
    borderRadius: 6,
    alignItems: 'center',
  },
  deleteText: {
    color: '#fff',
    fontWeight: '700',
  },
});
