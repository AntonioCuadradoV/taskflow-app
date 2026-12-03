
import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { useSelector, useDispatch } from 'react-redux';
import { signOut } from 'firebase/auth';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';

import { auth } from '../../firebaseConfig';
import { setAvatar } from '../redux/authSlice';
import { saveAvatar } from '../services/avatarService';
import colors from '../constants/colors';

export default function ProfileScreen() {
  const dispatch = useDispatch();

  const user = useSelector((state) => state.auth.user);

  const avatarUri = useSelector(
    (state) => state.auth.avatarUri
  );

  const [isPicking, setIsPicking] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const displayName = user?.displayName || 'Usuario';

  const handlePickImage = async () => {
    if (!user?.uid || isPicking || isLoggingOut) return;

    setIsPicking(true);

    try {
      const permission =
        await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (!permission.granted) {
        Alert.alert(
          'Permiso necesario',
          'Permití el acceso a la galería para cambiar tu foto.'
        );
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.7,
      });

      if (result.canceled || !result.assets?.length) {
        return;
      }

      const imageUri = result.assets[0].uri;

      const savedUri = await saveAvatar(
        user.uid,
        imageUri
      );

      if (auth.currentUser?.uid === user.uid) {
        dispatch(setAvatar(savedUri));
      }
    } catch (error) {
      Alert.alert(
        'Error',
        'No se pudo guardar la foto de perfil.'
      );
    } finally {
      setIsPicking(false);
    }
  };

  const handleLogout = async () => {
    if (isPicking || isLoggingOut) return;

    setIsLoggingOut(true);

    try {
      await signOut(auth);
    } catch (error) {
      Alert.alert(
        'Error',
        'No se pudo cerrar la sesión. Intentá nuevamente.'
      );
      setIsLoggingOut(false);
    }
  };

  return (
    <SafeAreaView
      style={styles.container}
      edges={['top', 'left', 'right']}
    >
      <ScrollView
        contentContainerStyle={styles.content}
      >
        <Text style={styles.title}>Mi perfil</Text>

        <Text style={styles.subtitle}>
          Información de tu cuenta de TaskFlow
        </Text>

        <View style={styles.accountCard}>

          <TouchableOpacity
            style={styles.avatarContainer}
            onPress={handlePickImage}
            disabled={isPicking || isLoggingOut}
            activeOpacity={0.8}
            accessibilityRole="button"
            accessibilityLabel="Cambiar foto de perfil"
          >
            {avatarUri ? (
              <Image
                source={{ uri: avatarUri }}
                style={styles.avatarImage}
              />
            ) : (
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>
                  {displayName.charAt(0).toUpperCase()}
                </Text>
              </View>
            )}

            <View style={styles.cameraBadge}>
              <Ionicons
                name="camera"
                size={17}
                color="#FFFFFF"
              />
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={handlePickImage}
            disabled={isPicking || isLoggingOut}
          >
            {isPicking ? (
              <ActivityIndicator color="#4F46E5" />
            ) : (
              <Text style={styles.changePhotoText}>
                Cambiar foto de perfil
              </Text>
            )}
          </TouchableOpacity>

          <Text style={styles.accountTitle}>
            {displayName}
          </Text>

          <Text style={styles.accountEmail}>
            {user?.email || 'Sin correo registrado'}
          </Text>

          <View style={styles.statusContainer}>
            <View style={styles.statusIndicator} />
            <Text style={styles.statusText}>
              Sesión activa
            </Text>
          </View>

          <TouchableOpacity
            style={[
              styles.logoutButton,
              (isPicking || isLoggingOut) &&
                styles.disabledButton,
            ]}
            onPress={handleLogout}
            disabled={isPicking || isLoggingOut}
          >
            {isLoggingOut ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.logoutButtonText}>
                Cerrar sesión
              </Text>
            )}
          </TouchableOpacity>

        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: 24,
    paddingTop: 24,
    paddingBottom: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.text,
  },
  subtitle: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 6,
    marginBottom: 24,
  },
  accountCard: {
    backgroundColor: '#FFFFFF',
    padding: 22,
    borderRadius: 12,
    marginBottom: 28,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 12,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#4F46E5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 38,
    fontWeight: 'bold',
  },
  cameraBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#4F46E5',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  changePhotoText: {
    color: '#4F46E5',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 20,
  },
  accountTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
  },
  accountEmail: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 10,
    textAlign: 'center',
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
  },
  statusIndicator: {
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: '#16A34A',
    marginRight: 8,
  },
  statusText: {
    color: '#16A34A',
    fontSize: 14,
    fontWeight: '600',
  },
  logoutButton: {
    backgroundColor: '#DC2626',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 24,
    width: '100%',
  },
  logoutButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 15,
  },
  disabledButton: {
    opacity: 0.6,
  },
});
