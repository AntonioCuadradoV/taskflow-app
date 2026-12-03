
import AsyncStorage from '@react-native-async-storage/async-storage';
import { File, Paths } from 'expo-file-system';

const getAvatarKey = (userId) => `avatar_${userId}`;

export async function saveAvatar(userId, imageUri) {
  const source = new File(imageUri);

  const extension = source.extension || '.jpg';

  const destination = new File(
    Paths.document,
    `avatar_${userId}_${Date.now()}${extension}`
  );

  const previousUri = await AsyncStorage.getItem(
    getAvatarKey(userId)
  );

  source.copy(destination);

  await AsyncStorage.setItem(
    getAvatarKey(userId),
    destination.uri
  );

  if (previousUri && previousUri !== destination.uri) {
    try {
      const previousFile = new File(previousUri);

      if (previousFile.exists) {
        previousFile.delete();
      }
    } catch {
      // La limpieza de una imagen anterior no impide guardar la nueva.
    }
  }

  return destination.uri;
}

export async function loadAvatar(userId) {
  const uri = await AsyncStorage.getItem(
    getAvatarKey(userId)
  );

  if (!uri) {
    return null;
  }

  const file = new File(uri);

  return file.exists ? uri : null;
}
