import { View, Text, StyleSheet, TouchableOpacity } from 'react-native'
import { useState } from 'react'

export default function Counter({ navigation }) {
  const [count, setCount] = useState(0)

  const increment = () => {
    if (count < 101) {
      setCount(count + 1)
    }
  }

  const decrement = () => {
    if (count > -10) {
      setCount(count - 1)
    }
  }

  const reset = () => {
    setCount(0)
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mi Contador</Text>

      <Text
        style={[
          styles.counter,
          { color: count < 0 ? '#ef4444' : '#38bdf8' }
        ]}
      >
        {count}
      </Text>

      {count === 100 && (
        <Text style={styles.limitText}>Límite máximo alcanzado</Text>
      )}

      {count === 67 && (
        <Text style={styles.limitText}>SIX SEVEN</Text>
      )}

      {count === -10 && (
        <Text style={styles.limitText}>Límite mínimo alcanzado</Text>
      )}

      <View style={styles.buttonsContainer}>
        <TouchableOpacity style={styles.button} onPress={decrement}>
          <Text style={styles.buttonText}>-</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} onPress={reset}>
          <Text style={styles.buttonText}>Reset</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} onPress={increment}>
          <Text style={styles.buttonText}>+</Text>
        </TouchableOpacity>
      </View>
      {/* ENVIAR CONTADOR A ExampleEvent */}
      <TouchableOpacity
        style={[styles.button, { marginTop: 30 }]}
        onPress={() =>
          navigation.navigate("ExampleEvent", {
            total: count,
          })
        }
      >
        <Text style={styles.buttonText}>Enviar contador</Text>
      </TouchableOpacity>

      {/* BOTÓN DE NAVEGACIÓN */}
      <TouchableOpacity
        style={[styles.button, { marginTop: 30 }]}
        onPress={() => navigation.navigate('Home')}
      >
        <Text style={styles.buttonText}>Volver a Home</Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#020617',
    alignItems: 'center',
    justifyContent: 'center'
  },
  title: {
    color: '#94a3b8',
    fontSize: 20,
    marginBottom: 20
  },
  counter: {
    fontSize: 72,
    fontWeight: 'bold',
    marginBottom: 10
  },
  limitText: {
    color: '#64748b',
    fontSize: 12,
    marginBottom: 20
  },
  buttonsContainer: {
    flexDirection: 'row',
    gap: 20
  },
  button: {
    backgroundColor: '#0f172a',
    borderWidth: 1,
    borderColor: '#38bdf8',
    paddingVertical: 15,
    paddingHorizontal: 25,
    borderRadius: 10
  },
  buttonText: {
    color: '#38bdf8',
    fontSize: 18,
    fontWeight: 'bold'
  }
})
