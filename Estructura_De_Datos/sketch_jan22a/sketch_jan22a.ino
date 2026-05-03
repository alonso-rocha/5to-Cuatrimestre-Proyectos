#include <DHT.h>

// -------- CONFIGURACIÓN DEL SENSOR --------
#define DHTPIN 23
#define DHTTYPE DHT11
DHT dht(DHTPIN, DHTTYPE);

// -------- ARREGLOS --------
const int N = 10;
float temp[N];
float hum[N];
int indice = 0;
bool array_lleno = false;

// -------- LEDS --------
const int LED1 = 19;   // LED temperatura
const int LED2 = 21;   // LED humedad

// -------- LÍMITES --------
#define temp_limit 25
#define hum_limit 60

void setup() {
  Serial.begin(9600);
  Serial.println("Probando sensor de temperatura y humedad");
  dht.begin();

  pinMode(LED1, OUTPUT);
  pinMode(LED2, OUTPUT);
}

void loop() {
  // -------- LEER SENSOR UNA SOLA VEZ --------
  float temperatura = dht.readTemperature();
  float humedad = dht.readHumidity();

  // Validar lectura
  if (isnan(temperatura) || isnan(humedad)) {
    Serial.println("❌ Error al leer el DHT11");
    delay(2000);
    return;
  }

  // -------- MOSTRAR LECTURA --------
  Serial.print("Temperatura: ");
  Serial.print(temperatura);
  Serial.println(" °C");

  Serial.print("Humedad: ");
  Serial.print(humedad);
  Serial.println(" %");

  // -------- GUARDAR EN ARREGLOS --------
  temp[indice] = temperatura;
  hum[indice] = humedad;
  indice++;

  if (indice == N) {
    indice = 0;
    array_lleno = true;
  }

  // -------- PROMEDIOS --------
  if (array_lleno) {
    float suma_temp = 0;
    float suma_hum = 0;

    for (int i = 0; i < N; i++) {
      suma_temp += temp[i];
      suma_hum += hum[i];
    }

    float prom_temp = suma_temp / N;
    float prom_hum = suma_hum / N;

    Serial.print("📊 Promedio Temperatura: ");
    Serial.print(prom_temp);
    Serial.println(" °C");

    Serial.print("📊 Promedio Humedad: ");
    Serial.print(prom_hum);
    Serial.println(" %");

    // -------- CONTROL DE LEDS --------
    if (prom_temp > temp_limit) {
      digitalWrite(LED1, HIGH);
    } else {
      digitalWrite(LED1, LOW);
    }

    if (prom_hum > hum_limit) {
      digitalWrite(LED2, HIGH);
    } else {
      digitalWrite(LED2, LOW);
    }
  }

  Serial.println("-----------------------------");
  delay(2000); // Lectura cada 2 segundos
}
