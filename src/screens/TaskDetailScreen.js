
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

import colors from '../constants/colors';

export default function TaskDetailScreen({ task, onBack }) {
  if (!task) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Tarea no encontrada</Text>

        <TouchableOpacity style={styles.backButton} onPress={onBack}>
          <Text style={styles.backButtonText}>Volver</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.label}>Nombre de la tarea</Text>
        <Text style={styles.title}>{task.title}</Text>

        <Text style={styles.label}>Descripción</Text>
        <Text style={styles.description}>
          {task.description}
        </Text>

        <Text style={styles.label}>Categoría</Text>
        <Text style={styles.value}>{task.category}</Text>

        <Text style={styles.label}>Fecha de creación</Text>
        <Text style={styles.value}>
          {new Date(task.createdAt).toLocaleDateString('es-AR')}
        </Text>
      </View>

      <TouchableOpacity
        style={styles.backButton}
        onPress={onBack}
      >
        <Text style={styles.backButtonText}>Volver a mis tareas</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 24,
  },
  card: {
    backgroundColor: colors.surface,
    padding: 22,
    borderRadius: 16,
  },
  label: {
    color: colors.textSecondary,
    fontSize: 14,
    marginTop: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
    marginTop: 5,
  },
  description: {
    fontSize: 16,
    color: colors.text,
    marginTop: 5,
    lineHeight: 24,
  },
  value: {
    fontSize: 16,
    color: colors.text,
    marginTop: 5,
  },
  backButton: {
    backgroundColor: '#4F46E5',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 24,
  },
  backButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
