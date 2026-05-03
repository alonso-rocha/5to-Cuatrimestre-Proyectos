//  CONTROL 4WD - ESP32 + 2 Puentes H L298N
//  Puente H 1 (Motores Frontales)
#define IN1 27 // Motor Adelante Izquierda
#define IN2 26
#define IN3 25 // Motor Adelante Derecha
#define IN4 33

//  Puente H 2 (Motores Traseros)
#define IN5 5  // Motor Atrás Izquierda
#define IN6 18
#define IN7 19 // Motor Atrás Derecha
#define IN8 21

void setup() {
  Serial.begin(115200);

  // Configuración de todos los pines como salida
  pinMode(IN1, OUTPUT); pinMode(IN2, OUTPUT);
  pinMode(IN3, OUTPUT); pinMode(IN4, OUTPUT);
  pinMode(IN5, OUTPUT); pinMode(IN6, OUTPUT);
  pinMode(IN7, OUTPUT); pinMode(IN8, OUTPUT);

  detener();
  Serial.println("Sistema 4WD Listo");
}

// --- Funciones de Movimiento ---

void avanzar() {
  // Motores Izquierdos
  digitalWrite(IN1, HIGH); digitalWrite(IN2, LOW);
  digitalWrite(IN5, HIGH); digitalWrite(IN6, LOW);
  // Motores Derechos
  digitalWrite(IN3, HIGH); digitalWrite(IN4, LOW);
  digitalWrite(IN7, HIGH); digitalWrite(IN8, LOW);
}

void retroceder() {
  // Motores Izquierdos
  digitalWrite(IN1, LOW); digitalWrite(IN2, HIGH);
  digitalWrite(IN5, LOW); digitalWrite(IN6, HIGH);
  // Motores Derechos
  digitalWrite(IN3, LOW); digitalWrite(IN4, HIGH);
  digitalWrite(IN7, LOW); digitalWrite(IN8, HIGH);
}

void girarDerecha() {
  // Lado izquierdo adelante, lado derecho atrás
  digitalWrite(IN1, HIGH); digitalWrite(IN2, LOW);
  digitalWrite(IN5, HIGH); digitalWrite(IN6, LOW);
  
  digitalWrite(IN3, LOW);  digitalWrite(IN4, HIGH);
  digitalWrite(IN7, LOW);  digitalWrite(IN8, HIGH);
}

void girarIzquierda() {
  // Lado derecho adelante, lado izquierdo atrás
  digitalWrite(IN1, LOW);  digitalWrite(IN2, HIGH);
  digitalWrite(IN5, LOW);  digitalWrite(IN6, HIGH);
  
  digitalWrite(IN3, HIGH); digitalWrite(IN4, LOW);
  digitalWrite(IN7, HIGH); digitalWrite(IN8, LOW);
}

void detener() {
  digitalWrite(IN1, LOW); digitalWrite(IN2, LOW);
  digitalWrite(IN3, LOW); digitalWrite(IN4, LOW);
  digitalWrite(IN5, LOW); digitalWrite(IN6, LOW);
  digitalWrite(IN7, LOW); digitalWrite(IN8, LOW);
}

void loop() {
  Serial.println("Prueba: Adelante");
  avanzar();
  delay(2000);

  detener();
  delay(1000);

  Serial.println("Prueba: Giro Derecha");
  girarDerecha();
  delay(1500);

  detener();
  delay(3000);
}