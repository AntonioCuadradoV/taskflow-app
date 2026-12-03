
import React, { useEffect } from 'react';
import {
  View,
  Text,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';

import { StatusBar } from 'expo-status-bar';
import { Provider, useDispatch, useSelector } from 'react-redux';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { onAuthStateChanged } from 'firebase/auth';

import AppNavigator from './src/navigation/AppNavigator';
import { store } from './src/redux/store';

import {
  setUser,
  setAuthLoading,
  setAvatar,
} from './src/redux/authSlice';

import {
  setTasks,
  clearTasks,
} from './src/redux/taskSlice';

import { auth } from './firebaseConfig';
import { subscribeToTasks } from './src/services/taskService';
import { loadAvatar } from './src/services/avatarService';

function RootApp() {
  const dispatch = useDispatch();

  const isLoading = useSelector(
    (state) => state.auth.isLoading
  );

  const user = useSelector(
    (state) => state.auth.user
  );

  // Detectar cambios en la sesión.
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(
      auth,
      (firebaseUser) => {
        dispatch(clearTasks());

        if (firebaseUser) {
          dispatch(
            setUser({
              uid: firebaseUser.uid,
              email: firebaseUser.email,
              displayName: firebaseUser.displayName || '',
            })
          );
        } else {
          dispatch(setUser(null));
          dispatch(setAvatar(null));
        }

        dispatch(setAuthLoading(false));
      }
    );

    return unsubscribe;
  }, [dispatch]);

  // Sincronizar las tareas con Firestore.
  useEffect(() => {
    if (!user?.uid) {
      dispatch(clearTasks());
      return;
    }

    let active = true;

    const unsubscribe = subscribeToTasks(
      user.uid,
      (tasks) => {
        if (active && auth.currentUser?.uid === user.uid) {
          dispatch(setTasks(tasks));
        }
      },
      (error) => {
        console.error(
          'Error al sincronizar las tareas:',
          error
        );
      }
    );

    return () => {
      active = false;
      unsubscribe();
    };
  }, [user?.uid, dispatch]);

  // Recuperar la foto de perfil guardada.
  useEffect(() => {
    let active = true;

    if (!user?.uid) {
      dispatch(setAvatar(null));
      return;
    }

    const restoreAvatar = async () => {
      try {
        const uri = await loadAvatar(user.uid);

        if (active && auth.currentUser?.uid === user.uid) {
          dispatch(setAvatar(uri));
        }
      } catch (error) {
        console.error(
          'Error al recuperar el avatar:',
          error
        );
      }
    };

    restoreAvatar();

    return () => {
      active = false;
    };
  }, [user?.uid, dispatch]);

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator
          size="large"
          color="#4F46E5"
        />

        <Text style={styles.loadingText}>
          Cargando TaskFlow...
        </Text>
      </View>
    );
  }

  return (
    <>
      <StatusBar style="dark" />
      <AppNavigator />
    </>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <RootApp />
      </SafeAreaProvider>
    </Provider>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 15,
    color: '#4B5563',
  },
});
