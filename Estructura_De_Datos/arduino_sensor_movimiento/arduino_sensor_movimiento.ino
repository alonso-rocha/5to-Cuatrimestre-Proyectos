const int PIR = 25;

void setup() {
  Serial.begin(9600);
  pinMode(PIR, INPUT);
  Serial.println("Calibrando...");
  delay(3000);
  Serial.println("Listo");
}

void loop() {
  int suma = 0;

  for (int i = 0; i < 10; i++) {
    suma += digitalRead(PIR);
    delay(50);
  }

  if (suma >= 7) {
    Serial.println("1 (movimiento real)");
  } else {
    Serial.println("0");
  }

  delay(500);
}
